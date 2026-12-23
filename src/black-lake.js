import * as T from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';

import { lake, lakeRadius, lakeBed, shoreline, grounds, terrainHeight } from './layout.js';
export { lake, lakeRadius, lakeBed };
export function createBlackLake(parent) {
  const shape = new T.Shape();
  for (let i = 0; i < 320; i++) {
    const a = (i / 320) * Math.PI * 2,
      r = shoreline(-a) * 1.082;
    const x = Math.cos(a) * lake.rx * r,
      z = Math.sin(a) * lake.rz * r;
    if (i === 0) shape.moveTo(x, z);
    else shape.lineTo(x, z);
  }
  shape.closePath();
  const water = new Reflector(new T.ShapeGeometry(shape), {
    textureWidth: 768,
    textureHeight: 768,
    color: 0x355358,
    clipBias: 0.008,
  });
  water.rotation.x = -Math.PI / 2;
  water.position.set(lake.x, lake.level, lake.z);
  parent.add(water);
  const uniforms = water.material.uniforms;
  uniforms.sunDirection = { value: new T.Vector3(-35, 44, -100).normalize() };
  uniforms.time = { value: 0 };
  uniforms.night = { value: 0 };
  uniforms.sunStrength = { value: 1 };
  // World-space waves keep the highlights attached to the lake as the camera moves.
  water.material.vertexShader = water.material.vertexShader
    .replace('varying vec4 vUv;', 'varying vec4 vUv; varying vec3 waterPosition;')
    .replace('vUv = textureMatrix', 'waterPosition=(modelMatrix*vec4(position,1.)).xyz; vUv = textureMatrix');
  water.material.fragmentShader = water.material.fragmentShader
    .replace(
      'uniform vec3 color;',
      'uniform vec3 color; uniform float time; uniform float night; uniform float sunStrength; uniform vec3 sunDirection; varying vec3 waterPosition;'
    )
    .replace(
      'void main() {',
      `
      float waveHash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float waveNoise(vec2 p){
        vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        return mix(mix(waveHash(i),waveHash(i+vec2(1.,0.)),f.x),mix(waveHash(i+vec2(0.,1.)),waveHash(i+vec2(1.,1.)),f.x),f.y);
      }
      // Evaluate glints at the mirrored position of each real landing light.
      // A spread of small ripples turns its point reflection into a broken column.
      float lampGlint(vec3 lamp,vec3 view,vec2 jitter) {
        vec3 toLamp=lamp-waterPosition;
        float len=length(toLamp);
        vec3 ray=toLamp/max(.001,len);
        vec2 bearing=normalize(view.xz);
        float across=dot(ray.xz,vec2(bearing.y,-bearing.x));
        float height=abs(ray.y-view.y);
        float line=abs(across+jitter.x*.048);
        float lobe=exp(-line*85.)*.87+exp(-line*183.)*.325;
        float angular=exp(-height*4.21);
        return max(0.,-dot(bearing,ray.xz))*lobe*angular*smoothstep(.3,6.,len);
      }
      float waveHeight(vec2 p){
        vec2 drift=vec2(time*.18,-time*.11);
        float swell=waveNoise(p*vec2(.38,1.1)+drift);
        return swell*.093+waveNoise(p*vec2(1.28,3.8)-drift*1.6+swell)*.024+
          waveNoise(p*vec2(3.25,11.7)+drift*1.86)*.0047;
      }
      void main() {`
    )
    .replace(
      'vec4 base = texture2DProj( tDiffuse, vUv );',
      `
      vec2 p=waterPosition.xz;
      float height=waveHeight(p);
      vec2 slope=vec2(waveHeight(p+vec2(.08,0.))-height,waveHeight(p+vec2(0.,.08))-height)/.08;
      vec3 normal=normalize(vec3(-slope.x,1.,-slope.y));
      vec3 viewDirection=normalize(cameraPosition-waterPosition);
      vec3 halfDirection=normalize(viewDirection+sunDirection);
      float alignment=max(dot(normal,halfDirection),0.);
      float reflectionBand=exp(-dot(halfDirection.xz*vec2(8.,4.5),halfDirection.xz*vec2(8.,4.5)));
      float sparkle=pow(alignment,260.)*reflectionBand;
      float sheen=pow(alignment,90.)*reflectionBand*.055;
      vec2 drift=vec2(time*.028,-time*.016);
      vec2 swell=vec2(waveNoise(p*.075+drift)-.5,waveNoise(p*.11-drift+31.)-.5);
      vec4 uv=vUv;uv.xy+=(slope*vec2(.032,.094)+swell*vec2(.008,.022))*uv.w;
      vec2 blur=vec2(.0004,.00132)*(1.+abs(slope.y));
      vec2 sampleUv=uv.xy/uv.w;
      vec4 base=texture2D(tDiffuse,sampleUv)*.54
               +(texture2D(tDiffuse,sampleUv+blur)+texture2D(tDiffuse,sampleUv-blur))*.23;`
    )
    .replace(
      'gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );',
      `
      float luminance=dot(base.rgb,vec3(.2126,.7152,.0722));
      vec3 reflection=mix(vec3(luminance),base.rgb,mix(.82,.94,night));
      float fresnel=pow(1.-max(viewDirection.y,0.),3.);
      vec3 waterColor=mix(color*mix(.5,.16,night),reflection,mix(.43,.58,night)+fresnel*.30);
      float sparkleMask=waveNoise(p*vec2(2.61,12.7)+drift*9.4+slope*2.);
      vec2 ripple=vec2(slope.x*6.+sparkleMask-.5,slope.y);
      float light=lampGlint(vec3(-45.4,-21.9,70.),viewDirection,ripple)
        +lampGlint(vec3(-30.6,-21.9,70.),viewDirection,ripple)
        +lampGlint(vec3(-37.9,-21.6,55.),viewDirection,ripple);
      light+=.68*(lampGlint(vec3(-34.,3.,25.),viewDirection,ripple)
        +lampGlint(vec3(-8.,3.,21.),viewDirection,ripple)
        +lampGlint(vec3(5.,3.,21.),viewDirection,ripple)
        +lampGlint(vec3(18.,3.,21.),viewDirection,ripple)
        +lampGlint(vec3(36.,4.,36.),viewDirection,ripple));
      waterColor+=vec3(1.,.45,.11)*light*mix(1.75,2.14,night)*(.072+1.88*pow(sparkleMask,3.));
      waterColor+=vec3(1.,.83,.58)*(sparkle*2.53+sheen)*sunStrength;
      waterColor+=vec3(.02,.048,.09)*(1.-night)*fresnel;
      gl_FragColor=vec4(waterColor,1.);`
    );
  const stone = new T.MeshStandardMaterial({ color: 0x34444a, roughness: 0.95 });
  for (let i = 0; i < 55; i++) {
    const a = ((i + 0.35 * Math.sin(i * 7.1)) / 55) * Math.PI * 2,
      r = shoreline(a) * (0.985 + 0.029 * Math.sin(i * 3.1)),
      rock = new T.Mesh(new T.IcosahedronGeometry(1, 1), stone);
    rock.position.set(lake.x + Math.cos(a) * lake.rx * r, lake.level + 0.1, lake.z + Math.sin(a) * lake.rz * r);
    rock.scale.set(
      1.1 + Math.abs(Math.sin(i * 4.7)) * 3,
      0.2 + (i % 4) * 0.28,
      1.3 + Math.abs(Math.cos(i * 2.1)) * 2.1
    );
    rock.castShadow = rock.receiveShadow = true;
    if (Math.abs(terrainHeight(rock.position.x, rock.position.z) - lake.level) < 4) parent.add(rock);
  }
  // A submerged masonry bay anchors the common room to the castle foundation.
  const bay = new T.Mesh(new T.BoxGeometry(8, 13, 8), stone);
  bay.position.set(grounds.slytherin[0], grounds.slytherin[1] + 2, grounds.slytherin[2] - 4);
  bay.castShadow = bay.receiveShadow = true;
  parent.add(bay);
  return {
    update(t) {
      uniforms.time.value = t;
    },
    setLight({ x, y, z }, direction) {
      if (direction) uniforms.sunDirection.value.copy(direction).normalize();
      uniforms.night.value = z;
      uniforms.sunStrength.value = 1.38 * x + 0.76 * y + 0.22 * z;
      uniforms.color.value.setRGB(
        x * 0.037 + y * 0.062 + z * 0.012,
        x * 0.097 + y * 0.077 + z * 0.025,
        x * 0.149 + y * 0.105 + z * 0.049
      );
    },
  };
}

