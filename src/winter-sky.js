import * as T from 'three';
import { grounds } from './layout.js';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';
import dayURL from './assets/sky/day.hdr?url';
import duskURL from './assets/sky/dusk.hdr?url';

// The two locally embedded skies are the original, linear Radiance panoramas
// from 御影神社. Keep a common direction for the disc, the water and the shadows.
const polar = (bearing, elevation) =>
  new T.Vector3(
    -Math.sin(bearing) * Math.cos(elevation),
    Math.sin(elevation),
    -Math.cos(bearing) * Math.cos(elevation)
  );
const day = polar(0.625, 0.239),
  dusk = polar(0.643, 0.196),
  moon = polar(0.601, 0.332);
const tint = (...colors) => colors.map((c) => new T.Color(c));
export function mixLight(out, colors, w) {
  const [a, b, c] = colors;
  return out.setRGB(
    a.r * w.x + b.r * w.y + c.r * w.z,
    a.g * w.x + b.g * w.y + c.g * w.z,
    a.b * w.x + b.b * w.y + c.b * w.z
  );
}

export function createWinterSky(scene, hdr) {
  const loader = new HDRLoader();
  const weights = new T.Vector3(1, 0, 0),
    direction = day.clone();
  const uniforms = {
    daylight: { value: null },
    twilight: { value: null },
    weights: { value: weights },
    dayDir: { value: day },
    duskDir: { value: dusk },
    moonDir: { value: moon },
    time: { value: 0 },
    dayReady: { value: 0 },
    duskReady: { value: 0 },
  };
  const loadSky = (url, dest, ready) =>
    new Promise((resolve) => {
      loader.load(
        url,
        (texture) => {
          texture.wrapS = T.RepeatWrapping;
          texture.mapping = T.EquirectangularReflectionMapping;
          // Prevent single hot solar texels from being counted again by PMREM.
          const data = texture.image.data,
            ceiling = T.DataUtils.toHalfFloat(12);
          for (let i = 0; i < data.length; ++i) if (data[i] > ceiling) data[i] = ceiling;
          if (!hdr) {
            // Square-root encoding retains the dim blue end of the panoramas
            // with byte textures. WebGL can sample them without floating targets.
            const encoded = new Uint8Array(data.length);
            for (let i = 0; i < data.length; ++i) {
              encoded[i] = i % 4 === 3 ? 255 : Math.round(255 * Math.sqrt(T.DataUtils.fromHalfFloat(data[i]) / 12));
            }
            texture.image.data = encoded;
            texture.type = T.UnsignedByteType;
            texture.needsUpdate = true;
          }
          uniforms[dest].value = texture;
          uniforms[ready].value = 1;
          if (hdr && dest === 'daylight') {
            scene.environment = texture;
            scene.environmentRotation.y = Math.PI * 2 * (0.595215 - 0.5) - Math.atan2(day.z, day.x);
          }
          resolve();
        },
        undefined,
        () => resolve()
      );
    });
  const ready = Promise.all([loadSky(dayURL, 'daylight', 'dayReady'), loadSky(duskURL, 'twilight', 'duskReady')]);
  const material = new T.ShaderMaterial({
    defines: hdr ? {} : { BYTE_SKY: 1 },
    side: T.BackSide,
    depthWrite: false,
    uniforms,
    vertexShader: /* glsl */ `
      varying vec3 direction;
      void main() {
        direction = position;
        vec4 clip = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.);
        gl_Position = clip.xyww;
      }`,
    fragmentShader: /* glsl */ `
      varying vec3 direction;
      uniform vec3 weights, dayDir, duskDir, moonDir;
      uniform sampler2D daylight, twilight;
      uniform float dayReady, duskReady, time;
      const float TAU = 6.283185307;
      float hash(vec2 p) {
        vec3 p3 = fract(p.xyx * vec3(.1031,.1030,.0973));
        p3 += dot(p3,p3.yzx+33.33);
        return fract((p3.x+p3.y)*p3.z);
      }
      float noise(vec2 p) {
        vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
      }
      float clouds(vec2 p) {
        return .53*noise(p)+.26*noise(2.07*p+31.)+.14*noise(4.31*p)+.07*noise(p*8.71);
      }
      // Rotate the source sphere, instead of vertically stretching the clouds
      // between its original sun elevation and our low Scottish winter sun.
      vec3 skySample(sampler2D src, vec3 d, vec3 light, vec2 peak) {
        vec3 axis = normalize(cross(light,vec3(0.,1.,0.)));
        float a = (peak.y-.5)*TAU*.5 - asin(light.y);
        vec3 r = d*cos(a)+cross(axis,d)*sin(a)+axis*dot(axis,d)*(1.-cos(a));
        float u = (atan(r.z,r.x)-atan(light.z,light.x))/TAU+peak.x;
        float v = .5+asin(clamp(abs(r.y),0.,.99999))/(.5*TAU);
        vec3 sampleRGB = texture2D(src, vec2(u,v)).rgb;
        #ifdef BYTE_SKY
          sampleRGB *= 12. * sampleRGB;
        #endif
        return sampleRGB;
      }
      float constellations(vec2 uv,float scale,float density) {
        vec2 v=uv*vec2(2.,1.)*scale, id=floor(v);
        vec2 p=fract(v)-.18-.64*vec2(hash(id+12.31),hash(id+59.9));
        float b=hash(id+29.1);
        return step(density,b)*exp(-dot(p,p)*mix(70.,195.,hash(id+6.)))*(.2+hash(id)*1.6);
      }
      void main() {
        vec3 d=normalize(direction);
        float h=clamp(d.y,0.,1.);
        vec2 uv=vec2(atan(d.z,d.x)/TAU+.5,asin(clamp(d.y,-1.,1.))/(TAU*.5)+.5);
        vec3 result=vec3(0.);
        if (weights.z<.99999) {
          // The high clouds rotate with the HDR sphere. The lower bank is a
          // separate, slowly drifting layer, illuminated along its thin edges.
          vec3 axis=normalize(mix(dayDir,duskDir,weights.y));
          float s=distance(d,axis);
          vec2 q=d.xz/(.28+max(.0,h))*6.6+vec2(time*.009,-time*.003);
          vec3 photo=skySample(daylight,d,axis,vec2(.595215,.766602));
          vec3 evening=skySample(twilight,d,duskDir,vec2(.599121,.594727));
          vec3 upper=photo/(1.+dot(photo,vec3(.22,.53,.15)));
          float cover=clouds(q*.78+clouds(q*.65)*1.33)*.72+clouds(q*3.73)*.204+
            clouds(q*13.62)*.076;
          float bank=smoothstep(.408,.551,cover);
          float silver=smoothstep(.396,.477,cover)*(1.-smoothstep(.46,.544,cover));
          float depth=exp(-s*5.8);
          float scatter=exp(-s*17.);
          float air=exp(-h*6.2);
          // Crepuscular rays follow the solar azimuth, including on a free orbit.
          vec3 local=normalize(cross(axis,vec3(0.,1.,0.)));
          vec2 radial=vec2(dot(local,d),dot(cross(local,axis),d));
          float phi=atan(radial.y,radial.x);
          vec2 polar=vec2(cos(phi),sin(phi));
          float narrow=clouds(10.*polar+6.3)*.68+.32*clouds(33.*polar+6.8);
          float shafts=pow(smoothstep(.34,.75,narrow),2.3)*smoothstep(.009,.043,s)*exp(-s*7.);
          shafts*=.19+.81*smoothstep(-.03,.09,-radial.y);
          float corona=.37*scatter+1.91*exp(-s*56.)+9.3*(1.-smoothstep(.0049,.0069,s));
          // Shallow, moving ribbons of low cloud pass in front of the disk.
          // In tangent coordinates their scale stays fixed when the lens zooms.
          float gauze=0.,edge=0.,fan=0.;
          if(s<.61){
            vec2 p=radial*vec2(11.2,24.1)+vec2(14.187-time*.0071,7.83+time*.0014);
            float lift=clouds(p*.73+vec2(1.12,.91));
            float wisp=.56*clouds(p+vec2(.41,lift))+.275*clouds(2.74*p+lift*2.6)
                       +.124*clouds(p*6.9+lift)+.041*noise(p*33.);
            float roll=1.-smoothstep(.18,.575,s);
            gauze=roll*smoothstep(.431,.552,wisp);
            edge=roll*smoothstep(.414,.478,wisp)*(1.-smoothstep(.474,.539,wisp));
            float broad=max(0.,cos(phi*9.5-.32+noise(polar*6.24)));
            float streak=max(0.,cos(phi*39.+3.*noise(polar*8.36)));
            fan=(pow(broad,3.)*.87+pow(streak,4.)*.22+.1)*smoothstep(.001,.068,-radial.y)*
              smoothstep(.003,.046,s)*exp(-s*6.8);
          }
          if (weights.x>.00001) {
            vec3 clearSky=mix(vec3(.056,.127,.245),vec3(.272,.363,.52),air)+upper*.119*dayReady;
            vec3 gray=mix(vec3(.43,.49,.603),vec3(.065,.095,.161),smoothstep(.407,.673,cover));
            gray+=upper*.082;
            vec3 color=mix(clearSky,gray,.11+.88*bank);
            color+=vec3(.32,.28,.25)*air+vec3(.089,.094,.109)*silver*smoothstep(.19,.49,h);
            color+=vec3(1.,.602,.285)*(depth*(.224+silver*.97)+shafts*.81+corona);
            float layered=smoothstep(.486,.621,cover)*smoothstep(.018,.087,s);
            color*=1.-layered*.41;
            color+=vec3(.021,.038,.069)*layered;
            color=mix(vec3(.76,.76,.785),color,smoothstep(-.01,.17,h));
            vec3 body=vec3(.105,.162,.296)+vec3(.235,.162,.113)*depth;
            float cloudOpacity=clamp(.31+.654*exp(-s*4.5),0.,.782);
            color=mix(color,body,gauze*cloudOpacity);
            color+=vec3(1.,.62,.271)*(edge*(1.19*depth+.64*scatter)+.46*fan);
            color+=vec3(.13,.142,.17)*edge*smoothstep(.12,.32,s);
            result+=color*weights.x;
          }
          if (weights.y>.00001) {
            vec3 clearSky=mix(vec3(.084,.116,.228),vec3(.76,.29,.159),exp(-h*3.39));
            vec3 gray=mix(vec3(.64,.354,.341),vec3(.07,.05,.105),smoothstep(.37,.69,cover));
            vec3 color=mix(clearSky,gray,.87*bank);
            color+=min(vec3(.7),evening)*.087*duskReady;
            color+=vec3(.842,.193,.055)*exp(-h*5.1);
            color+=vec3(1.,.336,.099)*(depth*(.4+1.56*silver)+shafts*.97+corona);
            color=mix(vec3(.91,.46,.32),color,smoothstep(-.01,.13,h));
            color=mix(color,vec3(.24,.105,.173)+depth*vec3(.45,.096,.046),gauze*.675);
            color+=vec3(1.,.31,.081)*(edge*1.45*depth+fan*.66);
            result+=color*weights.y;
          }
        }
        if (weights.z>.00001) {
          float s=distance(d,moonDir);
          vec3 n=mix(vec3(.067,.109,.203),vec3(.0016,.0035,.017),smoothstep(.02,.48,h));
          vec2 plane=d.xz/max(.14,h+.09);
          float vapor=clouds(plane*2.2+vec2(time*.006,5.7));
          n+=vec3(.020,.030,.059)*smoothstep(.43,.81,vapor);
          float stars=constellations(uv,385.,.988)+.48*constellations(uv+3.,750.,.98);
          n+=stars*smoothstep(.11,.37,h)*(1.-smoothstep(.51,.86,vapor))*vec3(.71,.82,1.);
          vec3 side = normalize(cross(moonDir,vec3(0.,1.,0.)));
          vec2 disc=vec2(dot(side,d),dot(cross(side,moonDir),d))/.0185;
          float maria=.7*clouds(disc*3.7+6.)+.3*clouds(disc*14.);
          n+=vec3(.48,.68,1.)*(.27*exp(-s*11.)+.6*exp(-s*47.)+.53*exp(-s*100.));
          n+=vec3(1.42,1.46,1.66)*(.18+smoothstep(.39,.6,maria)*1.05)*(1.-smoothstep(.018,.019,s));
          result+=n*weights.z;
        }
        gl_FragColor=vec4(result,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const dome = new T.Mesh(new T.SphereGeometry(1, 44, 24), material);
  dome.frustumCulled = false;
  dome.renderOrder = 10;
  scene.add(dome);

  const sun = new T.DirectionalLight();
  const hemi = new T.HemisphereLight();
  const bounce = new T.DirectionalLight();
  const rim = new T.DirectionalLight();
  sun.castShadow = true;
  sun.target.position.set(0, 8, 1);
  Object.assign(sun.shadow.camera, { left: -86, right: 86, bottom: -71, top: 74, near: 8, far: 347 });
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.bias = -0.000085;
  sun.shadow.normalBias = 0.033;
  sun.shadow.autoUpdate = false;
  bounce.position.set(-91, 30, 22);
  rim.position.set(38, 65, -61);
  scene.add(sun, sun.target, hemi, bounce, rim);
  const sunlight = tint(0xffd59c, 0xff9354, 0xb8d9ff);
  const skylight = tint(0xc4d7f0, 0xebc5e2, 0x93bafc);
  const snowlight = tint(0xabafbd, 0xaf8b86, 0x6082ab);
  const reflected = tint(0xffe2c0, 0xffa771, 0x89b7ef);
  const air = tint(0x849fc0, 0xaf8997, 0x283554);
  const desired = weights.clone();
  function apply(refresh = true) {
    const { x, y, z } = weights;
    direction.copy(day).multiplyScalar(x).addScaledVector(dusk, y).addScaledVector(moon, z).normalize();
    sun.position.copy(direction).multiplyScalar(171).add(sun.target.position);
    mixLight(sun.color, sunlight, weights);
    sun.intensity = 5.95 * x + 3.45 * y + 1.16 * z;
    mixLight(hemi.color, skylight, weights);
    mixLight(hemi.groundColor, snowlight, weights);
    hemi.intensity = (0.76 * x + 0.56 * y + 0.28 * z) * (hdr ? 1 : 1.49);
    mixLight(bounce.color, reflected, weights);
    bounce.intensity = 1.51 * x + 0.49 * y + 0.235 * z;
    rim.color.setHex(0xb8d7ff);
    rim.intensity = 0.96 * x + 0.47 * y + 0.28 * z;
    scene.environmentIntensity = 0.27 * x + 0.15 * y + 0.047 * z;
    mixLight(scene.fog.color, air, weights);
    scene.background.copy(scene.fog.color);
    if (refresh) sun.shadow.needsUpdate = true;
  }
  apply();
  const shadowCenters = {
    castle: [0, 8, 1],
    village: grounds.hogsmeade,
    pitch: grounds.quidditch,
    hut: grounds.hagrid,
  };
  let region = 'castle',
    shadeTimer = 0;
  return {
    ready,
    sun,
    weights,
    direction,
    dome,
    focusShadows(eye) {
      const next =
        eye.x < -105 && eye.z > 125
          ? 'village'
          : eye.x > 87 && eye.z < 51
            ? 'pitch'
            : eye.x < -66 && eye.z < -5 && eye.z > -75 && eye.y < 24
              ? 'hut'
              : 'castle';
      if (next === region) return;
      region = next;
      sun.target.position.set(...shadowCenters[region]);
      sun.shadow.camera.zoom = region === 'hut' ? 2.7 : region === 'pitch' ? 1.46 : 1;
      sun.shadow.camera.updateProjectionMatrix();
      sun.position.copy(direction).multiplyScalar(171).add(sun.target.position);
      sun.shadow.needsUpdate = true;
    },
    setMode(mode, instant = false) {
      desired.set(+(mode === 'day'), +(mode === 'dusk'), +(mode === 'night'));
      if (instant) {
        weights.copy(desired);
        apply();
      }
    },
    update(dt, time) {
      uniforms.time.value = time;
      if (weights.equals(desired)) return false;
      weights.lerp(desired, 1 - Math.exp(-dt * 4.7));
      if (weights.distanceToSquared(desired) < 1e-5) weights.copy(desired);
      shadeTimer += dt;
      const refresh = weights.equals(desired) || shadeTimer > 0.065;
      apply(refresh);
      if (refresh) shadeTimer = 0;
      return true;
    },
  };
}
