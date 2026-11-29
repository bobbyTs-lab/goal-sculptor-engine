import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { paintBackdrop } from './backdrop';
import { makeClayMaterial } from './clayMaterial';
import type { Collider } from './collision';
import type { DeformField } from './deform';
import { bentTube, clay, ellipsoid, lumpify, merge, puffyStar, roundedBox, warp, weld } from './geometry';
import { MUSHROOMS, PADS, PAD_TOP, ROCKS, STARS, STUMP, TREES, buildColliders, rockTop, type StarDef } from './layout';
import { clamp, damp, mulberry32, range, type Rng } from './math';
import {
  COTTAGE,
  COTTAGE_BASE_Y,
  POND,
  SET_RADIUS,
  SPAWN,
  WATER_RADIUS,
  WATER_Y,
  heightAt,
  pathField,
  patchField,
  toCottageLocal,
} from './terrain';
import { makeWaterMaterial, type Water } from './water';

export type Quality = 'low' | 'medium' | 'high';

interface FlowerProp {
  pivot: THREE.Group;
  x: number;
  z: number;
  ax: number;
  az: number;
  vx: number;
  vz: number;
  phase: number;
}

export interface StarProp {
  group: THREE.Group;
  def: StarDef;
  collected: boolean;
  collectT: number;
  index: number;
}

const tick = () => new Promise<void>((r) => setTimeout(r, 0));

const shadowed = <T extends THREE.Object3D>(o: T, cast = true, receive = true): T => {
  o.traverse((c) => {
    if ((c as THREE.Mesh).isMesh) {
      c.castShadow = cast;
      c.receiveShadow = receive;
    }
  });
  return o;
};

export class ClayWorld {
  readonly group = new THREE.Group();
  readonly colliders: Collider[] = buildColliders();
  readonly stars: StarProp[] = [];
  readonly flowers: FlowerProp[] = [];
  water!: Water;
  ground!: THREE.Mesh;
  keyLight!: THREE.SpotLight;
  private clouds: { obj: THREE.Object3D; baseRot: number; phase: number }[] = [];
  private envTarget: THREE.WebGLRenderTarget | null = null;
  private zeroTex: THREE.DataTexture | null = null;
  private time = 0;
  private readonly rng: Rng = mulberry32(1234);

  constructor(
    private readonly scene: THREE.Scene,
    private readonly renderer: THREE.WebGLRenderer,
    private readonly deform: DeformField | null,
    private readonly quality: Quality,
  ) {
    this.group.name = 'set';
    scene.add(this.group);
  }

  async build(onProgress: (p: number) => void) {
    const steps: [string, () => void][] = [
      ['lights', () => this.buildLights()],
      ['ground', () => this.buildGround()],
      ['backdrop', () => this.buildBackdrop()],
      ['cottage', () => this.buildCottage()],
      ['trees', () => this.buildTrees()],
      ['rocks', () => this.buildRocks()],
      ['mushrooms', () => this.buildMushrooms()],
      ['pond', () => this.buildPond()],
      ['flowers', () => this.buildFlowers()],
      ['grass', () => this.buildGrass()],
      ['sky', () => this.buildClouds()],
      ['stars', () => this.buildStars()],
    ];
    for (let i = 0; i < steps.length; i++) {
      steps[i][1]();
      onProgress((i + 1) / steps.length);
      await tick();
    }
  }