export function createLakeDepths(scene) {
  const group = new T.Group();
  scene.add(group);
  let seed = 513;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const animate = [];
  const fog = new T.Color('#0b272b');
  function depthMaterial(color) {
    const material = new T.MeshStandardMaterial({ color, roughness: 0.93 });
    material.onBeforeCompile = (shader) => {
      shader.uniforms.lakeFog = { value: fog };
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 lakePosition;')
        .replace(
          '#include <worldpos_vertex>',
          '#include <worldpos_vertex>\nlakePosition=(modelMatrix*vec4(transformed,1.)).xyz;'
        );
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying vec3 lakePosition;uniform vec3 lakeFog;')
        .replace(
          '#include <fog_fragment>',
          '#include <fog_fragment>\nfloat depthFade=1.-exp(-max(0.,-lakePosition.z-16.)*.047);gl_FragColor.rgb=mix(gl_FragColor.rgb,lakeFog,depthFade);'
        );
    };
    return material;
  }
  const rockMat = depthMaterial(0x294039),
    plantMat = depthMaterial(0x294e3c),
    fishMat = depthMaterial(0x69786b);
  const terrain = new T.PlaneGeometry(110, 105, 70, 70);
  terrain.rotateX(-Math.PI / 2);
  const p = terrain.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      z = p.getZ(i);
    p.setY(i, -2 + Math.sin(x * 0.17) * 0.9 + Math.cos(z * 0.13) * 1.2 + Math.sin(x * 0.5 + z * 0.21) * 0.3);
  }
  terrain.computeVertexNormals();
  const bed = new T.Mesh(terrain, rockMat);
  bed.position.z = -65;
  bed.receiveShadow = true;
  group.add(bed);
  for (let i = 0; i < 55; i++) {
    const r = new T.Mesh(new T.IcosahedronGeometry(1, 2), rockMat);
    r.position.set((rand() - 0.5) * 80, -0.5, -19 - rand() * 72);
    r.scale.set(1 + rand() * 5, 0.6 + rand() * 2.4, 1 + rand() * 4);
    r.rotation.set(rand(), rand() * 6, rand());
    group.add(r);
  }
  for (let i = 0; i < 95; i++) {
    const x = (rand() - 0.5) * 78,
      z = -20 - rand() * 65,
      h = 1.5 + rand() * 6,
      geo = new T.PlaneGeometry(0.16 + rand() * 0.24, h, 1, 12),
      a = geo.attributes.position;
    for (let j = 0; j < a.count; j++) {
      const y = a.getY(j) + h / 2;
      a.setXYZ(j, a.getX(j) + Math.sin(y * 0.6 + i) * y * 0.1, y, a.getZ(j) + Math.sin(y * 0.8 + i) * 0.25);
    }
    geo.computeVertexNormals();
    const m = plantMat;
    m.side = T.DoubleSide;
    const weed = new T.Mesh(geo, m);
    weed.position.set(x, -1, z);
    weed.rotation.y = rand() * 6;
    group.add(weed);
    animate.push((t) => (weed.rotation.z = Math.sin(t * 0.45 + i) * 0.045));
  }
  for (let i = 0; i < 16; i++) {
    const fish = new T.Group(),
      body = new T.Mesh(new T.SphereGeometry(0.25, 14, 8), fishMat);
    body.scale.set(2.3, 0.8, 0.42);
    fish.add(body);
    const tail = new T.Mesh(new T.ConeGeometry(0.27, 0.45, 3), fishMat);
    tail.rotation.z = -Math.PI / 2;
    tail.position.x = -0.66;
    fish.add(tail);
    const fin = new T.Mesh(new T.ConeGeometry(0.13, 0.35, 3), fishMat);
    fin.position.set(-0.08, 0.23, 0);
    fin.rotation.z = 0.6;
    fish.add(fin);
    group.add(fish);
    const phase = rand() * 6.28,
      y = 2 + rand() * 9,
      z = -30 - rand() * 52,
      speed = 0.025 + rand() * 0.025;
    fish.scale.setScalar(0.55 + rand() * 0.75);
    animate.push((t) => {
      const a = t * speed + phase;
      fish.position.set(Math.cos(a) * 23, y + Math.sin(a * 1.7) * 0.35, z + Math.sin(a) * 5);
      fish.rotation.y = Math.atan2(-Math.cos(a) * 7, -Math.sin(a) * 28);
      tail.rotation.y = Math.sin(t * 4 + phase) * 0.3;
    });
  }
  const backdrop = new T.Mesh(
    new T.PlaneGeometry(260, 136),
    new T.ShaderMaterial({
      uniforms: { time: { value: 0 } },
      vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec2 v;
    uniform float time;
    void main(){
      float u=v.x+.135*v.y;
      float h=smoothstep(.29,.95,v.y);
      float t=time*.083;
      float ray=pow(.5+.5*sin(89.*u+1.55*sin(31.*u+t)-t*.5),4.);
      float fine=pow(.5+.5*sin(212.*u+.56*cos(47.*u-t)),2.);
      float drift=.76+.24*cos(55.*u+3.3*v.y+t);
      vec3 lake=mix(vec3(.001,.012,.019),vec3(.035,.27,.275),h);
      float light=(ray*.36+fine*.18+.46)*drift*pow(h,1.46);
      gl_FragColor=vec4(lake+vec3(.11,.61,.61)*light,1.);
    }`,
    })
  );
  backdrop.position.set(0, 22, -112);
  group.add(backdrop);
  const dust = [];
  for (let i = 0; i < 600; i++) dust.push((rand() - 0.5) * 85, rand() * 24, -20 - rand() * 80);
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(dust, 3));
  const motes = new T.Points(
    geo,
    new T.PointsMaterial({ color: 0x8ba89b, size: 0.049, transparent: true, opacity: 0.46, depthWrite: false })
  );
  group.add(motes);
  const beamMat = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    blending: T.AdditiveBlending,
    vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:
      'varying vec2 v;void main(){float a=pow(sin(v.x*3.14159),3.)*pow(v.y,1.4)*.264;gl_FragColor=vec4(.19,.46,.38,a);}',
  });
  for (let i = 0; i < 6; i++) {
    const beam = new T.Mesh(new T.PlaneGeometry(2.5 + i * 0.5, 29), beamMat);
    beam.position.set(-19 + i * 7, 13, -29 - i * 7);
    beam.rotation.z = 0.229 + i * 0.02;
    group.add(beam);
  }
  return (t) => {
    animate.forEach((fn) => fn(t));
    backdrop.material.uniforms.time.value = t;
    motes.position.y = Math.sin(t * 0.06) * 0.15;
  };
}
