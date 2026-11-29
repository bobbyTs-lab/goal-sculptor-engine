import * as THREE from 'three';
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';

/**
 * "Camera" for the miniature set:
 *  1. Scene → HDR target (MSAA, depth texture).
 *  2. Ambient obscurance — the Alchemy estimator (McGuire et al., HPG 2011)
 *     at half resolution: contact darkening where clay meets clay.
 *  3. Depth of field. Circle of confusion follows the thin-lens relation used
 *     by Held, Cooper, O'Brien & Banks (ACM TOG 2010, "Using blur to affect
 *     perceived distance and size"): blur angle b = (A / z0)·|1 − z0/z|.
 *     A physically small aperture at puppet scale is what makes a scene read
 *     as a tabletop miniature. Gather uses a golden-angle spiral
 *     (Gustafsson's single-pass bokeh), at half resolution.
 *  4. Finish: exposure flicker (≤2 %, per pose), ACES filmic, sRGB, mild
 *     vignette, gentle grain, gate weave. All re-seeded per *exposure*,
 *     never per display frame, so held poses are perfectly still.
 */

const QUAD_VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4( position.xy, 0.0, 1.0 );
}
`;

const DEPTH_COMMON = /* glsl */ `
uniform sampler2D tDepth;
uniform float uNear;
uniform float uFar;
float linDepth( vec2 uv ) {
  float d = texture2D( tDepth, uv ).r;
  float z = d * 2.0 - 1.0;
  return ( 2.0 * uNear * uFar ) / ( uFar + uNear - z * ( uFar - uNear ) );
}
`;

const COC_COMMON = /* glsl */ `
uniform float uFocus;      // focus distance z0 (world units)
uniform float uAperture;   // aperture diameter A (world units)
uniform float uPxPerRad;   // full-res pixels per radian
uniform float uMaxCoc;     // full-res pixels (radius)
float cocPx( float z ) {
  // radius in pixels of the blur disc
  float b = ( uAperture / uFocus ) * abs( 1.0 - uFocus / z );
  return min( 0.5 * b * uPxPerRad, uMaxCoc );
}
`;

const AO_FRAG = /* glsl */ `
${DEPTH_COMMON}
uniform mat4 uProjInv;
uniform vec2 uTexel;
uniform float uRadius;
uniform float uIntensity;
uniform float uProjScale;
varying vec2 vUv;
vec3 viewPos( vec2 uv ) {
  float d = texture2D( tDepth, uv ).r;
  vec4 v = uProjInv * vec4( uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0 );
  return v.xyz / v.w;
}
float ign( vec2 p ) { return fract( 52.9829189 * fract( dot( p, vec2( 0.06711056, 0.00583715 ) ) ) ); }
void main() {
  float d = texture2D( tDepth, vUv ).r;
  if ( d >= 0.99999 ) { gl_FragColor = vec4( 1.0 ); return; }
  vec3 P = viewPos( vUv );
  // robust normal: per axis, difference against the neighbour on the same surface
  vec3 Pr = viewPos( vUv + vec2( uTexel.x, 0.0 ) ), Pl = viewPos( vUv - vec2( uTexel.x, 0.0 ) );
  vec3 Pu = viewPos( vUv + vec2( 0.0, uTexel.y ) ), Pd = viewPos( vUv - vec2( 0.0, uTexel.y ) );
  vec3 ddx = abs( Pr.z - P.z ) < abs( P.z - Pl.z ) ? Pr - P : P - Pl;
  vec3 ddy = abs( Pu.z - P.z ) < abs( P.z - Pd.z ) ? Pu - P : P - Pd;
  vec3 N = normalize( cross( ddx, ddy ) );
  float rPx = uRadius * uProjScale / -P.z;
  float ang = ign( gl_FragCoord.xy ) * 6.2831853;
  const int S = 12;
  float r2 = uRadius * uRadius;
  float sum = 0.0;
  for ( int i = 0; i < S; i ++ ) {
    float a = ( float( i ) + 0.5 ) / float( S );
    float th = ang + a * 6.2831853 * 3.0;      // spiral, 3 turns (McGuire et al.)
    vec2 off = vec2( cos( th ), sin( th ) ) * a * rPx * uTexel;
    vec3 v = viewPos( vUv + off ) - P;
    float vv = dot( v, v );
    float vn = dot( v, N );
    float f = max( r2 - vv, 0.0 );
    // Alchemy's z-proportional bias (P.z < 0 in view space) rejects self-occlusion on flat ground
    sum += f * f * f * max( ( vn + P.z * 0.004 - 0.002 ) / ( vv + 0.0005 ), 0.0 );
  }
  float A = max( 0.0, 1.0 - sum * uIntensity / ( r2 * r2 * r2 ) * ( 5.0 / float( S ) ) );
  // contact darkening matters up close; far away it only adds precision noise
  A = mix( A, 1.0, smoothstep( 7.0, 11.0, -P.z ) );
  gl_FragColor = vec4( vec3( A ), 1.0 );
}
`;

const DOF_FRAG = /* glsl */ `
${DEPTH_COMMON}
${COC_COMMON}
uniform sampler2D tColor;
uniform sampler2D tAO;
uniform float uUseAO;
uniform vec2 uTexel;      // half-res texel
uniform float uRadScale;
varying vec2 vUv;
const float GOLDEN = 2.39996323;
vec3 tap( vec2 uv ) {
  vec3 c = min( texture2D( tColor, uv ).rgb, vec3( 12.0 ) );
  float ao = mix( 1.0, texture2D( tAO, uv ).r, uUseAO );
  return c * ao;
}
void main() {
  float cz = linDepth( vUv );
  float cs = cocPx( cz ) * 0.5;            // to half-res pixels
  vec3 col = tap( vUv );
  float tot = 1.0;
  float maxB = uMaxCoc * 0.5;
  float radius = uRadScale;
  for ( float ang = 0.0; radius < maxB; ang += GOLDEN ) {
    vec2 tc = vUv + vec2( cos( ang ), sin( ang ) ) * uTexel * radius;
    vec3 sc = tap( tc );
    float sz = linDepth( tc );
    float ss = cocPx( sz ) * 0.5;
    if ( sz > cz ) ss = clamp( ss, 0.0, cs * 2.0 );
    float m = smoothstep( radius - 0.5, radius + 0.5, ss );
    col += mix( col / tot, sc, m );
    tot += 1.0;
    radius += uRadScale / radius;
  }
  gl_FragColor = vec4( col / tot, 1.0 );
}
`;

const FINAL_FRAG = /* glsl */ `
${DEPTH_COMMON}
${COC_COMMON}
uniform sampler2D tColor;
uniform sampler2D tAO;
uniform sampler2D tDof;
uniform float uUseAO;
uniform float uUseDof;
uniform float uExposure;
uniform float uGrain;
uniform float uVignette;
uniform float uCA;
uniform vec2 uWeave;
uniform float uSeed;
uniform vec2 uResolution;
varying vec2 vUv;

