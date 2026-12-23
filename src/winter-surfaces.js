import rockFaceURL from './assets/winter/rock-face.webp';
import rockNormalURL from './assets/winter/rock-face-normal.webp';
import boulderURL from './assets/winter/boulder.webp';
import boulderNormalURL from './assets/winter/boulder-normal.webp';
import stoneNormalURL from './assets/winter/stone-normal.webp';
import * as T from 'three';
import ashlar from './assets/winter/castle-ashlar.webp';
import joints from './assets/winter/castle-ashlar-height.webp';
import slate from './assets/winter/weathered-slate.webp';
import granite from './assets/winter/highland-rock.webp';
import timber from './assets/winter/dock-timber.webp';
import packedPath from './assets/winter/worn-path.webp';

const loader = new T.TextureLoader();

function tile(url, color = true) {
  const texture = loader.load(url);
  texture.wrapS = texture.wrapT = T.RepeatWrapping;
  texture.colorSpace = color ? T.SRGBColorSpace : T.NoColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export const wallColor = tile(ashlar);
export const wallHeight = tile(joints, false);
export const roofColor = tile(slate);
export const woodColor = tile(timber);
export const pathColor = tile(packedPath);
export const rockGrain = tile(granite, false);

const rockFace = tile(rockFaceURL, false);
const rockRelief = tile(rockNormalURL, false);
const boulder = tile(boulderURL, false);
const boulderRelief = tile(boulderNormalURL, false);
export const cutStoneNormal = tile(stoneNormalURL, false);

export function createWinterGround() {
  const ground = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.94 });
  ground.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, {
      granite: { value: rockFace },
      faultMap: { value: rockRelief },
      frostMap: { value: boulder },
      frostBump: { value: boulderRelief },
    });
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 ridgePoint; varying vec3 ridgeNormal;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nridgePoint = position; ridgeNormal = normal;');
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        /* glsl */ `
        #include <common>
        varying vec3 ridgePoint,ridgeNormal;
        uniform sampler2D granite,faultMap,frostMap,frostBump;
        vec3 ore(sampler2D tex,vec3 p,vec3 w) {
          return texture2D(tex,p.zy).rgb*w.x+texture2D(tex,p.xz).rgb*w.y+texture2D(tex,p.xy).rgb*w.z;
        }
        vec3 striations(vec3 p,vec3 w) {
          vec2 nx=texture2D(faultMap,p.zy).rg*2.-1.;
          vec2 ny=texture2D(faultMap,p.xz).rg*2.-1.;
          vec2 nz=texture2D(faultMap,p.xy).rg*2.-1.;
          return vec3(0.,nx.y,nx.x)*w.x+vec3(ny.x,0.,ny.y)*w.y+vec3(nz,0.)*w.z;
        }
      `
      )
      .replace(
        '#include <color_fragment>',
        /* glsl */ `
        #include <color_fragment>
        vec3 normalRock=normalize(ridgeNormal);
        vec3 faceNormal=normalize(cross(dFdx(ridgePoint),dFdy(ridgePoint)));
        float distanceToKeep=length(ridgePoint.xz);
        float distant=smoothstep(145.,380.,distanceToKeep);
        vec3 n=normalize(mix(normalRock,faceNormal,.19+.22*distant));
        vec3 w=pow(abs(n),vec3(4.));
        w/=max(.001,w.x+w.y+w.z);
        vec3 p=ridgePoint*mix(.124,.025,distant);
        p.x+=p.y*.28;
        p.y+=.19*sin(p.x*1.51+p.z*.93)+.19*p.z;
        vec3 mineral=ore(granite,p,w);
        vec3 relief=striations(p,w);
        float grain=dot(mineral,vec3(.27,.53,.20));
        vec2 plan=ridgePoint.xz;
        vec2 wind=vec2(dot(plan,vec2(.83,.56)),dot(plan,vec2(-.56,.83)));
        vec3 stratification=ore(frostMap,p*vec3(1.13,.41,1.72)+.5,w);
        float fine=ore(granite,p*4.7,w).g;
        float fissure=clamp(1.+(grain-.60)*3.6+(stratification.g-.6)*1.92+(fine-.59)*1.15,.28,2.);
        float cleft=smoothstep(.35,.58,grain)*smoothstep(.42,.66,stratification.g);
        float vein=texture2D(frostMap,wind*.0029).g-.54;
        float cover=texture2D(frostMap,wind*vec2(.031,.012)+.36*vein).g;
        float dust=(cover-.57)*.68+(grain-.57)*1.38+(fine-.59)*.41+vein*.36;
        float frozen=n.y+relief.y*.47+dot(n,vec3(-.17,0.,.065))+dust;
        float windDrift=(stratification.g-.61)*1.24+(fine-.6)*.81;
        float ledge=smoothstep(.449-.20*distant,.66-.19*distant,frozen+windDrift*.49*(1.-distant));
        float exposed=smoothstep(.51-.2*distant,.88-.12*distant,frozen)*smoothstep(.04,.85,n.y);
        float topSnow=clamp(ledge*.73+exposed*.42,0.,1.);
        // Broken inland blue strata under a high, wind-scoured snow line.
        float alpine=smoothstep(386.,508.,distanceToKeep);
        float ridgeIce=smoothstep(.24,.68,n.y+.56*dust-.23*abs(n.x)+relief.y*.38);
        // Wind combs the upper slopes across the grain of the exposed rock.
        // Thin streaks remain in gullies, even on near-vertical north faces.
        float runnel=texture2D(frostMap,(ridgePoint.xz+ridgePoint.y*vec2(.47,.81))*vec2(.053,.011)).g;
        float powdered=n.y+1.72*dust-.23*abs(n.x)+relief.y*.71+(runnel-.58)*2.78;
        float ice=smoothstep(.65,.835,powdered+.13*smoothstep(98.,189.,ridgePoint.y));
        ridgeIce=mix(ridgeIce,ice,alpine);
        topSnow=mix(topSnow,ridgeIce,distant*.88);
        topSnow*=smoothstep(-25.35,-23.72,ridgePoint.y);
        float wet=smoothstep(-25.,-17.5,ridgePoint.y);
        vec3 rock=mix(vec3(.066,.070,.083),vec3(.144,.143,.152),cleft)*fissure;
        rock*=mix(vec3(.54,.66,.74),vec3(1.),wet);
        float bed=texture2D(frostMap,vec2(plan.x*.092+plan.y*.078,ridgePoint.y*.45+plan.x*.124)).g;
        float strata=clamp((bed-.61)*1.5+(grain-.615)*1.3+.884,.53,1.44);
        rock*=.68+.28*diffuseColor.g;
        rock*=mix(strata,1.,distant);
        rock=mix(rock,rock*vec3(.85,1.05,1.38),distant);
        vec3 snow=diffuseColor.rgb*(.79+.24*grain+.085*fine);
        rock*=mix(vec3(1.),vec3(.49,.57,.72),alpine);
        snow*=1.-alpine*.16;
        snow*=mix(vec3(.69,.80,.92),vec3(.99,1.,1.),smoothstep(.24,.93,n.y));
        diffuseColor.rgb=mix(rock,snow,topSnow);
        vec2 snowDetail=texture2D(frostBump,p.xz*3.1).rg*2.-1.;
        vec3 textureNormal=relief*mix(1.32,.19,topSnow)+vec3(snowDetail.x,0.,snowDetail.y)*.14*topSnow;
        vec3 finalRockNormal=normalize(n+textureNormal-dot(n,textureNormal)*n);
      `
      )
      .replace(
        '#include <normal_fragment_maps>',
        /* glsl */ `
        #include <normal_fragment_maps>
        normal=normalize(mat3(viewMatrix)*finalRockNormal);
      `
      );
  };
  return ground;
}

