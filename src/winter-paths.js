import * as T from 'three';
import { pathColor, rockGrain, cutStoneNormal } from './winter-surfaces.js';

// Curved pavements sit just above the terrain and sink back into it on their
// edges. UV distances are in metres, with the centreline at U = 0.
export const courtAxis = (z) => 30.62 + 0.073 * (z + 9);
export function pave(group, mesh, center, from, to, level, radius, across = false) {
  const rows = Math.ceil((to - from) * 2.2),
    positions = [],
    uv = [],
    indices = [];
  const columns = [-1.21, -1.12, -1.02, -0.95, -0.84, -0.61, -0.32, 0, 0.32, 0.61, 0.84, 0.95, 1.02, 1.12, 1.21];
  const segment = columns.length;
  for (let i = 0; i <= rows; i++) {
    const d = from + (i * (to - from)) / rows;
    for (let j = 0; j < segment; j++) {
      const v = columns[j],
        x = Math.abs(v),
        k = i * 1.076 + j * 0.793;
      const variation = Math.sin(k) * 0.107 + 0.094 * Math.sin(d * 1.81 + v) + 0.14 * Math.sin(d * 1.18 + v * 1.1);
      const offset = v * radius + variation * Math.pow(x, 3);
      const snow = T.MathUtils.smoothstep(x, 0.77, 1.02) * (0.134 + 0.071 * Math.cos(k * 0.47));
      const height = level + 0.008 * Math.sin(k) + snow - T.MathUtils.smoothstep(x, 1, 1.21) * 0.41;
      const p = center(d) + offset;
      positions.push(across ? d : p, height, across ? p : d);
      uv.push(offset, d);
      if (i && j) {
        const q = i * segment + j;
        if (!across) indices.push(q - 1, q - segment, q - segment - 1, q, q - segment, q - 1);
        else indices.push(q - 1, q - segment - 1, q - segment, q, q - 1, q - segment);
      }
    }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  const mat = new T.MeshStandardMaterial({ map: pathColor, bumpMap: pathColor, bumpScale: 0.015, roughness: 0.77 });
  mat.userData.pavingRadius = radius;
  return mesh(group, geo, mat);
}

export function dressPaving(material) {
  const width = material.userData.pavingRadius;
  material.customProgramCacheKey = () => 'sett-and-rime';
  material.onBeforeCompile = (shader) => {
    shader.uniforms.aggregate = { value: rockGrain };
    shader.uniforms.gritMap = { value: cutStoneNormal };
    shader.uniforms.width = { value: width };
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        /* glsl */ `
        #include <common>
        uniform sampler2D aggregate,gritMap;
        uniform float width;
        float stoneFactor(vec2 p) {
          vec3 q=fract(p.xyx*vec3(.103,.113,.139));
          q+=dot(q,q.yzx+19.21);
          return fract((q.x+q.y)*q.z);
        }`
      )
      .replace(
        '#include <map_fragment>',
        /* glsl */ `
        vec2 plan=vMapUv;
        float wide=abs(plan.x)/width;
        float stone=texture2D(aggregate,plan*.246).r;
        float coarse=texture2D(aggregate,plan*.089+stone*.113).g;
        float dust=texture2D(aggregate,plan*1.62).r;
        vec3 grit=texture2D(gritMap,plan*.37).rgb;
        vec2 p=plan+vec2(.077,.062)*(stone-.57)+vec2(.034,.018)*(dust-.57);
        float cell=mix(.438,.716,step(3.1,width)*.35);
        p.y/=(cell*.69);
        p.x=p.x/cell+stoneFactor(vec2(floor(p.y),2.))*.97;
        vec2 inset=(abs(fract(p)-.5)-.375)*vec2(1.,.69);
        float join=1.-smoothstep(.034,.072,length(max(inset,0.)));
        float fade=1.-smoothstep(.17,.63,max(fwidth(plan).x,fwidth(plan).y));
        join=mix(.84,join,fade);
        float tint=mix(.48,1.03,stoneFactor(floor(p)));
        float frostNoise=(stone-.57)*1.08+(coarse-.57)*.92+(dust-.57)*.51;
        float ruts=abs(abs(plan.x+.148*cos(plan.y*.54))-.71);
        float pressedSnow=smoothstep(.04,.43,ruts);
        float frost=smoothstep(.39,.723,wide*.59+frostNoise+.31*pressedSnow+.06*(1.-join));
        vec3 hearth=texture2D(map,plan*.231).rgb;
        vec3 cold=vec3(.713,.798,.89)*(.65+.41*dust);
        vec3 setts=(hearth*.39+vec3(.094,.115,.147))*tint*(.42+.65*join)*(.46+.82*stone);
        diffuseColor.rgb=mix(setts,cold,frost);
        float pavingHeight=.195*join+.49*frost+.106*grit.x;`
      )
      .replace(
        '#include <normal_fragment_maps>',
        /* glsl */ `
        normal=perturbNormalArb(-vViewPosition,normal,vec2(dFdx(pavingHeight),dFdy(pavingHeight)),faceDirection);`
      )
      .replace(
        '#include <roughnessmap_fragment>',
        /* glsl */ `
        #include <roughnessmap_fragment>
        roughnessFactor=mix(.48,.94,frost);`
      );
  };
}
