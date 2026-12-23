import * as T from 'three';

// Outdoor rendering stays in linear HDR until the last pass. The depth buffer
// belongs to the actual view, so the mist, shadows and focus follow free flight.
export function createWinterOptics(renderer, camera, sky, compact, hdr) {
  const size = new T.Vector2();
  if (!hdr)
    return {
      resize() {},
      render(scene) {
        renderer.render(scene, camera);
      },
      renderRoom(scene, eye) {
        renderer.render(scene, eye);
      },
      hdr: false,
    };
  // MAX_SAMPLES is a global ceiling. Half-float colour can have a lower limit.
  const gl = renderer.getContext();
  const sampleCounts = compact ? [] : gl.getInternalformatParameter(gl.RENDERBUFFER, gl.RGBA16F, gl.SAMPLES);
  const samples = Math.max(0, ...Array.from(sampleCounts ?? []).filter((n) => n <= 4));
  const frame = new T.WebGLRenderTarget(1, 1, {
    type: T.HalfFloatType,
    samples,
    depthTexture: new T.DepthTexture(1, 1, T.UnsignedIntType),
  });
  const small = () => new T.WebGLRenderTarget(1, 1, { type: T.HalfFloatType, depthBuffer: false });
  const mist = small(),
    bloom = small(),
    scratch = small(),
    halo = small(),
    wide = small();
  const screen = new T.Scene(),
    lens = new T.OrthographicCamera(-1, 1, 1, -1, 0, 2);
  const u = (value) => ({ value });
  function shader(uniforms, code) {
    return new T.ShaderMaterial({
      glslVersion: T.GLSL3,
      depthTest: false,
      depthWrite: false,
      uniforms,
      vertexShader: `out vec2 uvScreen;
        void main(){uvScreen=uv;gl_Position=vec4(position.xy,0.,1.);}`,
      fragmentShader:
        `in vec2 uvScreen;out vec4 pixel;
        float hash(vec2 xy){return fract(52.9829189*fract(dot(xy,vec2(.06711056,.00583715))));}
        ` + code,
    });
  }
  const texel = u(new T.Vector2());
  const atmosphere = shader(
    {
      depth: u(frame.depthTexture),
      shadowMapData: u(null),
      invProjection: u(camera.projectionMatrixInverse),
      world: u(camera.matrixWorld),
      lightMatrix: u(sky.sun.shadow.matrix),
      eye: u(camera.position),
      sun: u(sky.direction),
      weights: u(sky.weights),
      clockTime: u(0),
      isolation: u(0),
    },
    /* glsl */ `
    uniform sampler2D depth, shadowMapData;
    uniform mat4 invProjection,world,lightMatrix;
    uniform vec3 eye,sun,weights;
    uniform float clockTime,isolation;
    #include <packing>
    float wave(vec2 p) {
      vec2 a=floor(p),f=fract(p); f=f*f*(3.-2.*f);
      return mix(mix(hash(a),hash(a+vec2(1,0)),f.x),mix(hash(a+vec2(0,1)),hash(a+1.),f.x),f.y);
    }
    void main(){
      float z=texture(depth,uvScreen).x;
      vec4 v=invProjection*vec4(uvScreen*2.-1.,z*2.-1.,1.);
      vec3 p=(world*vec4(v.xyz/v.w,1.)).xyz;
      vec3 ray=normalize(p-eye);
      float reach=min(length(p-eye),460.);
      float align=max(0.,dot(ray,sun));
      float mu=pow(align,19.);
      vec3 low=weights.x*vec3(.36,.51,.72)+weights.y*vec3(.36,.26,.37)+weights.z*vec3(.048,.112,.22);
      vec3 rayTint=weights.x*vec3(1.,.74,.43)+weights.y*vec3(1.,.355,.108)+weights.z*vec3(.059,.119,.28);
      float jitter=hash(gl_FragCoord.xy);
      const int taps=${compact ? 9 : 17};
      float dt=reach/float(taps);
      float open=0.,valley=0.;
      for (int i=0;i<taps;++i) {
        float dist=(float(i)+jitter)*dt;
        vec3 point=eye+dist*ray;
        vec3 q=(lightMatrix*vec4(point,1.)).xyz;
        float light=1.;
        if(all(greaterThan(q,vec3(0.)))&&all(lessThan(q,vec3(1.)))) {
          light=step(q.z-.00047,unpackRGBAToDepth(texture(shadowMapData,q.xy)));
        }
        float height=exp(-max(point.y-5.,0.)*.028);
        open+=light*height;
        float basin=exp(-abs(point.y+22.4)*.233)*smoothstep(13.,90.,dist);
        // Shallow threads of vapour collect in hollows at the shore.
        if (basin>.012) {
          float cold=wave(point.xz*.058+vec2(-clockTime*.033,5.8));
          valley+=basin*(.25+1.45*cold*cold)*(.72+.28*light);
        }
      }
      float forward=.000031+mu*.000113+.00032*pow(align,130.);
      vec3 right=normalize(cross(sun,vec3(0.,1.,0.)));
      float horizontal=dot(ray,right);
      float vertical=dot(ray,cross(right,sun));
      float angle=atan(vertical,horizontal);
      float fan=pow(max(0.,cos(angle*9.5+.11)),3.)+.23*pow(max(0.,cos(angle*36.2)),4.);
      float shaft=pow(align,37.)*smoothstep(.01,.087,-vertical)*fan;
      vec3 color=rayTint*(open*dt*(forward*.738+shaft*.00047));
      color+=low*min(valley*dt*.00207,.286);
      pixel=vec4(color*(1.-isolation),1.);
    }`
  );
  const bright = shader(
    { photo: u(frame.texture), texel, weights: u(sky.weights) },
    /* glsl */ `
    uniform sampler2D photo;uniform vec2 texel;uniform vec3 weights;
    void main(){
      vec2 e=texel*.95;
      vec3 a=texture(photo,uvScreen+e).rgb;
      vec3 b=texture(photo,uvScreen-e).rgb;
      vec3 c=texture(photo,uvScreen+vec2(e.x,-e.y)).rgb;
      vec3 d=texture(photo,uvScreen+vec2(-e.x,e.y)).rgb;
      vec3 avg=(a+b+c+d)*.25;
      vec3 light=mix(avg,max(max(a,b),max(c,d)),.24);
      float l=max(light.r,max(light.g,light.b));
      float threshold=dot(weights,vec3(.99,.60,.33));
      pixel=vec4(min(vec3(12.),light)*smoothstep(threshold*.55,threshold*1.6,l),1.);
    }`
  );
  const blur = shader(
    { photo: u(null), direction: u(new T.Vector2()) },
    /* glsl */ `
    uniform sampler2D photo;uniform vec2 direction;
    void main(){
      vec3 c=texture(photo,uvScreen).rgb*.227027;
      c+=(texture(photo,uvScreen+direction*1.384615).rgb+texture(photo,uvScreen-direction*1.384615).rgb)*.316216;
      c+=(texture(photo,uvScreen+direction*3.230769).rgb+texture(photo,uvScreen-direction*3.230769).rgb)*.070270;
      pixel=vec4(c,1.);
    }`
  );
  const composite = shader(
    {
      photo: u(frame.texture),
      depth: u(frame.depthTexture),
      shafts: u(mist.texture),
      glow: u(bloom.texture),
      halo: u(halo.texture),
      texel,
      weights: u(sky.weights),
      nf: u(new T.Vector2(camera.near, camera.far)),
      focus: u(0),
      focalPixels: u(1),
      inside: u(0),
      gain: u(1),
      diffusion: u(1),
    },
    /* glsl */ `
    uniform sampler2D photo,depth,shafts,glow,halo;
    uniform vec2 nf,texel; uniform vec3 weights; uniform float focus,focalPixels,inside,gain,diffusion;
    float distanceZ(vec2 at) {
      float z=texture(depth,at).x;
      return nf.x*nf.y/(nf.y-z*(nf.y-nf.x));
    }
    float obscured(vec2 axis, float z, float r) {
      float a=z-distanceZ(uvScreen+axis), b=z-distanceZ(uvScreen-axis);
      // Opposite taps cancel on a tilted plane but reinforce in a crevice.
      float ca=smoothstep(.012*r,.24*r,a)*(1.-smoothstep(.33*r,2.1*r,a));
      float cb=smoothstep(.012*r,.24*r,b)*(1.-smoothstep(.33*r,2.1*r,b));
      return max(ca,cb)*smoothstep(.01,.35,(a+b)/r+.08);
    }
    vec3 lensColor(float z) {
      vec3 c=texture(photo,uvScreen).rgb;
      float coc=focus*clamp((15./max(z,.4)-.60)*1.8,0.,4.)+smoothstep(355.,740.,z)*.56;
      if(coc>.18) {
        vec3 sum=c*1.4;
        float norm=1.4;
        for(int i=0;i<10;i++){
          float t=float(i)+.5;
          vec2 off=vec2(cos(t*2.39996),sin(t*2.39996))*sqrt(t*.1);
          vec2 at=uvScreen+off*coc*texel;
          float k=1.-smoothstep(.035,.16,(z-distanceZ(at))/z);
          sum+=texture(photo,at).rgb*k; norm+=k;
        }
        c=sum/norm;
      }
      return c;
    }
    void main(){
      float z=distanceZ(uvScreen);
      vec3 c=lensColor(z);
      if (z<540.) {
        float r=clamp(z*.011,.12,2.3);
        vec2 stepPx=texel*clamp(r*focalPixels/z,2.3,17.);
        float ao=obscured(stepPx*vec2(.78,.41),z,r)+obscured(stepPx*vec2(-.41,.78),z,r)
          +obscured(stepPx*vec2(.4,-.15),z,r*.52)+obscured(stepPx*vec2(.15,.4),z,r*.52);
        if(inside>.5){
          ao+=.68*(obscured(stepPx*vec2(1.7,.12),z,r*1.86)+obscured(stepPx*vec2(-.09,1.7),z,r*1.86));
          c*=max(.5,1.-.15*ao);
        }else c*=1.-.123*ao;
      }
      vec3 glowColor=texture(glow,uvScreen).rgb;
      vec3 wideColor=texture(halo,uvScreen).rgb;
      vec3 scatter=texture(shafts,uvScreen).rgb;
      if(inside>.5){
        c=(c+diffusion*(.27*glowColor+.17*wideColor))*gain;
        vec3 bounced=mix(vec3(.021,.028,.049),vec3(.0005,.0004,.0002),smoothstep(.0,.016,dot(c,vec3(.22,.67,.11))));
        c+=bounced*.186;
      }else{
        c+=scatter+glowColor*dot(weights,vec3(.125,.18,.245))+wideColor*dot(weights,vec3(.072,.109,.155));
        c*=dot(weights,vec3(.92,1.04,1.13));
      }
      // Film response in linear space. Compress the high end while retaining
      // the hue of the small amber light sources.
      c=max(vec3(0.),c);
      vec3 film=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);
      float l=dot(film,vec3(.2126,.7152,.0722));
      vec3 chroma=c/(max(c.r,max(c.g,c.b))+.0001);
      film=mix(film,film*(.62+.38*chroma),smoothstep(.64,1.,l)*.26);
      film=mix(vec3(l),film,.96+.07*weights.y);
      film+=vec3(.004,.007,.012)*(1.-smoothstep(.01,.32,l))*(1.-weights.z*.57);
      vec2 corner=(uvScreen-.5)*1.48;
      film*=1.-.21*dot(corner,corner);
      film=clamp(film,0.,1.);
      vec3 srgb=mix(film*12.92,1.055*pow(film,vec3(1./2.4))-.055,step(vec3(.0031308),film));
      pixel=vec4(srgb+(hash(gl_FragCoord.xy)-.5)*.006,1.);
    }`
  );
  const quad = new T.Mesh(new T.PlaneGeometry(2, 2), composite);
  quad.frustumCulled = false;
  screen.add(quad);
  function pass(mat, target) {
    quad.material = mat;
    renderer.setRenderTarget(target);
    renderer.render(screen, lens);
  }
  function soften(from, buffer, to, radius) {
    blur.uniforms.photo.value = from.texture;
    blur.uniforms.direction.value.set(radius / buffer.width, 0);
    pass(blur, buffer);
    blur.uniforms.photo.value = buffer.texture;
    blur.uniforms.direction.value.set(0, radius / buffer.height);
    pass(blur, to);
  }
  function resize() {
    renderer.getDrawingBufferSize(size);
    frame.setSize(size.x, size.y);
    texel.value.set(1 / size.x, 1 / size.y);
    mist.setSize(Math.ceil(size.x * 0.36), Math.ceil(size.y * 0.36));
    for (const buffer of [bloom, scratch]) buffer.setSize(Math.ceil(size.x / 4), Math.ceil(size.y / 4));
    for (const buffer of [halo, wide]) buffer.setSize(Math.ceil(size.x / 10), Math.ceil(size.y / 10));
  }
  resize();
  let prepared = false;
  const insideBalance = new T.Vector3(0.51, 0.42, 0.07);
  function finish(eye, focus, indoor = false, diffusion = 1) {
    const color = indoor ? insideBalance : sky.weights;
    bright.uniforms.weights.value = color;
    pass(bright, bloom);
    soften(bloom, scratch, bloom, 0.9);
    soften(bloom, wide, halo, 1.35);
    const uniforms = composite.uniforms;
    uniforms.focus.value = focus;
    uniforms.weights.value = color;
    uniforms.inside.value = +indoor;
    uniforms.gain.value = indoor ? 0.711 * renderer.toneMappingExposure : 1;
    uniforms.diffusion.value = diffusion;
    uniforms.nf.value.set(eye.near, eye.far);
    uniforms.focalPixels.value = (size.y * 0.5) / Math.tan((eye.fov * Math.PI) / 360);
    pass(composite, null);
  }
  return {
    resize,
    hdr: true,
    renderRoom(scene, eye, diffusion = 1) {
      renderer.setRenderTarget(frame);
      renderer.render(scene, eye);
      const { calls: drawCalls, triangles } = renderer.info.render;
      finish(eye, 0, true, diffusion);
      return { drawCalls, triangles };
    },
    render(scene, time, isolated, focus) {
      renderer.setRenderTarget(frame);
      // Compile the hidden boat, flight mounts and village materials with the
      // same HDR target and light layout as a real frame, once at startup.
      if (!prepared) {
        prepared = true;
        renderer.compileAsync(scene, camera);
      }
      renderer.render(scene, camera);
      const stats = renderer.info.render;
      const sample = { drawCalls: stats.calls, triangles: stats.triangles };
      atmosphere.uniforms.shadowMapData.value = sky.sun.shadow.map?.texture;
      atmosphere.uniforms.clockTime.value = time;
      atmosphere.uniforms.isolation.value = +isolated;
      pass(atmosphere, mist);
      finish(camera, focus);
      return sample;
    },
  };
}