// Connect waypoints with a continuous surface. The wider shoulders catch
// blown snow while the two lane centres show the darker ground beneath.
export function makeTrail(route, heightAt, width) {
  const centers = [];
  for (let i = 1; i < route.length; i++) {
    const [x, z] = route[i - 1],
      [bx, bz] = route[i];
    const count = Math.ceil(Math.hypot(bx - x, bz - z) / 1.1);
    for (let j = 0; j < count; j++) centers.push([x + ((bx - x) * j) / count, z + ((bz - z) * j) / count]);
  }
  centers.push(route.at(-1));
  const positions = [],
    colors = [],
    uv = [],
    indices = [];
  const columns = [-1, -0.78, -0.4, 0, 0.4, 0.78, 1];
  const tint = [0.89, 0.64, 0.38, 0.48, 0.39, 0.63, 0.87];
  for (let i = 0; i < centers.length; i++) {
    const [x, z] = centers[i];
    const previous = centers[Math.max(0, i - 1)],
      next = centers[Math.min(i + 1, centers.length - 1)];
    const angle = Math.atan2(next[1] - previous[1], next[0] - previous[0]);
    for (let j = 0; j < columns.length; j++) {
      const offset = columns[j] * width * (1 + 0.07 * Math.sin(i * 0.71 + columns[j] * 2));
      const px = x - Math.sin(angle) * offset,
        pz = z + Math.cos(angle) * offset;
      positions.push(px, heightAt(px, pz) + 0.15, pz);
      uv.push(px / 3.8, pz / 3.8);
      const shade = tint[j] * (1 + 0.08 * Math.sin(i * 0.29 + j * 0.72));
      colors.push(shade * 0.98, shade, shade * 1.02);
      if (i && j) {
        const d = positions.length / 3 - 1,
          c = d - 1,
          b = d - columns.length,
          a = b - 1;
        indices.push(a, c, b, b, c, d);
      }
    }
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  geometry.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

// Each bough has a shoulder close to the trunk and a drooping, torn tip.
// Small independent drifts rest on individual boughs. Snow never makes a
// continuous ring around the tree, even in the low-detail silhouette.
export function createWinterFir(detailed, distant = false) {
  const leaves = [],
    colors = [],
    snow = [];
  const green = new T.Color(),
    levels = distant ? 6 : detailed ? 13 : 9;
  const triangle = (points, a, b, c) => points.push(...a, ...b, ...c);
  const bark = new T.Color(0x503e33);
  for (let face = 0; face < 5; face++) {
    const a = (face * 2 * Math.PI) / 5,
      b = ((face + 1) * 2 * Math.PI) / 5;
    const base = [Math.cos(a) * 0.16, -0.12, Math.sin(a) * 0.16];
    const next = [Math.cos(b) * 0.16, -0.12, Math.sin(b) * 0.16];
    triangle(leaves, base, [0, 4.5, 0], next);
    for (let vertex = 0; vertex < 3; vertex++) colors.push(bark.r, bark.g, bark.b);
  }
  for (let level = 0; level < levels; level++) {
    const f = level / levels,
      count = (detailed ? 8 : 6) - Math.floor(f * 3);
    const y = 0.85 + f * 4.75;
    for (let j = 0; j < count; j++) {
      const phase = level * 2.399 + (j * 2 * Math.PI) / count + 0.13 * Math.sin(j * 9 + level);
      const wave = Math.sin(level * 14.73 + j * 8.22);
      const radius = 1.62 * Math.pow(1 - f, 0.76) * (0.9 + 0.16 * wave);
      const breadth = radius * (detailed ? 0.54 : 0.61);
      const drop = (0.43 + 0.17 * Math.cos(phase * 3 + f)) * (1 - 0.6 * f);
      const point = (out, across, up) => [
        Math.cos(phase) * out - Math.sin(phase) * across,
        y + up,
        Math.sin(phase) * out + Math.cos(phase) * across,
      ];
      const root = point(0, 0, 0.24),
        shoulder = point(radius * 0.5, breadth * 0.05, 0.08);
      const left = point(radius * 0.56, -breadth, -drop * 0.68),
        right = point(radius * 0.61, breadth, -drop * 0.74);
      const tip = point(radius, 0.07 * breadth, -drop),
        low = point(radius * 0.6, 0, -drop - 0.14);
      const faces = distant
        ? [
            [root, tip, left],
            [root, right, tip],
          ]
        : [
            [root, shoulder, left],
            [root, right, shoulder],
            [shoulder, tip, left],
            [shoulder, right, tip],
          ];
      if (detailed) faces.push([left, tip, low], [low, tip, right]);
      for (let k = 0; k < faces.length; k++) {
        triangle(leaves, ...faces[k]);
        green.setHex(k > 3 ? 0x233c35 : k % 2 ? 0x354d43 : 0x456153);
        green.multiplyScalar(0.87 + 0.13 * wave);
        for (let r = 0; r < 3; r++) colors.push(green.r, green.g, green.b);
      }
      if (Math.cos(phase - 0.45) * 0.52 + wave * 0.55 < -0.06) continue;
      const a = point(radius * 0.18, 0, 0.24),
        b = point(radius * 0.53, -breadth * 0.54, 0.03 - drop * 0.29);
      const c = point(radius * 0.71, breadth * 0.08, 0.04 - drop * 0.42),
        d = point(radius * 0.44, breadth * 0.49, 0.075 - drop * 0.23);
      triangle(snow, a, b, c);
      triangle(snow, a, c, d);
    }
  }
  const geometry = (pos, shade) => {
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    if (shade) geo.setAttribute('color', new T.Float32BufferAttribute(shade, 3));
    geo.computeVertexNormals();
    return geo;
  };
  return [geometry(leaves, colors), geometry(snow)];
}
