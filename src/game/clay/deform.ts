import * as THREE from 'three';

/**
 * A height field of permanent dents in the clay floor (footprints, craters).
 * Stamps are rasterised additively into a half-float render target that the
 * ground material samples for both vertex displacement and shading, so the
 * set accumulates the history of where Pip has been — like a real set the
 * animators have to keep re-smoothing.
 */
export type StampKind = 'foot' | 'crater';

interface Stamp {
  x: number;
  z: number;
  angle: number;
  sx: number;
  sz: number;
  depth: number;
  kind: StampKind;
  seed: number;
}

const STAMP_VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}
`;

const STAMP_FRAG = /* glsl */ `
uniform float uKind;
uniform float uDepth;
uniform float uSeed;
varying vec2 vUv;
void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float h = 0.0;
  if ( uKind < 0.5 ) {
    // a rounded clay shoe sole, heel pressed a bit deeper than the toe
    vec2 q = p / vec2( 0.62, 0.7 );
    float r = length( q );
    float heel = mix( 1.15, 0.85, p.y * 0.5 + 0.5 );
    float inner = 1.0 - smoothstep( 0.7, 1.0, r );
    h -= uDepth * heel * inner * ( 1.0 + 0.1 * sin( p.y * 21.0 + uSeed ) * inner );
    // displaced clay squeezes up around the sole
    // NB: pow() with a negative base is undefined in GLSL (NaN on many GPUs) — square explicitly
    float u = ( r - 1.1 ) / 0.13;
    h += uDepth * 0.42 * exp( -u * u );
  } else {
    float a = atan( p.y, p.x );
    float r = length( p ) * ( 1.0 + 0.07 * sin( a * 5.0 + uSeed ) + 0.04 * sin( a * 11.0 + uSeed * 2.3 ) );
    float t = r / 0.72;
    h -= uDepth * pow( max( 1.0 - t * t, 0.0 ), 1.2 );
    // clay squeezed outward heaps into a ragged, radially striated lip
    float u = ( r - 0.78 ) / 0.09;
    h += uDepth * 0.6 * exp( -u * u ) * ( 1.0 + 0.35 * sin( a * 14.0 + uSeed * 1.7 ) );
  }
  float edge = 1.0 - smoothstep( 0.9, 1.0, max( abs( p.x ), abs( p.y ) ) );
  gl_FragColor = vec4( h * edge, 0.0, 0.0, 1.0 );
}
`;

export class DeformField {
  readonly rt: THREE.WebGLRenderTarget;
  private readonly scene = new THREE.Scene();
  private readonly cam: THREE.OrthographicCamera;
  private readonly mesh: THREE.Mesh;
  private readonly mat: THREE.ShaderMaterial;
  private queue: Stamp[] = [];
  private needsClear = true;
  private seed = 0;

  constructor(size: number, readonly half: number) {
    this.rt = new THREE.WebGLRenderTarget(size, size, {
      type: THREE.HalfFloatType,
      format: THREE.RedFormat,
      depthBuffer: false,
      stencilBuffer: false,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      generateMipmaps: false,
    });
    this.rt.texture.name = 'clay-deform';
    this.cam = new THREE.OrthographicCamera(-half, half, half, -half, 0, 2);
    this.cam.position.set(0, 0, 1);
    this.mat = new THREE.ShaderMaterial({
      vertexShader: STAMP_VERT,
      fragmentShader: STAMP_FRAG,
      uniforms: { uKind: { value: 0 }, uDepth: { value: 0.02 }, uSeed: { value: 0 } },
      blending: THREE.AdditiveBlending,
      transparent: true,
      depthTest: false,
      depthWrite: false,
    });
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.mat);
    this.mesh.frustumCulled = false;
    this.scene.add(this.mesh);
  }

  get texture(): THREE.Texture {
    return this.rt.texture;
  }

  /** Queue a stamp; heading is the world yaw the shape faces (0 = +Z). */
  stamp(kind: StampKind, x: number, z: number, heading: number, sx: number, sz: number, depth: number) {
    if (Math.abs(x) > this.half || Math.abs(z) > this.half) return;
    this.queue.push({ kind, x, z, angle: -heading, sx, sz, depth, seed: (this.seed++ * 1.618) % 50 });
  }

  clear() {
    this.queue.length = 0;
    this.needsClear = true;
  }

  get pending() {
    return this.queue.length > 0 || this.needsClear;
  }

  flush(renderer: THREE.WebGLRenderer) {
    if (!this.pending) return;
    const prevTarget = renderer.getRenderTarget();
    const prevAuto = renderer.autoClear;
    const prevColor = renderer.getClearColor(new THREE.Color());
    const prevAlpha = renderer.getClearAlpha();
    renderer.setRenderTarget(this.rt);
    if (this.needsClear) {
      renderer.setClearColor(0x000000, 0);
      renderer.clear(true, false, false);
      this.needsClear = false;
    }
    renderer.autoClear = false;
    for (const s of this.queue) {
      this.mesh.position.set(s.x, s.z, 0);
      this.mesh.rotation.set(0, 0, s.angle);
      this.mesh.scale.set(s.sx, s.sz, 1);
      this.mat.uniforms.uKind.value = s.kind === 'foot' ? 0 : 1;
      this.mat.uniforms.uDepth.value = s.depth;
      this.mat.uniforms.uSeed.value = s.seed;
      renderer.render(this.scene, this.cam);
    }
    this.queue.length = 0;
    renderer.autoClear = prevAuto;
    renderer.setClearColor(prevColor, prevAlpha);
    renderer.setRenderTarget(prevTarget);
  }

  dispose() {
    this.rt.dispose();
    this.mat.dispose();
    this.mesh.geometry.dispose();
  }
}

/** CPU mirror of large dents so the puppet physically stands in craters. */
export class CraterField {
  private craters: { x: number; z: number; r: number; d: number }[] = [];

  add(x: number, z: number, r: number, d: number) {
    this.craters.push({ x, z, r, d });
    if (this.craters.length > 48) this.craters.shift();
  }

  clear() {
    this.craters.length = 0;
  }

  /** Height offset (negative inside craters) matching the stamp profile. */
  offset(x: number, z: number): number {
    let h = 0;
    for (const c of this.craters) {
      const t = Math.hypot(x - c.x, z - c.z) / c.r;
      if (t < 1) h -= c.d * Math.pow(1 - t * t, 1.2);
    }
    return Math.max(h, -0.16);
  }
}
