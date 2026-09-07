import * as T from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';

import { lake, lakeRadius, lakeBed, grounds, terrainHeight } from './layout.js';
export { lake, lakeRadius, lakeBed };
export function createBlackLake(parent){
  const shape=new T.Shape();for(let i=0;i<=128;i++){const a=i/128*Math.PI*2,r=1+.035*Math.sin(a*5)+.018*Math.sin(a*11),x=Math.cos(a)*lake.rx*r,z=Math.sin(a)*lake.rz*r;i?shape.lineTo(x,z):shape.moveTo(x,z);}shape.closePath();
  const water=new Reflector(new T.ShapeGeometry(shape),{textureWidth:768,textureHeight:768,color:0x355358,clipBias:.008});water.rotation.x=-Math.PI/2;water.position.set(lake.x,lake.level,lake.z);parent.add(water);
  const uniforms=water.material.uniforms;
  uniforms.time={value:0};uniforms.night={value:0};uniforms.sunStrength={value:1};
  // World-space waves keep the highlights attached to the lake as the camera moves.
  water.material.vertexShader=water.material.vertexShader.replace('varying vec4 vUv;','varying vec4 vUv; varying vec3 waterPosition;').replace('vUv = textureMatrix', 'waterPosition=(modelMatrix*vec4(position,1.)).xyz; vUv = textureMatrix');
  water.material.fragmentShader=water.material.fragmentShader
    .replace('uniform vec3 color;', 'uniform vec3 color; uniform float time; uniform float night; uniform float sunStrength; varying vec3 waterPosition;')
    .replace('void main() {', `
      float waveHash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float waveNoise(vec2 p){
        vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        return mix(mix(waveHash(i),waveHash(i+vec2(1.,0.)),f.x),mix(waveHash(i+vec2(0.,1.)),waveHash(i+vec2(1.,1.)),f.x),f.y);
      }
      float waveHeight(vec2 p){
        vec2 drift=vec2(time*.18,-time*.11);
        float swell=waveNoise(p*vec2(.38,1.1)+drift);
        return swell*.10+waveNoise(p*vec2(1.2,3.7)-drift*1.6+swell)*.025;
      }
      void main() {`)
    .replace('vec4 base = texture2DProj( tDiffuse, vUv );', `
      vec2 p=waterPosition.xz;
      float height=waveHeight(p);
      vec2 slope=vec2(waveHeight(p+vec2(.08,0.))-height,waveHeight(p+vec2(0.,.08))-height)/.08;
      vec3 normal=normalize(vec3(-slope.x,1.,-slope.y));
      vec3 viewDirection=normalize(cameraPosition-waterPosition);
      vec3 halfDirection=normalize(viewDirection+normalize(vec3(-35.,44.,-100.)));
      float alignment=max(dot(normal,halfDirection),0.);
      float reflectionBand=exp(-pow(halfDirection.x/.09,2.)-pow(halfDirection.z/.22,2.));
      float sparkle=pow(alignment,260.)*reflectionBand;
      float sheen=pow(alignment,90.)*reflectionBand*.055;
      vec4 uv=vUv;uv.xy+=slope*.006*uv.w;
      vec4 base=texture2DProj(tDiffuse,uv);`)
    .replace('gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );', `
      float luminance=dot(base.rgb,vec3(.2126,.7152,.0722));
      vec3 reflection=mix(vec3(luminance),base.rgb,mix(.4,.82,night));
      float fresnel=pow(1.-max(viewDirection.y,0.),3.);
      vec3 waterColor=mix(color*mix(.5,.16,night),reflection,mix(.48,.68,night)+fresnel*.12);
      waterColor+=vec3(1.,.89,.65)*(sparkle*3.5+sheen)*sunStrength;
      gl_FragColor=vec4(waterColor,1.);`);
  const stone=new T.MeshStandardMaterial({color:0x34444a,roughness:.95});
  for(let i=0;i<55;i++){const a=(i+.35*Math.sin(i*7.1))/55*Math.PI*2,r=1.03+.045*Math.sin(i*3.1),rock=new T.Mesh(new T.IcosahedronGeometry(1,1),stone);rock.position.set(lake.x+Math.cos(a)*lake.rx*r,lake.level+.1,lake.z+Math.sin(a)*lake.rz*r);rock.scale.set(1.1+Math.abs(Math.sin(i*4.7))*3,.2+(i%4)*.28,1.3+Math.abs(Math.cos(i*2.1))*2.1);rock.castShadow=rock.receiveShadow=true;if(Math.abs(terrainHeight(rock.position.x,rock.position.z)-lake.level)<4)parent.add(rock);}
  // A submerged masonry bay anchors the common room to the castle foundation.
  const bay=new T.Mesh(new T.BoxGeometry(8,13,8),stone);bay.position.set(grounds.slytherin[0],grounds.slytherin[1]+2,grounds.slytherin[2]-4);bay.castShadow=bay.receiveShadow=true;parent.add(bay);
  return {update(t){water.material.uniforms.time.value=t;},setLight(mode){water.material.uniforms.night.value=mode==='night'?1:0;water.material.uniforms.sunStrength.value=mode==='night'?0:mode==='dusk'?.45:1;water.material.uniforms.color.value.set(mode==='night'?0x101c29:mode==='dusk'?0x777b83:0x355358);}};
}

