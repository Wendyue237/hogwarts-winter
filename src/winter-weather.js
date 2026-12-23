import * as T from 'three';

// A camera-relative volume is tiled in world coordinates. Moving and zooming
// through the flakes produces parallax without moving the weather with the lens.
export function createSnow(scene, compact, weights) {
  const count = compact ? 8400 : 21300;
  const positions = new Float32Array(count * 3);
  let seed = 72811;
  const rnd = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
  for (let i = 0; i < positions.length; ++i) positions[i] = rnd();
  const geometry = new T.BufferGeometry();
  geometry.setAttribute('position', new T.BufferAttribute(positions, 3));
  const uniforms = {
    time: { value: 0 },
    pixelScale: { value: 1 },
    weights: { value: weights },
    eye: { value: new T.Vector3() },
    wind: { value: 1 },
  };
  const material = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms,
    vertexShader: /* glsl */ `
      uniform vec3 eye,weights;uniform float pixelScale,time,wind;
      varying vec4 frost;
      void main(){
        float a=position.x, b=position.z;
        float size=fract(a*93.41+b*32.72);
        float factor=smoothstep(.13,.34,size);
        vec3 range=mix(vec3(35.,29.,36.),vec3(168.,136.,168.),factor);
        float phase=position.y*31.+a*2.;
        vec3 p=position*range;
        p+=vec3(time*(.28+.32*a)*wind+.73*sin(phase+time*.7),
          -time*(.54+1.03*b)+.143*sin(phase+time*1.34),
          .23*time+.61*sin(phase+time*.54));
        p=mod(p-eye+.5*range,range)-.5*range;
        vec4 view=viewMatrix*vec4(p+eye,1.);
        float z=max(.02,-view.z);
        float diameter=pixelScale*(.024+.049*a*a)/z;
        float nearBlur=smoothstep(2.,11.,11.-z)*2.2;
        gl_PointSize=clamp(1.42+diameter+nearBlur,1.,15.);
        float fade=(1.-smoothstep(.33,.49,length(p/range)))*smoothstep(.75,4.,z);
        float alpha=fade*(.49+.48*b)*min(1.,diameter*1.93)*(.8+.2*sin(phase+time*1.79));
        vec3 color=weights.x*vec3(1.75,1.86,2.14)+weights.y*vec3(1.22,.95,.86)+weights.z*vec3(.36,.55,.87);
        frost=vec4(color,alpha/(1.+nearBlur*.34));
        gl_Position=projectionMatrix*view;
      }`,
    fragmentShader: /* glsl */ `
      varying vec4 frost;
      void main(){
        vec2 p=gl_PointCoord-.5;
        p.x+=p.y*.19;
        float a=1.-smoothstep(.04,.5,length(p*vec2(1.27,.93)));
        gl_FragColor=vec4(frost.rgb,frost.a*a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const field = new T.Points(geometry, material);
  field.frustumCulled = false;
  field.renderOrder = 3;
  scene.add(field);
  return {
    setDensity(amount) {
      field.visible = amount > 0;
      geometry.setDrawRange(0, Math.round((count * amount) / 100));
      uniforms.wind.value = 0.61 + amount / 85;
    },
    update(camera, time, renderer) {
      uniforms.eye.value.copy(camera.position);
      uniforms.time.value = time;
      uniforms.pixelScale.value = (renderer.domElement.height * 0.5) / Math.tan((camera.fov * Math.PI) / 360);
    },
  };
}