  // ------------------------------------------------------------------ lights
  private buildLights() {
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    const room = new RoomEnvironment();
    this.envTarget = pmrem.fromScene(room, 0.04);
    this.scene.environment = this.envTarget.texture;
    this.scene.environmentIntensity = 0.2;
    room.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) {
        m.geometry.dispose();
        (m.material as THREE.Material).dispose();
      }
    });
    pmrem.dispose();

    this.scene.background = new THREE.Color(0x0d0c0c); // the dark studio above the flats

    const hemi = new THREE.HemisphereLight(0xc4d8f5, 0x5f6f40, 0.2);
    this.group.add(hemi);

    // Key: a big tungsten unit up and to the left. Inverse-square falloff
    // across a 5 m stage is a strong "this is a real set" cue.
    const key = new THREE.SpotLight(0xffdcb4, 860, 0, 0.72, 0.6, 2);
    // ~1.5:1 falloff front-to-back of the stage: visible, but no blown foreground
    key.position.set(-7, 13, 3.5);
    key.target.position.set(0.5, 0, -0.5);
    key.castShadow = true;
    const sm = this.quality === 'low' ? 1024 : 2048;
    key.shadow.mapSize.set(sm, sm);
    key.shadow.camera.near = 5;
    key.shadow.camera.far = 34;
    // texels are ~1.2 cm across the stage; wrap lighting exposes the self-shadow test past
    // the terminator, so push lookups ~3 texels off the surface to avoid acne on the puppet
    key.shadow.bias = -0.0004;
    key.shadow.normalBias = 0.036;
    key.shadow.radius = this.quality === 'low' ? 2 : 3.2;
    this.keyLight = key;
    this.group.add(key, key.target);

    const fill = new THREE.DirectionalLight(0xc2d6ff, 0.24);
    fill.position.set(9, 6, 10);
    this.group.add(fill);

    const rim = new THREE.SpotLight(0xfff0da, 560, 0, 0.85, 0.8, 2);
    rim.position.set(6, 9, -11);
    rim.target.position.set(0, 0.5, 0);
    this.group.add(rim, rim.target);
  }

  // ------------------------------------------------------------------ ground
  private buildGround() {
    const N = this.quality === 'low' ? 170 : this.quality === 'medium' ? 240 : 300;
    const H = SET_RADIUS + 0.4;
    const verts = (N + 1) * (N + 1);
    const pos = new Float32Array(verts * 3);
    const nor = new Float32Array(verts * 3);
    const mask = new Float32Array(verts * 2);
    const hgt = new Float32Array(verts);
    const step = (2 * H) / N;
    for (let j = 0; j <= N; j++) {
      for (let i = 0; i <= N; i++) {
        const k = j * (N + 1) + i;
        const x = -H + i * step, z = -H + j * step;
        const y = heightAt(x, z);
        hgt[k] = y;
        pos.set([x, y, z], k * 3);
        mask[k * 2] = pathField(x, z);
        mask[k * 2 + 1] = patchField(x, z);
      }
    }
    for (let j = 0; j <= N; j++) {
      for (let i = 0; i <= N; i++) {
        const k = j * (N + 1) + i;
        const hl = hgt[j * (N + 1) + Math.max(0, i - 1)], hr = hgt[j * (N + 1) + Math.min(N, i + 1)];
        const hd = hgt[Math.max(0, j - 1) * (N + 1) + i], hu = hgt[Math.min(N, j + 1) * (N + 1) + i];
        const dx = (hr - hl) / (2 * step), dz = (hu - hd) / (2 * step);
        const len = Math.hypot(dx, 1, dz);
        nor.set([-dx / len, 1 / len, -dz / len], k * 3);
      }
    }
    const idx = new Uint32Array(N * N * 6);
    let o = 0;
    for (let j = 0; j < N; j++) {
      for (let i = 0; i < N; i++) {
        const a = j * (N + 1) + i, b = a + 1, c = a + N + 1, d = c + 1;
        idx.set([a, c, b, b, c, d], o);
        o += 6;
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
    g.setAttribute('clayMask', new THREE.BufferAttribute(mask, 2));
    g.setIndex(new THREE.BufferAttribute(idx, 1));
    g.computeBoundingSphere();

    if (!this.deform) {
      this.zeroTex = new THREE.DataTexture(new Float32Array([0]), 1, 1, THREE.RedFormat, THREE.FloatType);
      this.zeroTex.needsUpdate = true;
    }
    const mat = makeClayMaterial({
      color: 0xffffff,
      ground: true,
      roughness: 0.66,
      sheen: 0.18,
      prints: 0.26,
      pits: 0.05,
      speck: 0.022,
      strokes: 1.3,
      seed: 2.2,
      extraUniforms: {
        uDeformTex: { value: this.deform ? this.deform.texture : this.zeroTex },
        uDeformHalf: { value: this.deform ? this.deform.half : 1 },
        uGroundA: { value: new THREE.Color(0x3d7a32) },
        uGroundB: { value: new THREE.Color(0x4f9139) },
        uGroundC: { value: new THREE.Color(0x6ea443) },
        uGroundPath: { value: new THREE.Color(0xc29a72) },
      },
    });
    this.ground = new THREE.Mesh(g, mat);
    this.ground.receiveShadow = true;
    this.ground.frustumCulled = false;
    this.ground.name = 'ground';
    this.group.add(this.ground);

    // pebbles along the path (instanced)
    const pebGeo = clay(ellipsoid(1, 0.6, 0.85, 16), 0.12, 2.2, 61);
    const pebMat = makeClayMaterial({ color: 0x9a948c, color2: 0x7d7a76, marble: 0.5, prints: 0.15, pits: 0.2, seed: 6.6 });
    const count = 70;
    const peb = new THREE.InstancedMesh(pebGeo, pebMat, count);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3();
    const col = new THREE.Color();
    let placed = 0, tries = 0;
    while (placed < count && tries++ < 4000) {
      const x = range(this.rng, -9, 9), z = range(this.rng, -9, 9);
      const pf = pathField(x, z);
      if (pf < 0.3 || pf > 0.62) continue;
      const r = range(this.rng, 0.035, 0.075);
      p.set(x, heightAt(x, z) + r * 0.25, z);
      q.setFromEuler(new THREE.Euler(range(this.rng, -0.3, 0.3), this.rng() * 6.28, range(this.rng, -0.3, 0.3)));
      s.set(r, r, r);
      peb.setMatrixAt(placed, m4.compose(p, q, s));
      peb.setColorAt(placed, col.setHSL(0.08, 0.05 + this.rng() * 0.08, 0.45 + this.rng() * 0.2));
      placed++;
    }
    peb.count = placed;
    this.group.add(shadowed(peb));
  }

  // ---------------------------------------------------------------- backdrop
  private buildBackdrop() {
    const tex = paintBackdrop(this.quality === 'low' ? 1536 : 2560, this.quality === 'low' ? 576 : 896);
    const g = new THREE.CylinderGeometry(SET_RADIUS, SET_RADIUS, 8.4, 160, 1, true);
    const m = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.93, metalness: 0, side: THREE.BackSide, envMapIntensity: 0.4 });
    const cyc = new THREE.Mesh(g, m);
    cyc.position.y = 3.6;
    cyc.receiveShadow = true;
    cyc.name = 'cyclorama';
    this.group.add(cyc);
  }

  // ----------------------------------------------------------------- cottage
  private buildCottage() {
    const house = new THREE.Group();
    house.position.set(COTTAGE.x, COTTAGE_BASE_Y, COTTAGE.z);
    house.rotation.y = COTTAGE.rot;
    const wallH = COTTAGE.wallH, w = COTTAGE.w, d = COTTAGE.d;
    const mWall = makeClayMaterial({ color: 0xebdcc2, color2: 0xe2cfae, marble: 0.3, score: 1, prints: 0.35, speck: 0.05, roughness: 0.62, seed: 12.1 });
    const mRoof = makeClayMaterial({ color: 0xa6543a, color2: 0xb9663f, marble: 0.4, score: 2, prints: 0.3, roughness: 0.6, seed: 13.2 });
    const mWood = makeClayMaterial({ color: 0x7a4a2c, color2: 0x8d5a35, marble: 0.4, score: 2, strokes: 2, seed: 14.3 });
    const mTrim = makeClayMaterial({ color: 0xf4ead8, prints: 0.3, seed: 15.4 });
    const mGlow = makeClayMaterial({ color: 0xffd48a, emissive: 0xffb04a, emissiveIntensity: 1.5, prints: 0.15, roughness: 0.35, seed: 16.5 });
    const mStone = makeClayMaterial({ color: 0x8f8a84, color2: 0x77736f, marble: 0.4, score: 1, pits: 0.15, seed: 17.6 });

    const walls = new THREE.Mesh(clay(roundedBox(w, wallH, d, 0.08, 12), 0.012, 1.8, 71), mWall);
    walls.position.y = wallH / 2 - 0.06;
    house.add(walls);

    // gable ends
    const slope = 0.62;
    const rise = (d / 2 + 0.05) * Math.tan(slope);
    const tri = new THREE.Shape();
    tri.moveTo(-d / 2, 0);
    tri.lineTo(d / 2, 0);
    tri.lineTo(0, rise);
    tri.closePath();
    const gableGeo = new THREE.ExtrudeGeometry(tri, { depth: w - 0.06, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 3, steps: 6, curveSegments: 1 });
    gableGeo.translate(0, 0, -(w - 0.06) / 2);
    gableGeo.rotateY(Math.PI / 2);
    const gable = new THREE.Mesh(lumpify(weld(gableGeo), 0.008, 2, 72), mWall);
    gable.position.y = wallH - 0.08;
    house.add(gable);

    const run = d / 2 + 0.26;
    const slabLen = run / Math.cos(slope);
    for (const side of [1, -1]) {
      const slab = new THREE.Mesh(clay(roundedBox(w + 0.34, 0.12, slabLen, 0.05, 12), 0.01, 2.4, 73 + side), mRoof);
      slab.rotation.x = slope * side;
      slab.position.set(0, wallH - 0.06 + rise / 2 + 0.07, (side * run) / 2 - side * 0.02);
      house.add(slab);
    }

    const chimney = new THREE.Mesh(clay(roundedBox(0.34, 0.8, 0.34, 0.05, 14), 0.008, 3, 75), mStone);
    chimney.position.set(0.72, wallH + rise * 0.55, -0.42);
    house.add(chimney);

    const door = new THREE.Mesh(clay(roundedBox(0.5, 0.86, 0.1, 0.04, 16).rotateZ(Math.PI / 2), 0.004, 4, 76), mWood);
    door.rotation.z = -Math.PI / 2;
    door.position.set(0, 0.4, d / 2 + 0.02);
    house.add(door);
    const knob = new THREE.Mesh(clay(ellipsoid(0.035, 0.035, 0.03, 16), 0.002, 10, 77), mTrim);
    knob.position.set(0.16, 0.42, d / 2 + 0.085);
    house.add(knob);
    const step = new THREE.Mesh(clay(ellipsoid(0.42, 0.06, 0.24, 24), 0.012, 4, 78), mStone);
    step.position.set(0, -0.02, d / 2 + 0.26);
    house.add(step);

    const windowAt = (x: number, y: number, z: number, ry: number) => {
      const win = new THREE.Group();
      win.position.set(x, y, z);
      win.rotation.y = ry;
      const frame = new THREE.Mesh(clay(roundedBox(0.44, 0.44, 0.08, 0.03, 18), 0.003, 6, 79), mTrim);
      const pane = new THREE.Mesh(clay(roundedBox(0.32, 0.32, 0.06, 0.02, 18), 0.002, 6, 80), mGlow);
      pane.position.z = 0.015;
      const barGeo = clay(roundedBox(0.035, 0.34, 0.04, 0.012, 30), 0.001, 10, 81);
      const bar1 = new THREE.Mesh(barGeo, mWood);
      bar1.position.z = 0.05;
      const bar2 = new THREE.Mesh(barGeo, mWood);
      bar2.rotation.z = Math.PI / 2;
      bar2.position.z = 0.05;
      const box = new THREE.Mesh(clay(roundedBox(0.5, 0.1, 0.12, 0.03, 16), 0.004, 6, 82), mWood);
      box.position.set(0, -0.27, 0.06);
      win.add(frame, pane, bar1, bar2, box);
      // tiny flowers in the window box
      const fm = [0xef6f5a, 0xf3b33d, 0x8f6fd0];
      for (let i = 0; i < 5; i++) {
        const f = new THREE.Mesh(clay(ellipsoid(0.03, 0.025, 0.03, 12), 0.002, 12, 83 + i), makeClayMaterial({ color: fm[i % 3], prints: 0.1, seed: 20 + i }));
        f.position.set(-0.18 + i * 0.09, -0.2, 0.07);
        win.add(f);
      }
      house.add(win);
    };
    windowAt(-0.78, 0.78, d / 2 + 0.01, 0);
    windowAt(0.78, 0.78, d / 2 + 0.01, 0);
    windowAt(w / 2 + 0.01, 0.78, 0.1, Math.PI / 2);
    windowAt(-w / 2 - 0.01, 0.78, -0.1, -Math.PI / 2);

    // warm spill from the windows onto the floor in front
    const spill = new THREE.PointLight(0xffb45e, 1.6, 3.2, 2);
    spill.position.set(0, 0.8, d / 2 + 0.6);
    house.add(spill);

    shadowed(house);
    this.group.add(house);
  }

  // ------------------------------------------------------------------- trees
  private buildTrees() {
    const mBark = makeClayMaterial({ color: 0x6b4830, color2: 0x7d5838, marble: 0.5, strokes: 2.6, prints: 0.28, seed: 30.1 });
    for (const t of TREES) {
      const rng = mulberry32(t.seed);
      const tree = new THREE.Group();
      tree.position.set(t.x, heightAt(t.x, t.z) - 0.05, t.z);
      tree.rotation.y = rng() * 6.28;
      const bx = range(rng, -0.25, 0.25), bz = range(rng, -0.25, 0.25);
      const trunk = new THREE.Mesh(clay(bentTube(0.22, 0.11, t.trunkH, bx, bz, 24, 30), 0.02, 3, t.seed), mBark);
      tree.add(trunk);
      // two stubby branches
      for (let i = 0; i < 2; i++) {
        const br = new THREE.Mesh(clay(bentTube(0.07, 0.04, 0.55, 0.15, 0, 12, 10), 0.008, 6, t.seed + i), mBark);
        br.position.set(bx * 0.6, t.trunkH * (0.55 + i * 0.12), bz * 0.6);
        br.rotation.set(0, i * 2.6 + rng(), (i ? -1 : 1) * 0.9);
        tree.add(br);
      }
      const blobs: THREE.BufferGeometry[] = [];
      const n = 6;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + rng();
        const r = t.canopyR * range(rng, 0.5, 0.72);
        const g = ellipsoid(r, r * 0.88, r, 36);
        g.translate(Math.cos(a) * t.canopyR * 0.5, range(rng, -0.15, 0.25) * t.canopyR, Math.sin(a) * t.canopyR * 0.5);
        blobs.push(g);
      }
      blobs.push(ellipsoid(t.canopyR * 0.75, t.canopyR * 0.7, t.canopyR * 0.75, 40).translate(0, t.canopyR * 0.35, 0));
      const canopyGeo = lumpify(weld(merge(blobs)), 0.06, 1.6, t.seed + 5);
      const mLeaf = makeClayMaterial({ color: t.color, color2: new THREE.Color(t.color).offsetHSL(0.01, 0.02, 0.05), marble: 0.3, pits: 0.5, pitSize: 0.03, prints: 0.3, speck: 0.03, seed: t.seed * 0.37 });
      const canopy = new THREE.Mesh(canopyGeo, mLeaf);
      canopy.position.set(bx, t.trunkH + t.canopyR * 0.45, bz);
      tree.add(canopy);
      this.group.add(shadowed(tree));
    }
    // stump (a platform)
    const stump = new THREE.Group();
    stump.position.set(STUMP.x, heightAt(STUMP.x, STUMP.z) - 0.04, STUMP.z);
    stump.add(new THREE.Mesh(clay(bentTube(STUMP.r + 0.04, STUMP.r, STUMP.h, 0, 0, 32, 10), 0.015, 4, 91), mBark));
    const top = new THREE.Mesh(clay(ellipsoid(STUMP.r - 0.02, 0.035, STUMP.r - 0.02, 32), 0.004, 8, 92), makeClayMaterial({ color: 0xc89a66, color2: 0xa97b4d, marble: 0.6, strokes: 2, seed: 33.3 }));
    top.position.y = STUMP.h + 0.04;
    stump.add(top);
    this.group.add(shadowed(stump));
  }

  // ------------------------------------------------------------------- rocks
  private buildRocks() {
    for (const r of ROCKS) {
      const g = new THREE.IcosahedronGeometry(1, 14);
      g.scale(r.rx, r.ry, r.rz);
      const geo = lumpify(lumpify(weld(g), Math.min(r.rx, r.rz) * 0.16, 1.4, r.seed), 0.015, 6, r.seed + 1);
      const m = makeClayMaterial({ color: r.color, color2: new THREE.Color(r.color).offsetHSL(0, 0, 0.08), marble: 0.5, pits: 0.16, pitSize: 0.024, prints: 0.3, roughness: 0.66, seed: r.seed * 0.71 });
      const mesh = new THREE.Mesh(geo, m);
      mesh.position.set(r.x, rockTop(r) - r.ry, r.z);
      mesh.rotation.y = r.rot;
      this.group.add(shadowed(mesh));
    }
  }

  // --------------------------------------------------------------- mushrooms
  private buildMushrooms() {
    const mStem = makeClayMaterial({ color: 0xeee2c8, color2: 0xe0cfae, marble: 0.4, prints: 0.4, seed: 40.1 });
    const mGill = makeClayMaterial({ color: 0xe6d4b4, strokes: 3, seed: 40.7 });
    const mSpot = makeClayMaterial({ color: 0xf6efe0, prints: 0.15, seed: 41.2 });
    for (const mu of MUSHROOMS) {
      const rng = mulberry32(mu.seed);
      const grp = new THREE.Group();
      const gy = heightAt(mu.x, mu.z);
      grp.position.set(mu.x, gy - 0.03, mu.z);
      grp.rotation.y = rng() * 6.28;
      const lean = range(rng, -0.06, 0.06);
      const stem = new THREE.Mesh(clay(bentTube(mu.capR * 0.3, mu.capR * 0.22, mu.stemH + 0.06, lean, 0, 24, 24), 0.008, 5, mu.seed), mStem);
      grp.add(stem);
      const R = mu.capR;
      const capGeo = clay(
        warp(new THREE.SphereGeometry(1, 56, 32), (v) => v.set(v.x * R, v.y > 0 ? v.y * R * 0.55 : v.y * R * 0.16, v.z * R)),
        0.012, 3, mu.seed + 1,
      );
      const cap = new THREE.Mesh(capGeo, makeClayMaterial({ color: mu.color, color2: new THREE.Color(mu.color).offsetHSL(0.02, 0, 0.06), marble: 0.4, prints: 0.35, roughness: 0.5, sheen: 0.35, seed: mu.seed * 0.5 }));
      const capY = mu.stemH + 0.03;
      cap.position.set(lean, capY, 0);
      grp.add(cap);
      const gill = new THREE.Mesh(clay(ellipsoid(R * 0.9, 0.04, R * 0.9, 40), 0.004, 6, mu.seed + 2), mGill);
      gill.position.set(lean, capY - R * 0.13, 0);
      grp.add(gill);
      // pressed-on spots
      const spots: THREE.BufferGeometry[] = [];
      const up = new THREE.Vector3(0, 1, 0);
      for (let i = 0; i < 7; i++) {
        const th = range(rng, 0.25, 1.15), ph = rng() * Math.PI * 2;
        const dir = new THREE.Vector3(Math.sin(th) * Math.cos(ph), Math.cos(th), Math.sin(th) * Math.sin(ph));
        const p = new THREE.Vector3(dir.x * R, dir.y * R * 0.55, dir.z * R);
        const n = new THREE.Vector3(dir.x / R, dir.y / (R * 0.55), dir.z / R).normalize();
        const sr = R * range(rng, 0.1, 0.17);
        const sg = ellipsoid(sr, sr * 0.3, sr, 16);
        sg.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(up, n));
        sg.translate(p.x, p.y, p.z);
        spots.push(sg);
      }
      const spotMesh = new THREE.Mesh(lumpify(weld(merge(spots)), 0.002, 12, mu.seed + 3), mSpot);
      spotMesh.position.copy(cap.position);
      grp.add(spotMesh);
      this.group.add(shadowed(grp));
    }
  }

  // -------------------------------------------------------------------- pond
  private buildPond() {
    this.water = makeWaterMaterial();
    const water = new THREE.Mesh(new THREE.CircleGeometry(WATER_RADIUS, 96).rotateX(-Math.PI / 2), this.water.material);
    water.position.set(POND.x, WATER_Y, POND.z);
    water.receiveShadow = true;
    water.name = 'water';
    this.group.add(water);

    const mPad = makeClayMaterial({ color: 0x4f9440, color2: 0x6aab4c, marble: 0.5, strokes: 2.5, roughness: 0.38, sheen: 0.3, prints: 0.25, seed: 50.5 });
    for (const pd of PADS) {
      const g = warp(clay(ellipsoid(pd.r, 0.035, pd.r, 48), 0.006, 3, 51), (v) => {
        const a = Math.atan2(v.z, v.x);
        const notch = Math.exp(-((a / 0.22) ** 2));
        v.x *= 1 - 0.85 * notch;
        v.z *= 1 - 0.85 * notch;
      });
      const pad = new THREE.Mesh(g, mPad);
      pad.position.set(pd.x, PAD_TOP - 0.03, pd.z);
      pad.rotation.y = pd.rot;
      this.group.add(shadowed(pad));
    }
    // a lotus on the big pad
    const lotus = new THREE.Group();
    const mLotus = makeClayMaterial({ color: 0xf2a3bd, color2: 0xfbe0e8, marble: 0.5, prints: 0.2, seed: 52.2 });
    for (let i = 0; i < 6; i++) {
      const pet = new THREE.Mesh(clay(ellipsoid(0.045, 0.02, 0.09, 16), 0.002, 12, 53 + i), mLotus);
      pet.rotation.set(-0.7, (i / 6) * Math.PI * 2, 0, 'YXZ');
      pet.position.set(Math.sin((i / 6) * 6.28) * 0.05, 0.04, Math.cos((i / 6) * 6.28) * 0.05);
      lotus.add(pet);
    }
    lotus.position.set(PADS[2].x + 0.22, PAD_TOP, PADS[2].z - 0.18);
    this.group.add(shadowed(lotus));

    // reeds and bulrushes along the bank
    const reedGeo = clay(bentTube(0.018, 0.006, 0.62, 0.06, 0, 8, 10), 0.002, 12, 54);
    const reedMat = makeClayMaterial({ color: 0x5d8f3a, strokes: 2, prints: 0.1, seed: 55.5 });
    const rushGeo = clay(new THREE.CapsuleGeometry(0.028, 0.1, 6, 10), 0.002, 14, 56);
    const rushMat = makeClayMaterial({ color: 0x6a4329, prints: 0.2, pits: 0.4, pitSize: 0.01, seed: 56.6 });
    const nR = 34;
    const reeds = new THREE.InstancedMesh(reedGeo, reedMat, nR);
    const rushes = new THREE.InstancedMesh(rushGeo, rushMat, nR);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(1, 1, 1), p = new THREE.Vector3();
    let nRush = 0;
    for (let i = 0; i < nR; i++) {
      const a = range(this.rng, 1.9, 5.2); // the far side of the pond
      const rr = POND.r + range(this.rng, -0.05, 0.35);
      const x = POND.x + Math.cos(a) * rr, z = POND.z + Math.sin(a) * rr;
      const y = Math.max(heightAt(x, z), WATER_Y) - 0.02;
      const sc = range(this.rng, 0.7, 1.25);
      e.set(range(this.rng, -0.15, 0.15), this.rng() * 6.28, range(this.rng, -0.15, 0.15));
      s.set(1, sc, 1);
      reeds.setMatrixAt(i, m4.compose(p.set(x, y, z), q.setFromEuler(e), s));
      if (this.rng() < 0.45) {
        const top = new THREE.Vector3(0.06, 0.62 * sc, 0).applyEuler(e).add(p);
        rushes.setMatrixAt(nRush++, m4.compose(top, q, new THREE.Vector3(1, 1, 1)));
      }
    }
    rushes.count = nRush;
    this.group.add(shadowed(reeds), shadowed(rushes));
  }

  // ----------------------------------------------------------------- flowers
  private blocked(x: number, z: number, margin: number): boolean {
    if (Math.hypot(x, z) > 10.6) return true;
    if (pathField(x, z) > 0.32) return true;
    if (Math.hypot(x - POND.x, z - POND.z) < POND.r + 0.5 + margin) return true;
    if (Math.hypot(x - SPAWN.x, z - SPAWN.z) < 0.9) return true;
    const [lx, lz] = toCottageLocal(x, z);
    if (Math.abs(lx) < COTTAGE.w / 2 + 0.4 + margin && Math.abs(lz) < COTTAGE.d / 2 + 0.7 + margin) return true;
    for (const c of this.colliders) {
      if (c.kind === 'circle' && Math.hypot(x - c.x, z - c.z) < c.r + 0.25 + margin) return true;
    }
    for (const st of STARS) if (Math.hypot(x - st.x, z - st.z) < 0.35) return true;
    return false;
  }

  private buildFlowers() {
    const palette = [0xef6f5a, 0x8f6fd0, 0xf3b33d, 0x5fb3e6, 0xf4efe4, 0xe98ab0];
    const mStem = makeClayMaterial({ color: 0x4f8f36, color2: 0x6aa847, marble: 0.4, prints: 0.1, strokes: 1.5, seed: 60.1 });
    const mCenter = makeClayMaterial({ color: 0xe7a42c, pits: 0.6, pitSize: 0.006, prints: 0.05, seed: 60.9 });
    const petalMats = palette.map((c, i) => makeClayMaterial({ color: c, color2: new THREE.Color(c).offsetHSL(0, 0, 0.08), marble: 0.4, prints: 0.15, roughness: 0.5, sheen: 0.3, seed: 61 + i }));
    const centerGeo = clay(ellipsoid(0.03, 0.022, 0.03, 16), 0.002, 14, 62);
    const leafGeo = clay(ellipsoid(0.05, 0.008, 0.02, 16), 0.0015, 16, 63);
    const petalVariants = [0, 1, 2].map((v) => {
      const n = 5 + v;
      const ps: THREE.BufferGeometry[] = [];
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2;
        const g = ellipsoid(0.026, 0.009, 0.048, 14);
        g.translate(0, 0, 0.045);
        g.rotateX(-0.35);
        g.rotateY(a);
        ps.push(g);
      }
      return lumpify(weld(merge(ps)), 0.002, 14, 64 + v);
    });

    const clusters: [number, number][] = [];
    let guard = 0;
    while (clusters.length < 10 && guard++ < 500) {
      const x = range(this.rng, -9.8, 9.8), z = range(this.rng, -9.8, 9.8);
      if (!this.blocked(x, z, 0.5)) clusters.push([x, z]);
    }
    clusters.push([8.4, 5.9]); // around a star in the far meadow
    const total = this.quality === 'low' ? 30 : 46;
    guard = 0;
    while (this.flowers.length < total && guard++ < 3000) {
      const [cx, cz] = clusters[Math.floor(this.rng() * clusters.length)];
      const x = cx + range(this.rng, -0.9, 0.9), z = cz + range(this.rng, -0.9, 0.9);
      if (this.blocked(x, z, 0)) continue;
      if (this.flowers.some((f) => Math.hypot(f.x - x, f.z - z) < 0.16)) continue;
      const h = range(this.rng, 0.2, 0.38);
      const pivot = new THREE.Group();
      pivot.position.set(x, heightAt(x, z) - 0.01, z);
      pivot.rotation.y = this.rng() * 6.28;
      const bend = range(this.rng, -0.05, 0.05);
      const stem = new THREE.Mesh(clay(bentTube(0.012, 0.009, h, bend, 0, 8, 10), 0.0015, 14, 65), mStem);
      const head = new THREE.Group();
      head.position.set(bend, h, 0);
      head.rotation.set(range(this.rng, -0.35, 0.35), 0, range(this.rng, -0.35, 0.35));
      head.add(new THREE.Mesh(petalVariants[Math.floor(this.rng() * 3)], petalMats[Math.floor(this.rng() * palette.length)]));
      const center = new THREE.Mesh(centerGeo, mCenter);
      center.position.y = 0.012;
      head.add(center);
      const leaf = new THREE.Mesh(leafGeo, mStem);
      leaf.position.set(0.035, h * 0.35, 0);
      leaf.rotation.z = 0.5;
      pivot.add(stem, head, leaf);
      this.group.add(shadowed(pivot));
      this.flowers.push({ pivot, x, z, ax: 0, az: 0, vx: 0, vz: 0, phase: this.rng() * 6.28 });
    }
  }

  // ------------------------------------------------------------------- grass
  private buildGrass() {
    const blades: THREE.BufferGeometry[] = [];
    const brng = mulberry32(77);
    for (let i = 0; i < 7; i++) {
      const h = range(brng, 0.12, 0.24);
      const g = new THREE.ConeGeometry(0.02, h, 6, 4);
      g.translate(0, h / 2, 0);
      g.rotateZ(range(brng, -0.45, 0.45));
      g.rotateY((i / 7) * Math.PI * 2);
      g.translate(range(brng, -0.04, 0.04), 0, range(brng, -0.04, 0.04));
      blades.push(g);
    }
    const tuft = lumpify(weld(merge(blades)), 0.003, 12, 78);
    const mat = makeClayMaterial({ color: 0xffffff, prints: 0.08, strokes: 2.5, speck: 0.01, roughness: 0.6, seed: 70.7 });
    const count = this.quality === 'low' ? 110 : this.quality === 'medium' ? 180 : 240;
    const inst = new THREE.InstancedMesh(tuft, mat, count);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3();
    const col = new THREE.Color();
    let placed = 0, guard = 0;
    while (placed < count && guard++ < 8000) {
      const x = range(this.rng, -10.8, 10.8), z = range(this.rng, -10.8, 10.8);
      if (this.blocked(x, z, -0.25)) continue;
      const sc = range(this.rng, 0.7, 1.4);
      p.set(x, heightAt(x, z) - 0.015, z);
      q.setFromEuler(new THREE.Euler(0, this.rng() * 6.28, 0));
      s.set(sc, sc * range(this.rng, 0.8, 1.2), sc);
      inst.setMatrixAt(placed, m4.compose(p, q, s));
      inst.setColorAt(placed, col.setHSL(0.27 + this.rng() * 0.06, 0.42 + this.rng() * 0.15, 0.3 + this.rng() * 0.1));
      placed++;
    }
    inst.count = placed;
    this.group.add(shadowed(inst));
  }

  // -------------------------------------------------------------- sky props
  private buildClouds() {
    const mCloud = makeClayMaterial({ color: 0xf6f3ec, color2: 0xe9eef4, marble: 0.3, prints: 0.4, speck: 0.03, roughness: 0.6, seed: 80.8 });
    const cloudDefs = [
      { a: -1.95, h: 5.4, s: 1.0 },
      { a: -1.2, h: 6.2, s: 0.8 },
      { a: -0.45, h: 5.0, s: 0.9 },
      { a: 0.9, h: 5.8, s: 1.1 },
      { a: 2.2, h: 5.2, s: 0.85 },
      { a: 3.0, h: 6.0, s: 0.95 },
    ];
    cloudDefs.forEach((cd, i) => {
      const rng = mulberry32(100 + i);
      const parts: THREE.BufferGeometry[] = [];
      for (let k = 0; k < 6; k++) {
        const r = range(rng, 0.35, 0.6) * cd.s;
        parts.push(ellipsoid(r, r * 0.8, r * 0.6, 28).translate((k - 2.5) * 0.36 * cd.s + range(rng, -0.1, 0.1), range(rng, -0.08, 0.18) * cd.s, range(rng, -0.1, 0.1)));
      }
      const g = lumpify(weld(merge(parts)), 0.03, 1.8, 110 + i);
      const cloud = new THREE.Mesh(g, mCloud);
      const R = SET_RADIUS - 1.0;
      cloud.position.set(Math.sin(cd.a) * R, cd.h, Math.cos(cd.a) * R);
      cloud.lookAt(0, cd.h, 0);
      this.group.add(shadowed(cloud, true, true));
      this.clouds.push({ obj: cloud, baseRot: cloud.rotation.z, phase: rng() * 6.28 });
    });

    // a clay sun with rolled rays, fixed to the backdrop
    const sun = new THREE.Group();
    const mSun = makeClayMaterial({ color: 0xf6b636, color2: 0xf9cf5a, marble: 0.5, prints: 0.45, emissive: 0x6a3a00, emissiveIntensity: 0.35, seed: 90.9 });
    sun.add(new THREE.Mesh(clay(ellipsoid(0.85, 0.85, 0.2, 48), 0.02, 2.5, 120), mSun));
    const rays: THREE.BufferGeometry[] = [];
    for (let i = 0; i < 11; i++) {
      const a = (i / 11) * Math.PI * 2;
      const g = new THREE.ConeGeometry(0.13, 0.55, 12, 4);
      g.translate(0, 1.12, 0);
      g.rotateZ(a);
      rays.push(g);
    }
    sun.add(new THREE.Mesh(lumpify(weld(merge(rays)), 0.015, 4, 121), mSun));
    const sa = Math.PI + 0.32;
    const SR = SET_RADIUS - 0.45;
    sun.position.set(Math.sin(sa) * SR, 5.8, Math.cos(sa) * SR);
    sun.lookAt(0, 5.0, 0);
    this.group.add(shadowed(sun));
    this.clouds.push({ obj: sun, baseRot: sun.rotation.z, phase: 0 });
  }

  // ------------------------------------------------------------------- stars
  private buildStars() {
    const geo = clay(puffyStar(0.24, 0.12, 0.085), 0.006, 6, 130);
    STARS.forEach((def, index) => {
      const m = makeClayMaterial({ color: 0xf3c23a, color2: 0xffdc6a, marble: 0.4, prints: 0.4, roughness: 0.4, sheen: 0.45, emissive: 0x3a2600, emissiveIntensity: 0.6, seed: 131 + index });
      const group = new THREE.Group();
      group.position.set(def.x, def.y, def.z);
      group.add(new THREE.Mesh(geo, m));
      this.group.add(shadowed(group));
      this.stars.push({ group, def, collected: false, collectT: 0, index });
    });
  }

  // --------------------------------------------------------------- per-frame
  /** Continuous secondary physics (flower springs). */
  update(dt: number, px: number, pz: number, pSpeed: number) {
    const k = 120, c = 6;
    for (const f of this.flowers) {
      const dx = f.x - px, dz = f.z - pz;
      const d = Math.hypot(dx, dz);
      if (d < 0.42 && d > 1e-3) {
        const push = (1 - d / 0.42) * (2 + pSpeed) * 9;
        f.vx += (dz / d) * push * dt;
        f.vz -= (dx / d) * push * dt;
      }
      f.vx += (-f.ax * k - f.vx * c) * dt;
      f.vz += (-f.az * k - f.vz * c) * dt;
      f.ax = clamp(f.ax + f.vx * dt, -0.9, 0.9);
      f.az = clamp(f.az + f.vz * dt, -0.9, 0.9);
    }
    for (const s of this.stars) {
      if (s.collected && s.collectT < 1) s.collectT = Math.min(1, s.collectT + dt * 2.4);
    }
  }

  shockwave(x: number, z: number, strength: number) {
    for (const f of this.flowers) {
      const dx = f.x - x, dz = f.z - z, d = Math.hypot(dx, dz);
      if (d < 3 && d > 1e-3) {
        const s = strength * (1 - d / 3) * 6;
        f.vx += (dz / d) * s;
        f.vz -= (dx / d) * s;
      }
    }
  }

  /** Commit animated props — called only on stop-motion frames. */
  commit(holdTime: number) {
    this.time += holdTime > 0 ? holdTime : 1 / 60;
    const t = this.time;
    this.water.uniforms.uWaterTime.value = t;
    for (const f of this.flowers) {
      f.pivot.rotation.x = f.ax + Math.sin(t * 1.3 + f.phase) * 0.025;
      f.pivot.rotation.z = f.az + Math.cos(t * 1.1 + f.phase) * 0.025;
    }
    for (const s of this.stars) {
      const g = s.group;
      if (!s.collected) {
        g.visible = true;
        g.position.y = s.def.y + Math.sin(t * 2.1 + s.index) * 0.05;
        g.rotation.set(Math.sin(t * 1.7 + s.index) * 0.12, t * 1.3 + s.index, 0);
        g.scale.setScalar(1);
      } else {
        const k = s.collectT;
        g.visible = k < 1;
        g.position.y = s.def.y + k * 0.9;
        g.rotation.y += 0.9;
        const sq = 1 + Math.sin(k * Math.PI) * 0.5;
        g.scale.set(sq * (1 - k), (1 - k) / sq, 1 - k);
      }
    }
    for (const c of this.clouds) c.obj.rotation.z = c.baseRot + Math.sin(t * 0.4 + c.phase) * 0.03;
  }

  resetStars() {
    for (const s of this.stars) {
      s.collected = false;
      s.collectT = 0;
    }
  }

  dispose() {
    const geos = new Set<THREE.BufferGeometry>();
    const mats = new Set<THREE.Material>();
    const texes = new Set<THREE.Texture>();
    this.group.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) {
        geos.add(m.geometry);
        for (const mm of Array.isArray(m.material) ? m.material : [m.material]) {
          mats.add(mm);
          const map = (mm as THREE.MeshStandardMaterial).map;
          if (map) texes.add(map);
        }
      }
      if ((o as THREE.Light).isLight) (o as THREE.Light).dispose?.();
    });
    geos.forEach((g) => g.dispose());
    mats.forEach((m) => m.dispose());
    texes.forEach((t) => t.dispose());
    this.envTarget?.dispose();
    this.zeroTex?.dispose();
    this.scene.remove(this.group);
  }
}
