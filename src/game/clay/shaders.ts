/**
 * GLSL for the plasticine look. Injected into MeshPhysicalMaterial via
 * onBeforeCompile so we keep three.js's PBR lighting, shadows and IBL.
 *
 * Surface detail is evaluated procedurally in *object space* (so marks stick
 * to the clay when it moves, as a real thumbprint would) and turned into a
 * normal with Mikkelsen's screen-space-derivative bump mapping, which needs
 * no UVs or tangents (Mikkelsen 2010, "Bump Mapping Unparametrized Surfaces
 * on the GPU", JGT). Unlike three's built-in variant we keep the surface
 * derivatives unnormalised so heights are in world units and the bump looks
 * the same at any distance.
 *
 * Every feature is band-limited with the pixel footprint (fwidth) so fine
 * ridges fade out instead of aliasing into shimmer.
 */

export const NOISE_GLSL = /* glsl */ `
vec3 clayHash33( vec3 p3 ) {
  p3 = fract( p3 * vec3( 0.1031, 0.1030, 0.0973 ) );
  p3 += dot( p3, p3.yxz + 33.33 );
  return fract( ( p3.xxy + p3.yxx ) * p3.zyx );
}
float clayHash13( vec3 p3 ) {
  p3 = fract( p3 * 0.1031 );
  p3 += dot( p3, p3.zyx + 31.32 );
  return fract( ( p3.x + p3.y ) * p3.z );
}
// Gradient noise, roughly [-0.7, 0.7]
float clayNoise( vec3 p ) {
  vec3 i = floor( p );
  vec3 f = fract( p );
  vec3 u = f * f * ( 3.0 - 2.0 * f );
  float n000 = dot( clayHash33( i ) * 2.0 - 1.0, f );
  float n100 = dot( clayHash33( i + vec3( 1.0, 0.0, 0.0 ) ) * 2.0 - 1.0, f - vec3( 1.0, 0.0, 0.0 ) );
  float n010 = dot( clayHash33( i + vec3( 0.0, 1.0, 0.0 ) ) * 2.0 - 1.0, f - vec3( 0.0, 1.0, 0.0 ) );
  float n110 = dot( clayHash33( i + vec3( 1.0, 1.0, 0.0 ) ) * 2.0 - 1.0, f - vec3( 1.0, 1.0, 0.0 ) );
  float n001 = dot( clayHash33( i + vec3( 0.0, 0.0, 1.0 ) ) * 2.0 - 1.0, f - vec3( 0.0, 0.0, 1.0 ) );
  float n101 = dot( clayHash33( i + vec3( 1.0, 0.0, 1.0 ) ) * 2.0 - 1.0, f - vec3( 1.0, 0.0, 1.0 ) );
  float n011 = dot( clayHash33( i + vec3( 0.0, 1.0, 1.0 ) ) * 2.0 - 1.0, f - vec3( 0.0, 1.0, 1.0 ) );
  float n111 = dot( clayHash33( i + vec3( 1.0, 1.0, 1.0 ) ) * 2.0 - 1.0, f - vec3( 1.0, 1.0, 1.0 ) );
  return mix( mix( mix( n000, n100, u.x ), mix( n010, n110, u.x ), u.y ),
              mix( mix( n001, n101, u.x ), mix( n011, n111, u.x ), u.y ), u.z );
}
`;

/** Shared vertex declarations. */
export const CLAY_VERT_PARS = /* glsl */ `
varying vec3 vClayObj;
varying vec3 vClayObjN;
uniform float uClayFrame;
uniform float uClayBoilAmp;
#ifdef CLAY_GROUND
  attribute vec2 clayMask;
  varying vec2 vClayMask;
  varying vec2 vClayDeformUv;
  uniform sampler2D uDeformTex;
  uniform float uDeformHalf;
#endif
${NOISE_GLSL}
`;

