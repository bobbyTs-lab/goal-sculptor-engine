import * as THREE from 'three';
import {
  CLAY_COLOR_FRAG,
  CLAY_FRAG_PARS,
  CLAY_NORMAL_FRAG,
  CLAY_ROUGHNESS_FRAG,
  CLAY_VERT_MAIN,
  CLAY_VERT_PARS,
  CLAY_WRAP_FROM,
  CLAY_WRAP_TO,
} from './shaders';

/** Uniforms shared by every clay material (updated once per committed pose). */
export const clayGlobals = {
  uClayFrame: { value: 0 },
  /** Boil displacement in world units (~0.1% of Pip's height at boil = 1). */
  uClayBoilAmp: { value: 0.0012 },
  /** Density of fingerprints that come and go each pose. */
  uClayBoilPrints: { value: 0.14 },
  uClayWrap: { value: 0.28 },
};

export interface ClayOptions {
  color: THREE.ColorRepresentation;
  /** Second clay colour imperfectly kneaded in. */
  color2?: THREE.ColorRepresentation;
  marble?: number;
  roughness?: number;
  sheen?: number;
  sheenRoughness?: number;
  /** Multiplier on all procedural relief. */
  bump?: number;
  /** Fingerprint density per cell, 0..1. */
  prints?: number;
  pits?: number;
  pitSize?: number;
  /** Dust / crumb density, 0..1 (keep sparse). */
  speck?: number;
  strokes?: number;
  /** 0 none, 1 bricks, 2 horizontal shingles. */
  score?: 0 | 1 | 2;
  /** Puppets boil; set pieces are rarely touched between frames. */
  boil?: boolean;
  ground?: boolean;
  seed?: number;
  emissive?: THREE.ColorRepresentation;
  emissiveIntensity?: number;
  envMapIntensity?: number;
  /** A thin oily film over the clay: plasticine's soft second highlight. */
  waxy?: boolean;
  /** 0..1 light scattered through thin clay when back-lit. */
  translucency?: number;
  extraUniforms?: Record<string, THREE.IUniform>;
}

const registry = new Set<THREE.MeshPhysicalMaterial>();
let lowQuality = false;
let warnedWrap = false;
let seedCounter = 1;

const expandedLights = (() => {
  const src = THREE.ShaderChunk.lights_physical_pars_fragment;
  if (!src.includes(CLAY_WRAP_FROM)) {
    if (!warnedWrap) console.warn('[clay] wrap-lighting hook not found; falling back to Lambert');
    warnedWrap = true;
    return src;
  }
  return src.replace(CLAY_WRAP_FROM, CLAY_WRAP_TO);
})();

// One shared function object => identical customProgramCacheKey => one GL
// program per define-combination, no matter how many clay materials exist.
function clayOnBeforeCompile(this: THREE.MeshPhysicalMaterial, shader: THREE.WebGLProgramParametersWithUniforms) {
  Object.assign(shader.uniforms, clayGlobals, this.userData.clayUniforms);
  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', `#include <common>\n${CLAY_VERT_PARS}`)
    .replace('#include <begin_vertex>', `#include <begin_vertex>\n${CLAY_VERT_MAIN}`);
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <common>', `#include <common>\n${CLAY_FRAG_PARS}`)
    .replace('#include <lights_physical_pars_fragment>', expandedLights)
    .replace('#include <color_fragment>', `#include <color_fragment>\n${CLAY_COLOR_FRAG}`)
    .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\n${CLAY_ROUGHNESS_FRAG}`)
    .replace('#include <normal_fragment_maps>', CLAY_NORMAL_FRAG)
    // the oily film follows the fingerprints rather than sitting on them like varnish
    .replace('#include <clearcoat_normal_fragment_begin>', '#ifdef USE_CLEARCOAT\n\tvec3 clearcoatNormal = normal;\n#endif');
}

function applyDefines(m: THREE.MeshPhysicalMaterial) {
  const d = { ...((m.defines || {}) as Record<string, string>) };
  if (m.userData.clayBoil) d.CLAY_BOIL = '';
  else delete d.CLAY_BOIL;
  if (m.userData.clayGround) d.CLAY_GROUND = '';
  else delete d.CLAY_GROUND;
  if (lowQuality) d.CLAY_LQ = '';
  else delete d.CLAY_LQ;
  m.defines = d;
}

export function makeClayMaterial(o: ClayOptions): THREE.MeshPhysicalMaterial {
  const color = new THREE.Color(o.color);
  const m = new THREE.MeshPhysicalMaterial({
    color,
    roughness: o.roughness ?? 0.56,
    metalness: 0,
    sheen: o.sheen ?? 0.25,
    sheenRoughness: o.sheenRoughness ?? 0.55,
    sheenColor: color.clone().lerp(new THREE.Color(1, 1, 1), 0.35),
    specularIntensity: 0.8,
    ior: 1.46,
    envMapIntensity: o.envMapIntensity ?? 1,
    clearcoat: o.waxy ? 0.32 : 0,
    clearcoatRoughness: 0.42,
  });
  if (o.emissive !== undefined) {
    m.emissive = new THREE.Color(o.emissive);
    m.emissiveIntensity = o.emissiveIntensity ?? 1;
  }
  m.userData.clayBoil = !!o.boil;
  m.userData.clayGround = !!o.ground;
  m.userData.clayUniforms = {
    uClaySeed: { value: o.seed ?? (seedCounter++ * 0.6180339) % 97 },
    uClayBump: { value: o.bump ?? 1 },
    uClayPrints: { value: o.prints ?? 0.32 },
    uClayPits: { value: o.pits ?? 0.06 },
    uClayPitSize: { value: o.pitSize ?? 0.018 },
    uClaySpeck: { value: o.speck ?? 0.035 },
    uClayMarble: { value: o.marble ?? 0 },
    uClayColor2: { value: new THREE.Color(o.color2 ?? o.color) },
    uClayScore: { value: o.score ?? 0 },
    uClayStrokes: { value: o.strokes ?? 1 },
    uClayTrans: { value: o.translucency ?? 0 },
    ...(o.extraUniforms || {}),
  };
  m.onBeforeCompile = clayOnBeforeCompile;
  applyDefines(m);
  registry.add(m);
  return m;
}

export function setClayLowQuality(lq: boolean) {
  if (lq === lowQuality) return;
  lowQuality = lq;
  for (const m of registry) {
    applyDefines(m);
    m.needsUpdate = true;
  }
}

export function disposeClayMaterials() {
  for (const m of registry) m.dispose();
  registry.clear();
  seedCounter = 1;
}

export function forgetClayMaterial(m: THREE.Material) {
  registry.delete(m as THREE.MeshPhysicalMaterial);
}
