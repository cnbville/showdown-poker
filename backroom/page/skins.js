// What Vera is made of: skin that lets light in, wet eyes, hair with a sheen along the strands, velvet, satin and gold.
import * as T from './lib/three.module.js';
import { patch, swap } from './stage.js';
const AUXV = s => { s.vertexShader = swap(swap(s.vertexShader, '#include <common>', '#include <common>\nattribute vec4 aux; varying vec4 vAux;'), '#include <begin_vertex>', '#include <begin_vertex>\nvAux = aux;'); s.fragmentShader = swap(s.fragmentShader, '#include <common>', '#include <common>\nvarying vec4 vAux;'); };
const chunk = n => T.ShaderChunk[n];
// a different answer to a lamp than the usual one
const direct = (s, fn, name) => { s.fragmentShader = swap(s.fragmentShader, '#include <lights_physical_pars_fragment>', chunk('lights_physical_pars_fragment') + fn + `\n#undef RE_Direct\n#define RE_Direct ${name}\n`); };
const ambient = (s, code) => { s.fragmentShader = swap(s.fragmentShader, '#include <aomap_fragment>', code); };
// the shadow of a face on itself must not cut off the soft edge of the light
const GET = 'getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] )';
const softShadow = s => { s.fragmentShader = swap(s.fragmentShader, '#include <lights_fragment_begin>', swap(chunk('lights_fragment_begin'), GET, 'mix( 1.0, ' + GET + ', smoothstep( -0.18, 0.16, dot( geometryNormal, directLight.direction ) ) )')); };
const SKIN = `
vec3 tame( vec3 c ) { return c / ( 1. + max( 0., max( c.r, c.g ) - 3.4 ) * .30 ); }      // right under the lamp the light would burn her face out
void RE_Direct_Skin( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
  float d = dot( geometryNormal, directLight.direction ); vec3 w = vec3( .38, .17, .10 ); vec3 nl = pow( saturate( ( vec3( d ) + w ) / ( 1. + w ) ), 1. + w );
  float open = mix( .45, 1., clamp( vAux.r, 0., 1. ) ); vec3 lamp = tame( directLight.color );
  reflectedLight.directDiffuse += lamp * nl * open * BRDF_Lambert( material.diffuseContribution );
  PhysicalMaterial soft = material; soft.roughness = min( 1., material.roughness * 1.45 );
  vec3 s = saturate( d ) * lamp * open; reflectedLight.directSpecular += s * ( .62 * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material ) + .5 * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, soft ) );
}`;
const SKINAO = `{ float ao = clamp(vAux.r, .001, 1.); vec3 c = pow( vec3( ao ), vec3( .70, .98, 1.10 ) ); reflectedLight.indirectDiffuse *= c; reflectedLight.indirectSpecular *= ao * ao;
  float f = pow( 1. - saturate( dot( normal, geometryViewDir ) ), 3.2 ); reflectedLight.indirectDiffuse += reflectedLight.indirectDiffuse * f * 1.6; }`;