/** Runs right after <begin_vertex>; `transformed` and `objectNormal` exist. */
export const CLAY_VERT_MAIN = /* glsl */ `
// Rest-pose position/normal: marks stay glued to the clay as skinned limbs bend.
// (objectNormal is already skinned at this point, so use the raw attribute.)
#ifdef USE_INSTANCING
  vClayObj = ( instanceMatrix * vec4( position, 1.0 ) ).xyz;
  vClayObjN = normalize( mat3( instanceMatrix ) * normal );
#else
  vClayObj = position;
  vClayObjN = normal;
#endif
#ifdef CLAY_BOIL
  // "Boiling": the animator's hands nudge the surface between exposures.
  // Re-seeded once per committed pose, held perfectly still otherwise.
  vec3 clayBoilSeed = vec3( 0.731, 1.372, 0.513 ) * uClayFrame;
  transformed += normal * uClayBoilAmp * clayNoise( position * 9.0 + clayBoilSeed );
#endif
#ifdef CLAY_GROUND
  vClayMask = clayMask;
  vClayDeformUv = ( position.xz + uDeformHalf ) / ( 2.0 * uDeformHalf );
  transformed.y += clamp( texture2D( uDeformTex, vClayDeformUv ).r, -0.16, 0.08 );
#endif
`;