export function createLakeDepths(scene){
  const group=new T.Group();scene.add(group);let seed=513;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
  const animate=[];const fog=new T.Color('#0b272b');
  function depthMaterial(color){const material=new T.MeshStandardMaterial({color,roughness:.93});material.onBeforeCompile=shader=>{shader.uniforms.lakeFog={value:fog};shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 lakePosition;').replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nlakePosition=(modelMatrix*vec4(transformed,1.)).xyz;');shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 lakePosition;uniform vec3 lakeFog;').replace('#include <fog_fragment>','#include <fog_fragment>\nfloat depthFade=1.-exp(-max(0.,-lakePosition.z-16.)*.047);gl_FragColor.rgb=mix(gl_FragColor.rgb,lakeFog,depthFade);');};return material;}
  const rockMat=depthMaterial(0x294039),plantMat=depthMaterial(0x294e3c),fishMat=depthMaterial(0x69786b);
  const terrain=new T.PlaneGeometry(110,105,70,70);terrain.rotateX(-Math.PI/2);const p=terrain.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setY(i,-2+Math.sin(x*.17)*.9+Math.cos(z*.13)*1.2+Math.sin(x*.5+z*.21)*.3);}terrain.computeVertexNormals();const bed=new T.Mesh(terrain,rockMat);bed.position.z=-65;bed.receiveShadow=true;group.add(bed);
  for(let i=0;i<55;i++){const r=new T.Mesh(new T.IcosahedronGeometry(1,2),rockMat);r.position.set((rand()-.5)*80,-.5,-19-rand()*72);r.scale.set(1+rand()*5,.6+rand()*2.4,1+rand()*4);r.rotation.set(rand(),rand()*6,rand());group.add(r);}
  for(let i=0;i<95;i++){const x=(rand()-.5)*78,z=-20-rand()*65,h=1.5+rand()*6,geo=new T.PlaneGeometry(.16+rand()*.24,h,1,12),a=geo.attributes.position;for(let j=0;j<a.count;j++){const y=a.getY(j)+h/2;a.setXYZ(j,a.getX(j)+Math.sin(y*.6+i)*y*.1,y,a.getZ(j)+Math.sin(y*.8+i)*.25);}geo.computeVertexNormals();const m=plantMat.clone();m.side=T.DoubleSide;const weed=new T.Mesh(geo,m);weed.position.set(x,-1,z);weed.rotation.y=rand()*6;group.add(weed);animate.push(t=>weed.rotation.z=Math.sin(t*.45+i)*.045);}
  for(let i=0;i<16;i++){const fish=new T.Group(),body=new T.Mesh(new T.SphereGeometry(.25,14,8),fishMat);body.scale.set(2.3,.8,.42);fish.add(body);const tail=new T.Mesh(new T.ConeGeometry(.27,.45,3),fishMat);tail.rotation.z=-Math.PI/2;tail.position.x=-.66;fish.add(tail);const fin=new T.Mesh(new T.ConeGeometry(.13,.35,3),fishMat);fin.position.set(-.08,.23,0);fin.rotation.z=.6;fish.add(fin);group.add(fish);const phase=rand()*6.28,y=2+rand()*9,z=-30-rand()*52,speed=.025+rand()*.025;fish.scale.setScalar(.55+rand()*.75);animate.push(t=>{const a=t*speed+phase;fish.position.set(Math.cos(a)*23,y+Math.sin(a*1.7)*.35,z+Math.sin(a)*5);fish.rotation.y=Math.atan2(-Math.cos(a)*7,-Math.sin(a)*28);tail.rotation.y=Math.sin(t*4+phase)*.3;});}
  const backdrop=new T.Mesh(new T.PlaneGeometry(190,95),new T.ShaderMaterial({uniforms:{time:{value:0}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;uniform float time;void main(){float h=smoothstep(.1,1.,v.y);float ray=pow(max(0.,sin(v.x*23.+sin(v.y*4.+time*.06)*1.3)),12.)*.009*h;gl_FragColor=vec4(mix(vec3(.014,.038,.035),vec3(.045,.16,.17),h)+ray,1.);}'}));backdrop.position.set(0,19,-112);group.add(backdrop);
  const dust=[];for(let i=0;i<600;i++)dust.push((rand()-.5)*85,rand()*24,-20-rand()*80);const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(dust,3));const motes=new T.Points(geo,new T.PointsMaterial({color:0x8ba89b,size:.027,transparent:true,opacity:.19,depthWrite:false}));group.add(motes);
  const beamMat=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;void main(){float a=pow(sin(v.x*3.14159),3.)*pow(v.y,1.7)*.065;gl_FragColor=vec4(.19,.46,.38,a);}'});
  for(let i=0;i<6;i++){const beam=new T.Mesh(new T.PlaneGeometry(2.5+i*.5,29),beamMat);beam.position.set(-19+i*7,13,-29-i*7);beam.rotation.z=-.2;group.add(beam);}
  return t=>{animate.forEach(fn=>fn(t));backdrop.material.uniforms.time.value=t;motes.position.y=Math.sin(t*.06)*.15;};
}