uniform vec2 uAOTexel;
// depth-aware 5-tap blur of the half-res, rotated-sample AO (hides its noise pattern)
float aoAt( vec2 uv ) {
  if ( uUseAO < 0.5 ) return 1.0;
  float z0 = linDepth( uv );
  float sum = texture2D( tAO, uv ).r, wsum = 1.0;
  vec2 o[4];
  o[0] = vec2( 1.5, 0.5 ); o[1] = vec2( -0.5, 1.5 ); o[2] = vec2( -1.5, -0.5 ); o[3] = vec2( 0.5, -1.5 );
  for ( int i = 0; i < 4; i ++ ) {
    vec2 t = uv + o[i] * uAOTexel;
    float w = 1.0 - smoothstep( 0.0, 0.04 * z0, abs( linDepth( t ) - z0 ) );
    sum += texture2D( tAO, t ).r * w;
    wsum += w;
  }
  return sum / wsum;
}
vec3 composite( vec2 uv ) {
  vec3 sharp = texture2D( tColor, uv ).rgb * aoAt( uv );
  if ( uUseDof < 0.5 ) return sharp;
  vec3 blur = texture2D( tDof, uv ).rgb;
  float c = cocPx( linDepth( uv ) );
  return mix( sharp, blur, smoothstep( 0.6, 2.2, c ) );
}