export const CLAY_FRAG_PARS = /* glsl */ `
varying vec3 vClayObj;
varying vec3 vClayObjN;
uniform float uClayFrame;
uniform float uClayBoilPrints;
uniform float uClaySeed;
uniform float uClayBump;
uniform float uClayPrints;
uniform float uClayPits;
uniform float uClayPitSize;
uniform float uClaySpeck;
uniform float uClayMarble;
uniform vec3 uClayColor2;
uniform float uClayScore;
uniform float uClayWrap;
uniform float uClayStrokes;
uniform float uClayTrans;
#ifdef CLAY_GROUND
  varying vec2 vClayMask;
  varying vec2 vClayDeformUv;
  uniform sampler2D uDeformTex;
  uniform vec3 uGroundA;
  uniform vec3 uGroundB;
  uniform vec3 uGroundC;
  uniform vec3 uGroundPath;
#endif
${NOISE_GLSL}

// 1 while a feature of this wavelength spans >~3 pixels, fading to 0 near Nyquist.
float clayFade( float px, float wavelength ) {
  return 1.0 - smoothstep( 0.22, 0.6, px / wavelength );
}

// One layer of finger/thumb prints in a 2D cell grid (applied triplanar).
// Each cell holds at most one print, kept fully inside the cell, so a layer
// is continuous without neighbour searches.
void clayPrint2D( vec2 q, float cell, float density, float seed, float warp, float breaks, float px, float wgt, inout float h, inout float mask ) {
  const float RIDGE = 0.0065;          // ~1.3 mm ridge pitch at puppet scale (real ≈ 0.45 mm; exaggerated ~3x to survive the lens)
  const float RF = 0.23;               // print radius as a fraction of the cell
  vec2 cq = q / cell;
  vec2 c = floor( cq );
  vec2 f = cq - c;
  vec3 rnd = clayHash33( vec3( c, seed ) );
  float present = step( clayHash13( vec3( c * 1.37, seed + 5.17 ) ), density );
  vec2 center = 0.5 + ( rnd.xy - 0.5 ) * ( 1.0 - 2.0 * RF - 0.04 );
  vec2 dv = ( f - center ) * cell;
  float a = rnd.z * 6.2831853;
  vec2 ax = vec2( cos( a ), sin( a ) );
  vec2 dd = dv + ax * dot( dv, ax ) * 0.4;   // elliptical: finger pads are longer than wide
  float len = length( dd );
  float t = len / ( RF * cell );
  float inside = present * ( 1.0 - smoothstep( 0.62, 1.0, t ) );
  float dent = present * pow( max( 1.0 - t * t, 0.0 ), 2.0 );
  // loops & whorls rather than bullseyes: an off-centre core and an angular phase term
  vec2 core = dd - ax * ( 0.35 * RF * cell ) * ( rnd.y - 0.5 );
  float ang = atan( core.y, core.x );
  float loopy = ( 1.4 + 1.6 * rnd.y ) * sin( ang + rnd.z * 6.2831853 );
  float ridges = sin( length( core ) / RIDGE * 6.2831853 + warp + loopy );
  h += wgt * ( -0.0022 * dent + 0.0003 * ridges * inside * clayFade( px, RIDGE ) * mix( 0.15, 1.0, breaks ) );
  mask = max( mask, inside * wgt );
}

struct ClaySurf {
  float h;        // height offset, world units
  float print;    // 0..1 inside a fingerprint (finger oil => smoother)
  float speck;    // 0..1 dust / foreign clay speck
  vec3 speckCol;
  float mottle;   // value variation
  float marble;   // 0..1 imperfect-mix streaks toward color 2
  float cavity;
};

ClaySurf claySurface( vec3 p, float px ) {
  ClaySurf o;
  vec3 q = p + uClaySeed * vec3( 17.31, 9.73, 4.19 );
  vec3 qb = q;
  #ifdef CLAY_BOIL
    // small domain shift per pose: mid-frequency lumps crawl like re-handled clay
    qb += ( clayHash33( vec3( uClayFrame, 1.0, 7.0 ) ) - 0.5 ) * 0.035;
  #endif
  float h = 0.0;
  // Soft hand-smoothed unevenness (a few mm) — silhouettes get theirs from geometry.
  h += 0.012 * clayNoise( qb * 7.0 ) * clayFade( px, 0.14 );
  h += 0.004 * clayNoise( qb * 17.0 + 3.1 ) * clayFade( px, 0.06 );
  // Finger-smoothing strokes: fine parallel drag lines in patches.
  vec3 dir = normalize( vec3( 0.8, 0.35, 0.5 ) + 0.45 * sin( uClaySeed * vec3( 1.3, 2.1, 3.7 ) ) );
  float along = dot( q, dir );
  vec3 perp = q - along * dir;
  // wobbling lines so they read as a fingertip dragged over clay, not as a weave
  float strokes = clayNoise( perp * 85.0 + along * 2.5 + 2.0 * clayNoise( q * 5.0 + 3.0 ) );
  float strokeMask = smoothstep( 0.18, 0.45, clayNoise( q * 2.6 + 7.0 ) );
  h += 0.0011 * uClayStrokes * strokes * strokeMask * clayFade( px, 0.012 );

  float printMask = 0.0;
  {
    vec3 an = abs( normalize( vClayObjN ) );
    vec3 tw = an * an;
    tw *= tw;
    tw /= ( tw.x + tw.y + tw.z );
    float warp = clayNoise( q * 9.0 + 1.3 ) * 2.2;                       // whorl / loop distortion
    float breaks = smoothstep( -0.2, 0.12, clayNoise( q * 30.0 + 7.7 ) ); // ridge endings (minutiae)
    float bseed = 0.0;
    #ifdef CLAY_BOIL
      bseed = 13.0 + uClayFrame * 3.17;   // a few prints come and go each pose
    #endif
    for ( int i = 0; i < 3; i ++ ) {
      float w = i == 0 ? tw.x : ( i == 1 ? tw.y : tw.z );
      if ( w < 0.03 ) continue;
      vec2 pq = i == 0 ? q.yz : ( i == 1 ? q.zx : q.xy );
      float fi = float( i );
      clayPrint2D( pq, 0.34, uClayPrints, 1.0 + fi * 11.0, warp, breaks, px, w, h, printMask );
      #ifndef CLAY_LQ
      clayPrint2D( pq + 0.13, 0.25, uClayPrints * 0.75, 7.0 + fi * 11.0, warp, breaks, px, w, h, printMask );
      #endif
      #ifdef CLAY_BOIL
        clayPrint2D( pq + 0.29, 0.3, uClayBoilPrints, bseed + fi * 5.0, warp, breaks, px, w, h, printMask );
      #endif
    }
  }

  // Tool pokes / trapped air pits.
  {
    float cell = uClayPitSize * 4.0;
    vec3 cq = q / cell + 31.7;
    vec3 c = floor( cq );
    vec3 f = cq - c;
    vec3 ctr = 0.5 + ( clayHash33( c ) - 0.5 ) * 0.4;
    float t = length( f - ctr ) / 0.25;
    float present = step( clayHash13( c + 2.3 ), uClayPits );
    float pit = present * pow( max( 1.0 - t * t, 0.0 ), 1.5 );
    h -= uClayPitSize * 0.12 * pit * clayFade( px, uClayPitSize );
  }

  // Scored lines (bricks / roof shingles) drawn with a modelling tool.
  if ( uClayScore > 0.5 ) {
    float wob = 0.012 * clayNoise( p * 9.0 );
    float rowH = uClayScore > 1.5 ? 0.11 : 0.15;
    float rowF = fract( ( p.y + wob ) / rowH );
    float g = 1.0 - smoothstep( 0.0, 0.07, min( rowF, 1.0 - rowF ) );
    if ( uClayScore < 1.5 ) {
      float rowI = floor( ( p.y + wob ) / rowH );
      float colF = fract( ( p.x + p.z + wob ) / 0.3 + 0.5 * mod( rowI, 2.0 ) );
      g = max( g, 1.0 - smoothstep( 0.0, 0.035, min( colF, 1.0 - colF ) ) );
    }
    h -= 0.0045 * g;
  }

  // Micro grain of the clay body.
  h += 0.0001 * clayNoise( qb * 190.0 ) * clayFade( px, 0.005 );

  // Dust, lint and crumbs of other colours picked up from the animators' hands.
  {
    vec3 cq = q / 0.05 + 71.3;
    vec3 c = floor( cq );
    vec3 f = cq - c;
    vec3 rnd = clayHash33( c );
    float t = length( f - ( 0.5 + ( rnd - 0.5 ) * 0.6 ) ) / 0.14;
    float present = step( clayHash13( c + 9.1 ), uClaySpeck );
    o.speck = present * ( 1.0 - smoothstep( 0.55, 1.0, t ) ) * clayFade( px, 0.012 );
    float pick = rnd.z;
    o.speckCol = pick < 0.55 ? vec3( 0.06, 0.05, 0.045 ) :
                 pick < 0.7 ? vec3( 0.55, 0.12, 0.1 ) :
                 pick < 0.85 ? vec3( 0.12, 0.22, 0.55 ) : vec3( 0.9, 0.88, 0.82 );
  }

  o.mottle = 0.035 * clayNoise( q * 2.3 ) + 0.02 * clayNoise( q * 8.0 + 1.3 );
  float mv = clayNoise( vec3( q.x * 1.4, q.y * 5.5, q.z * 1.4 ) + 1.7 * clayNoise( q * 1.9 ) );
  o.marble = smoothstep( 0.05, 0.22, mv ) * uClayMarble;
  o.h = h * uClayBump;
  o.print = printMask;
  o.cavity = smoothstep( -0.001, -0.004, h );
  return o;
}

// Mikkelsen (2010) surface-gradient bump with unnormalised derivatives,
// so H is interpreted in world units.
vec3 clayPerturb( vec3 surfPos, vec3 surfNorm, float H, float faceDir ) {
  vec3 sX = dFdx( surfPos );
  vec3 sY = dFdy( surfPos );
  vec3 R1 = cross( sY, surfNorm );
  vec3 R2 = cross( surfNorm, sX );
  float det = dot( sX, R1 ) * faceDir;
  vec3 grad = sign( det ) * ( dFdx( H ) * R1 + dFdy( H ) * R2 );
  return normalize( abs( det ) * surfNorm - grad );
}
`;

