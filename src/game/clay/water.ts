import * as THREE from 'three';
import { NOISE_GLSL } from './shaders';

/**
 * Stop-motion water is usually poured resin or glossy gel, sculpted into
 * frozen wavelets; ripples are swapped in per frame. We fake both: a static
 * sculpted wave relief plus expanding rings whose time only advances on
 * committed stop-motion frames.
 */
const MAX_RIPPLES = 10;

export function makeWaterMaterial() {
  const ripples = Array.from({ length: MAX_RIPPLES }, () => new THREE.Vector4(0, 0, -100, 0));
  const uniforms = {
    uRipples: { value: ripples },
    uWaterTime: { value: 0 },
  };
  const m = new THREE.MeshPhysicalMaterial({
    color: 0x2a6d84,
    roughness: 0.09,
    metalness: 0,
    ior: 1.5,
    specularIntensity: 1,
    sheen: 0,
    envMapIntensity: 1.25,
  });
  m.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWaterW;')
      .replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvWaterW = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;');
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
varying vec3 vWaterW;
uniform vec4 uRipples[ ${MAX_RIPPLES} ];
uniform float uWaterTime;
${NOISE_GLSL}
vec3 waterPerturb( vec3 surfPos, vec3 surfNorm, float H, float faceDir ) {
  vec3 sX = dFdx( surfPos ); vec3 sY = dFdy( surfPos );
  vec3 R1 = cross( sY, surfNorm ); vec3 R2 = cross( surfNorm, sX );
  float det = dot( sX, R1 ) * faceDir;
  vec3 grad = sign( det ) * ( dFdx( H ) * R1 + dFdy( H ) * R2 );
  return normalize( abs( det ) * surfNorm - grad );
}`,
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
vec2 wp = vWaterW.xz;
float wH = 0.006 * clayNoise( vec3( wp * 1.6, 0.3 ) ) + 0.0025 * clayNoise( vec3( wp * 4.1 + 2.0, 1.1 ) );
// little poured-resin bubbles
{
  vec2 c = floor( wp / 0.09 ); vec2 f = fract( wp / 0.09 );
  vec3 rnd = clayHash33( vec3( c, 3.0 ) );
  float t = length( f - ( 0.5 + ( rnd.xy - 0.5 ) * 0.5 ) ) / 0.14;
  float b = step( rnd.z, 0.05 ) * max( 1.0 - t * t, 0.0 );
  wH += 0.0012 * b;
  diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.75, 0.85, 0.88 ), 0.35 * b );
}
for ( int i = 0; i < ${MAX_RIPPLES}; i ++ ) {
  vec4 r = uRipples[ i ];
  float age = uWaterTime - r.z;
  if ( age < 0.0 || age > 2.2 ) continue;
  float d = length( wp - r.xy );
  float R = 0.12 + age * 0.55;
  float w = 0.035 + age * 0.03;
  float fade = ( 1.0 - age / 2.2 ); fade *= fade;
  float u1 = ( d - R ) / w, u2 = ( d - R * 0.62 ) / w; // explicit squares: pow() of a negative base is undefined
  wH += r.w * 0.012 * fade * ( exp( -u1 * u1 ) + 0.5 * exp( -u2 * u2 ) );
}
`,
      )
      .replace('#include <normal_fragment_maps>', 'normal = waterPerturb( - vViewPosition, normal, wH, faceDirection );');
  };
  let next = 0;
  return {
    material: m,
    uniforms,
    addRipple(x: number, z: number, strength: number) {
      ripples[next].set(x, z, uniforms.uWaterTime.value, strength);
      next = (next + 1) % MAX_RIPPLES;
    },
    reset() {
      for (const r of ripples) r.set(0, 0, -100, 0);
    },
  };
}

export type Water = ReturnType<typeof makeWaterMaterial>;