export function skin(map, rough, env, u) {
  const m = new T.MeshPhysicalMaterial({ map, color: new T.Color(1.10, 1.06, 1.18), roughnessMap: rough, roughness: 1, specularIntensity: .72, envMap: env, envMapIntensity: 1.15 });
  return patch(m, s => { AUXV(s); direct(s, SKIN, 'RE_Direct_Skin'); softShadow(s); ambient(s, SKINAO); s.uniforms.blush = u.blush;
    s.fragmentShader = swap(swap(s.fragmentShader, '#include <common>', '#include <common>\nuniform float blush;'), '#include <map_fragment>', '#include <map_fragment>\ndiffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.06, .80, .78), blush * .6);\ndiffuseColor.rgb = mix(diffuseColor.rgb, vec3(.022, .003, .006), vAux.b);');
    s.fragmentShader = swap(s.fragmentShader, '#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 1., vAux.b);'); }, 'skin');
}
export function hands(env) {
  const m = new T.MeshPhysicalMaterial({ color: '#bd846c', roughness: .56, specularIntensity: .7, envMap: env, envMapIntensity: 1.1 });
  return patch(m, s => { AUXV(s); direct(s, SKIN, 'RE_Direct_Skin'); softShadow(s); ambient(s, SKINAO);
    s.fragmentShader = swap(swap(s.fragmentShader, '#include <map_fragment>', 'float nail = smoothstep(.46, .54, vAux.g); diffuseColor.rgb *= mix(vec3(1.), vec3(1.0, .80, .74), vAux.b * .55); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.26, .006, .018), nail);'), '#include <roughnessmap_fragment>', 'float roughnessFactor = mix(roughness, .16, nail);'); }, 'hands');
}
export function hair(env, u) {
  const m = new T.MeshPhysicalMaterial({ color: '#ffffff', roughness: .5, specularIntensity: .5, envMap: env, envMapIntensity: 1, side: T.DoubleSide });
  const LIGHT = `
vec3 tame( vec3 c ) { return c / ( 1. + max( 0., max( c.r, c.g ) - 2.4 ) * .55 ); }
void RE_Direct_Hair( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
  vec3 L = directLight.direction, V = geometryViewDir, A = normalize( vAlong ); float d = dot( geometryNormal, L ); float w = saturate( ( d + .35 ) / 1.35 ); vec3 H = normalize( L + V ); float sh = ( hairN - .5 );
  vec3 a1 = normalize( A + geometryNormal * ( .05 + .22 * sh ) ), a2 = normalize( A + geometryNormal * ( -.16 + .26 * sh ) ); float t1 = dot( a1, H ), t2 = dot( a2, H );
  float s1 = pow( max( 0., 1. - t1 * t1 ), 70. ), s2 = pow( max( 0., 1. - t2 * t2 ), 13. ); float open = clamp(vAux.r, 0., 1.); open *= open * open; vec3 c = tame( directLight.color ) * w * open;
  reflectedLight.directSpecular += c * ( mix( vec3( .19, .185, .20 ), vec3( .32 ), silver ) * s1 * ( .45 + 1.1 * hairN ) + mix( vec3( .070, .050, .052 ), vec3( .20 ), silver ) * s2 );
  reflectedLight.directDiffuse += c * RECIPROCAL_PI * material.diffuseContribution * ( .55 + .9 * hairN );
}`;
  return patch(m, s => { AUXV(s); s.uniforms.sway = u.sway;
    s.vertexShader = swap(swap(s.vertexShader, '#include <common>', '#include <common>\nattribute vec4 along; varying vec3 vAlong; varying vec2 vH; uniform vec3 sway;'), '#include <begin_vertex>', '#include <begin_vertex>\nfloat hang = aux.a * aux.a; transformed += sway * hang * (.75 + .5 * aux.b); transformed.y += dot(sway, sway) * hang * 1.5; vH = vec2(uv.x + aux.b * 37., uv.y);');
    s.vertexShader = swap(s.vertexShader, '#include <defaultnormal_vertex>', '#include <defaultnormal_vertex>\nvAlong = normalMatrix * along.xyz;\n#ifdef USE_SKINNING\nvAlong = normalMatrix * (skinMatrix * vec4(along.xyz, 0.)).xyz;\n#endif');
    s.vertexShader = s.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>');
    s.fragmentShader = swap(s.fragmentShader, '#include <common>', `#include <common>\nvarying vec3 vAlong; varying vec2 vH; float hairN, silver;
      float hh(float n){ return fract(sin(n * 127.1) * 43758.5453); } float hn(float x){ float i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(hh(i), hh(i + 1.), f); }`);
    s.fragmentShader = swap(s.fragmentShader, '#include <map_fragment>', 'hairN = .5 * hn(vH.x * 9.) + .32 * hn(vH.x * 23.) + .18 * hn(vH.x * 51. + vH.y * 2.); silver = vAux.g; diffuseColor.rgb = mix(vec3(.0068, .0054, .0066), vec3(.36, .37, .40), silver) * (.6 + .8 * hairN);');
    direct(s, LIGHT, 'RE_Direct_Hair'); ambient(s, '{ float ao = clamp(vAux.r, 0., 1.); reflectedLight.indirectDiffuse *= ao * 1.2; reflectedLight.indirectSpecular *= ao * ao * (.35 + 1.1 * hairN) * mix(.8, 1.6, silver); }'); }, 'hair');
}
export function cloth(kind, env) {
  const p = { velvet: { color: '#26070f', roughness: .95, sheen: 1, sheenColor: new T.Color('#a04058').multiplyScalar(.42), sheenRoughness: .42, specularIntensity: .18 }, satin: { color: '#1c050b', roughness: .46, sheen: .35, sheenColor: new T.Color('#8a2438'), sheenRoughness: .35, specularIntensity: .55 }, black: { color: '#08070a', roughness: .42, sheen: .5, sheenColor: new T.Color('#54505e'), sheenRoughness: .4, specularIntensity: .6 } }[kind];
  const m = new T.MeshPhysicalMaterial({ ...p, envMap: env, envMapIntensity: 1, side: T.DoubleSide });
  return patch(m, s => { AUXV(s); s.uniforms.velvet = { value: kind === 'velvet' ? 1 : 0 }; s.vertexShader = swap(swap(s.vertexShader, '#include <common>', '#include <common>\nvarying vec3 vRest;'), '#include <begin_vertex>', '#include <begin_vertex>\nvRest = position;');
    s.fragmentShader = swap(swap(s.fragmentShader, '#include <common>', `#include <common>\nvarying vec3 vRest; uniform float velvet; float h3(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y), mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }`), '#include <map_fragment>', 'if (velvet > .5) diffuseColor.rgb *= .72 + .56 * (n3(vRest * 46.) * .6 + n3(vRest * 130.) * .4); else diffuseColor.rgb *= .92 + .16 * n3(vRest * vec3(900., 260., 900.));');
    ambient(s, '{ float ao = clamp(vAux.r, 0., 1.); reflectedLight.indirectDiffuse *= ao; reflectedLight.indirectSpecular *= ao * ao; reflectedLight.directDiffuse *= mix(.55, 1., ao); reflectedLight.directSpecular *= mix(.35, 1., ao); }'); }, 'cloth');
}
export function gold(env) { return new T.MeshPhysicalMaterial({ color: '#e2a248', metalness: 1, roughness: .2, envMap: env, envMapIntensity: 1.6 }); }
export function lash() { return new T.MeshStandardMaterial({ color: '#070405', roughness: .55, side: T.DoubleSide }); }
export function mouth(env, u) {
  const m = new T.MeshPhysicalMaterial({ color: '#ffffff', roughness: .28, specularIntensity: .6, envMap: env, envMapIntensity: .8, side: T.DoubleSide });
  return patch(m, s => { AUXV(s); s.uniforms.mouthOpen = u.open; s.fragmentShader = swap(swap(s.fragmentShader, '#include <common>', '#include <common>\nuniform float mouthOpen;'), '#include <map_fragment>', 'diffuseColor.rgb = mix(vec3(.82, .76, .68), vec3(.20, .035, .035), vAux.g);'); ambient(s, '{ float k = mix(.42 + .5 * mouthOpen, .10 + .5 * mouthOpen, vAux.g); reflectedLight.indirectDiffuse *= k; reflectedLight.indirectSpecular *= k; reflectedLight.directDiffuse *= k; reflectedLight.directSpecular *= k; }'); }, 'mouth');
}
// the eye: a white ball, a coloured ring below a clear dome, and the shade of the lids
export function eye(env, side, u) {
  const m = new T.MeshPhysicalMaterial({ color: '#ffffff', roughness: .55, specularIntensity: .2, clearcoat: 1, clearcoatRoughness: .035, envMap: env, envMapIntensity: 1.25 });
  return patch(m, s => { Object.assign(s.uniforms, { lids: u.lids[side], pupil: u.pupil, back: u.back[side] });
    s.vertexShader = swap(swap(s.vertexShader, '#include <common>', '#include <common>\nvarying vec3 vE, vEV; uniform mat3 back; varying vec3 vH;'), '#include <project_vertex>', '#include <project_vertex>\nvE = position; vH = back * position; vEV = (inverse(modelViewMatrix) * vec4(0., 0., 0., 1.)).xyz - position;');
    s.fragmentShader = swap(s.fragmentShader, '#include <common>', `#include <common>\nvarying vec3 vE, vEV, vH; uniform vec4 lids; uniform float pupil, key; const float IR = .435;
      float eh(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); } float en(vec2 x){ vec2 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(eh(i), eh(i + vec2(1,0)), f.x), mix(eh(i + vec2(0,1)), eh(i + vec2(1,1)), f.x), f.y); } float iris;`);
    s.fragmentShader = swap(s.fragmentShader, '#include <map_fragment>', `vec3 e = normalize(vE), ev = normalize(vEV); float ang = acos(clamp(e.z, -1., 1.)); vec2 p = e.xy / sin(IR); float r0 = length(p); p -= ev.xy / max(ev.z, .3) * .24 * smoothstep(1., .25, r0); float r = length(p), a = atan(p.y, p.x);
      iris = smoothstep(1.03, .955, r0); float pu = pupil; float hole = smoothstep(pu + .035, pu - .035, r);
      float fib = .55 * en(vec2(a * 9., r * 3.)) + .30 * en(vec2(a * 23. + r * 2., r * 6.)) + .15 * en(vec2(a * 61., r * 9.)); float ring = smoothstep(pu, pu + .10, r) * smoothstep(pu + .42, pu + .08, r);
      vec3 c = mix(vec3(.045, .105, .040), vec3(.17, .27, .085), fib); c = mix(c, vec3(.46, .25, .05), ring * (.45 + .55 * fib)); c *= .62 + .75 * smoothstep(.98, .3, r) + .55 * fib * fib; c *= 1. - .86 * smoothstep(.76, 1.0, r); c = mix(c, vec3(.004), hole);
      vec3 white = vec3(.74, .70, .66) * (1. - .10 * smoothstep(.5, 1.1, ang)); white = mix(white, vec3(.52, .22, .17), smoothstep(.62, 1.05, ang) * .45); diffuseColor.rgb = mix(white, c, iris);
      vec3 hd = normalize(vH); float el = atan(hd.y, hd.z), sh = smoothstep(lids.x + .02, lids.x - .30, el) * smoothstep(lids.y - .04, lids.y + .14, el); diffuseColor.rgb *= .16 + .84 * sh;`);
    s.fragmentShader = swap(s.fragmentShader, '#include <clearcoat_normal_fragment_maps>', '#include <clearcoat_normal_fragment_maps>\n{ vec3 q = normalize(vE); float b = smoothstep(1.12, .7, length(q.xy) / sin(IR)); vec3 bulge = normalize(vec3(q.xy * (1. + .38 * b), q.z)); clearcoatNormal = normalize(vNM * bulge); normal = normalize(mix(normal, vNM * normalize(vec3(-q.xy * 1.2, 1.)), iris * .75)); }');
    s.fragmentShader = swap(s.fragmentShader, '#include <aomap_fragment>', `{ vec3 q = normalize(vE), n = normalize(vNM * normalize(vec3(q.xy * 1.25, q.z))), rr = reflect(-geometryViewDir, n); float a = smoothstep(.980, .990, dot(rr, normalize(vec3(.40, .33, .86)))) + .05 * smoothstep(.97, .995, dot(rr, normalize(vec3(-.45, -.25, .86)))); reflectedLight.directSpecular += vec3(1., .86, .70) * a * 1.9 * key; }`); s.uniforms.key = u.key;
    s.fragmentShader = swap(s.fragmentShader, 'varying vec3 vE, vEV, vH;', 'varying vec3 vE, vEV, vH; varying mat3 vNM;'); s.vertexShader = swap(swap(s.vertexShader, 'varying vec3 vE, vEV;', 'varying vec3 vE, vEV; varying mat3 vNM;'), 'vE = position;', 'vE = position; vNM = normalMatrix;'); }, 'eye');
}