/** Replaces the body of <color_fragment> (after it runs). */
export const CLAY_COLOR_FRAG = /* glsl */ `
float clayPx = length( fwidth( vClayObj ) );
ClaySurf clayS = claySurface( vClayObj, clayPx );
float clayH = clayS.h;
float clayPress = 0.0;
#ifdef CLAY_GROUND
{
  vec2 wxz = vClayObj.xz;
  float pt = vClayMask.y + 0.07 * clayNoise( vec3( wxz * 2.6, 1.7 ) );
  float tA = smoothstep( -0.24, -0.2, pt );
  float tB = smoothstep( 0.27, 0.31, pt );
  vec3 g = mix( uGroundA, uGroundB, tA );
  g = mix( g, uGroundC, tB );
  float pathT = vClayMask.x + 0.11 * clayNoise( vec3( wxz * 3.3, 4.2 ) );
  float pathM = smoothstep( 0.47, 0.53, pathT );
  g = mix( g, uGroundPath, pathM );
  diffuseColor.rgb = g;
  // grooves where separately-pressed sheets of clay meet
  float seam = max( 1.0 - smoothstep( 0.0, 0.022, abs( pt + 0.22 ) ), 1.0 - smoothstep( 0.0, 0.022, abs( pt - 0.29 ) ) );
  seam = max( seam, 1.0 - smoothstep( 0.0, 0.03, abs( pathT - 0.5 ) ) );
  clayH -= 0.0035 * seam;
  // footprints and craters pressed into the floor
  float dh = clamp( texture2D( uDeformTex, vClayDeformUv ).r, -0.16, 0.08 );
  clayH += dh;
  clayPress = smoothstep( 0.0, -0.02, dh );
}
#endif
diffuseColor.rgb = mix( diffuseColor.rgb, uClayColor2, clayS.marble );
diffuseColor.rgb *= 1.0 + clayS.mottle;
diffuseColor.rgb *= 1.0 - 0.12 * clayS.cavity - 0.08 * clayPress;
diffuseColor.rgb = mix( diffuseColor.rgb, clayS.speckCol, clayS.speck * 0.85 );
`;