vec3 RRTAndODTFit( vec3 v ) {
  vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
  vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
  return a / b;
}
vec3 acesFilmic( vec3 color ) {
  const mat3 ACESInputMat = mat3( vec3( 0.59719, 0.07600, 0.02840 ), vec3( 0.35458, 0.90834, 0.13383 ), vec3( 0.04823, 0.01566, 0.83777 ) );
  const mat3 ACESOutputMat = mat3( vec3( 1.60475, -0.10208, -0.00327 ), vec3( -0.53108, 1.10813, -0.07276 ), vec3( -0.07367, -0.00605, 1.07602 ) );
  color = ACESInputMat * ( color / 0.6 );
  color = RRTAndODTFit( color );
  color = ACESOutputMat * color;
  return clamp( color, 0.0, 1.0 );
}
vec3 toSRGB( vec3 c ) {
  return mix( c * 12.92, 1.055 * pow( c, vec3( 1.0 / 2.4 ) ) - 0.055, step( vec3( 0.0031308 ), c ) );
}
float hash12( vec2 p ) {
  vec3 p3 = fract( vec3( p.xyx ) * 0.1031 );
  p3 += dot( p3, p3.yzx + 33.33 );
  return fract( ( p3.x + p3.y ) * p3.z );
}

void main() {
  vec2 uv = vUv + uWeave;
  vec2 dir = uv - 0.5;
  vec3 col;
  if ( uCA > 0.0 ) {
    float k = uCA * dot( dir, dir );
    col.r = composite( uv - dir * k ).r;
    col.g = composite( uv ).g;
    col.b = composite( uv + dir * k ).b;
  } else {
    col = composite( uv );
  }
  col *= uExposure;
  // gentle grade: slightly richer colour reads as "near and small" (Held et al. 2010)
  float l = dot( col, vec3( 0.2126, 0.7152, 0.0722 ) );
  col = max( mix( vec3( l ), col, 1.1 ), 0.0 );
  col = acesFilmic( col );
  col = toSRGB( col );
  // gentle S-curve: deeper shadows and fuller highlights, like a graded feature
  col = mix( col, col * col * ( 3.0 - 2.0 * col ), 0.35 );
  // optical vignette
  float v = 1.0 - uVignette * smoothstep( 0.25, 0.95, length( dir * vec2( uResolution.x / uResolution.y, 1.0 ) * 0.85 ) );
  col *= v;
  // grain, strongest in the mid-tones; changes per exposure only
  float lum = dot( col, vec3( 0.299, 0.587, 0.114 ) );
  vec2 gp = floor( gl_FragCoord.xy ) + uSeed * vec2( 37.1, 17.3 );
  float n = ( hash12( gp ) + hash12( gp + 71.7 ) - 1.0 );
  col += n * uGrain * ( 1.0 - abs( lum * 2.0 - 1.0 ) * 0.7 );
  // dither against banding
  col += ( hash12( gl_FragCoord.xy + 13.0 ) - 0.5 ) / 255.0;
  gl_FragColor = vec4( col, 1.0 );
}
`;

export interface PostSettings {
  ao: boolean;
  dof: boolean;
  film: boolean;
  msaa: number;
  dofQuality: number; // radius step; larger = cheaper
}

export class PostFX {
  private sceneRT: THREE.WebGLRenderTarget;
  private aoRT: THREE.WebGLRenderTarget;
  private dofRT: THREE.WebGLRenderTarget;
  private readonly aoQuad: FullScreenQuad;
  private readonly dofQuad: FullScreenQuad;
  private readonly finalQuad: FullScreenQuad;
  private readonly aoMat: THREE.ShaderMaterial;
  private readonly dofMat: THREE.ShaderMaterial;
  private readonly finalMat: THREE.ShaderMaterial;
  private width = 1;
  private height = 1;
  /** Focus distance (world units) — the focus puller keeps Pip sharp. */
  focus = 3.6;
  /** Aperture diameter in world units (1 unit ≈ 20 cm). */
  aperture = 0.05;
  exposure = 1;

  constructor(private readonly renderer: THREE.WebGLRenderer, private settings: PostSettings) {
    this.sceneRT = this.makeSceneRT(1, 1);
    const halfOpts = { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter };
    this.aoRT = new THREE.WebGLRenderTarget(1, 1, { ...halfOpts, type: THREE.UnsignedByteType });
    this.dofRT = new THREE.WebGLRenderTarget(1, 1, halfOpts);

    const depthUniforms = () => ({ tDepth: { value: this.sceneRT.depthTexture }, uNear: { value: 0.05 }, uFar: { value: 80 } });
    const cocUniforms = () => ({ uFocus: { value: 3.6 }, uAperture: { value: 0.05 }, uPxPerRad: { value: 1000 }, uMaxCoc: { value: 14 } });

    this.aoMat = new THREE.ShaderMaterial({
      vertexShader: QUAD_VERT,
      fragmentShader: AO_FRAG,
      uniforms: {
        ...depthUniforms(),
        uProjInv: { value: new THREE.Matrix4() },
        uTexel: { value: new THREE.Vector2() },
        uRadius: { value: 0.22 },
        uIntensity: { value: 0.2 },
        uProjScale: { value: 500 },
      },
      depthTest: false,
      depthWrite: false,
    });
    this.dofMat = new THREE.ShaderMaterial({
      vertexShader: QUAD_VERT,
      fragmentShader: DOF_FRAG,
      uniforms: {
        ...depthUniforms(),
        ...cocUniforms(),
        tColor: { value: this.sceneRT.texture },
        tAO: { value: this.aoRT.texture },
        uUseAO: { value: 1 },
        uTexel: { value: new THREE.Vector2() },
        uRadScale: { value: 0.75 },
      },
      depthTest: false,
      depthWrite: false,
    });
    this.finalMat = new THREE.ShaderMaterial({
      vertexShader: QUAD_VERT,
      fragmentShader: FINAL_FRAG,
      uniforms: {
        ...depthUniforms(),
        ...cocUniforms(),
        tColor: { value: this.sceneRT.texture },
        tAO: { value: this.aoRT.texture },
        tDof: { value: this.dofRT.texture },
        uUseAO: { value: 1 },
        uUseDof: { value: 1 },
        uExposure: { value: 1 },
        uGrain: { value: 0.018 },
        uVignette: { value: 0.32 },
        uCA: { value: 0.0025 },
        uWeave: { value: new THREE.Vector2() },
        uSeed: { value: 0 },
        uResolution: { value: new THREE.Vector2(1, 1) },
        uAOTexel: { value: new THREE.Vector2(1, 1) },
      },
      depthTest: false,
      depthWrite: false,
    });
    this.finalMat.toneMapped = false;
    this.aoQuad = new FullScreenQuad(this.aoMat);
    this.dofQuad = new FullScreenQuad(this.dofMat);
    this.finalQuad = new FullScreenQuad(this.finalMat);
  }

  private makeSceneRT(w: number, h: number) {
    return new THREE.WebGLRenderTarget(w, h, {
      type: THREE.HalfFloatType,
      samples: this.settings.msaa,
      // 32-bit float depth: AO reconstructs view-space positions from it, and
      // 24/16-bit depth terraces flat ground at grazing angles into false occlusion bands
      depthTexture: new THREE.DepthTexture(w, h, THREE.FloatType),
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
    });
  }

  configure(settings: PostSettings) {
    const msaaChanged = settings.msaa !== this.settings.msaa;
    this.settings = settings;
    if (msaaChanged) {
      this.sceneRT.dispose();
      this.sceneRT = this.makeSceneRT(this.width, this.height);
      for (const m of [this.aoMat, this.dofMat, this.finalMat]) {
        m.uniforms.tDepth.value = this.sceneRT.depthTexture;
        if (m.uniforms.tColor) m.uniforms.tColor.value = this.sceneRT.texture;
      }
    }
    this.dofMat.uniforms.uRadScale.value = settings.dofQuality;
  }

  setSize(w: number, h: number) {
    this.width = Math.max(1, Math.floor(w));
    this.height = Math.max(1, Math.floor(h));
    this.sceneRT.setSize(this.width, this.height);
    const hw = Math.max(1, Math.floor(this.width / 2)), hh = Math.max(1, Math.floor(this.height / 2));
    this.aoRT.setSize(hw, hh);
    this.dofRT.setSize(hw, hh);
    this.aoMat.uniforms.uTexel.value.set(1 / hw, 1 / hh);
    this.dofMat.uniforms.uTexel.value.set(1 / hw, 1 / hh);
    this.finalMat.uniforms.uResolution.value.set(this.width, this.height);
    this.finalMat.uniforms.uAOTexel.value.set(1 / hw, 1 / hh);
  }

  /** Re-seed per-exposure film artefacts. */
  newExposure(frame: number, rng: () => number) {
    const f = this.finalMat.uniforms;
    f.uSeed.value = frame % 997;
    if (this.settings.film) {
      this.exposure = 1 + (rng() - 0.5) * 0.024; // ≤ ±1.2 %, stepped with the poses
      // no gate weave: sub-pixel resampling softens every frame, and DSLR-shot stop-motion has none
      f.uWeave.value.set(0, 0);
    } else {
      this.exposure = 1;
      f.uWeave.value.set(0, 0);
    }
  }

  render(scene: THREE.Scene, camera: THREE.PerspectiveCamera) {
    const r = this.renderer;
    const s = this.settings;
    const fovY = THREE.MathUtils.degToRad(camera.fov);
    const pxPerRad = this.height / fovY;
    const maxCoc = Math.min(20, Math.max(6, this.height / 60));
    for (const m of [this.aoMat, this.dofMat, this.finalMat]) {
      m.uniforms.uNear.value = camera.near;
      m.uniforms.uFar.value = camera.far;
      if (m.uniforms.uFocus) {
        m.uniforms.uFocus.value = this.focus;
        m.uniforms.uAperture.value = this.aperture;
        m.uniforms.uPxPerRad.value = pxPerRad;
        m.uniforms.uMaxCoc.value = maxCoc;
      }
    }

    r.setRenderTarget(this.sceneRT);
    r.clear();
    r.render(scene, camera);

    if (s.ao) {
      this.aoMat.uniforms.uProjInv.value.copy(camera.projectionMatrixInverse);
      this.aoMat.uniforms.uProjScale.value = (this.height * 0.5) / Math.tan(fovY / 2) * 0.5; // half-res
      r.setRenderTarget(this.aoRT);
      this.aoQuad.render(r);
    }
    const useAO = s.ao ? 1 : 0;
    this.dofMat.uniforms.uUseAO.value = useAO;
    this.finalMat.uniforms.uUseAO.value = useAO;

    if (s.dof) {
      r.setRenderTarget(this.dofRT);
      this.dofQuad.render(r);
    }
    const f = this.finalMat.uniforms;
    f.uUseDof.value = s.dof ? 1 : 0;
    f.uExposure.value = this.exposure;
    f.uGrain.value = s.film ? 0.016 : 0.005;
    f.uCA.value = s.film ? 0.003 : 0;
    r.setRenderTarget(null);
    this.finalQuad.render(r);
  }

  dispose() {
    this.sceneRT.dispose();
    this.aoRT.dispose();
    this.dofRT.dispose();
    this.aoMat.dispose();
    this.dofMat.dispose();
    this.finalMat.dispose();
    this.aoQuad.dispose();
    this.dofQuad.dispose();
    this.finalQuad.dispose();
  }
}