export const CLAY_ROUGHNESS_FRAG = /* glsl */ `
roughnessFactor = clamp( roughnessFactor + 0.07 * clayNoise( vClayObj * 4.3 + uClaySeed ) - 0.15 * clayS.print + 0.15 * clayS.speck - 0.14 * clayPress, 0.12, 1.0 );
`;

export const CLAY_NORMAL_FRAG = /* glsl */ `
normal = clayPerturb( - vViewPosition, normal, clayH, faceDirection );
`;

/**
 * Wrap lighting for the diffuse lobe only: light bleeding past the
 * terminator, a cheap stand-in for plasticine's short-range subsurface
 * scattering (Green, GPU Gems ch. 16). Specular keeps plain N·L.
 */
export const CLAY_WRAP_FROM = 'reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );';
export const CLAY_WRAP_TO = /* glsl */ `
float clayNL = dot( geometryNormal, directLight.direction );
vec3 clayIrr = directLight.color * saturate( ( clayNL + uClayWrap ) / ( 1.0 + uClayWrap ) );
#ifdef USE_SHEEN
  clayIrr *= sheenEnergyComp;
#endif
reflectedLight.directDiffuse += clayIrr * diffuseBRDF * ( 1.0 - F );
// thin clay (leaves, ribbons, fingers) glows when back-lit: light scattered through it
float clayBack = pow( saturate( dot( geometryViewDir, - directLight.direction ) ), 3.0 ) * saturate( 0.35 - clayNL );
reflectedLight.directDiffuse += directLight.color * diffuseBRDF * uClayTrans * clayBack * 2.5;
`;
