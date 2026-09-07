// Original synthesized ambience; no network audio, microphone, or autoplay.
export function createAmbience(){
  let context,master,water,wind,fire,enabled=false;const button=document.querySelector('#sound-toggle');
  function layer(type,frequency,pan){
    const source=context.createBufferSource(),buffer=context.createBuffer(1,context.sampleRate*4,context.sampleRate),data=buffer.getChannelData(0);let previous=0,crackle=0;
    for(let i=0;i<data.length;i++){previous=(previous+(Math.random()*2-1)*.035)/1.035;crackle=Math.random()>.9993?1:crackle*.965;data[i]=type==='highpass'?previous+crackle*(Math.random()*2-1)*.6:previous*3;}
    source.buffer=buffer;source.loop=true;const filter=context.createBiquadFilter();filter.type=type;filter.frequency.value=frequency;
    const gain=context.createGain();gain.gain.value=0;const panner=context.createStereoPanner();panner.pan.value=pan;source.connect(filter).connect(gain).connect(panner).connect(master);source.start();return gain;
  }
  button.onclick=async()=>{try{if(!context){context=new AudioContext();master=context.createGain();master.gain.value=0;master.connect(context.destination);water=layer('lowpass',950,-.3);wind=layer('bandpass',430,.35);fire=layer('highpass',650,.1);}await context.resume();enabled=!enabled;master.gain.setTargetAtTime(enabled?.48:0,context.currentTime,.25);button.textContent=enabled?'声音：开':'声音：关';button.setAttribute('aria-pressed',String(enabled));}catch{button.textContent='声音暂不可用';}};
  document.addEventListener('visibilitychange',()=>{if(context)master.gain.setTargetAtTime(enabled&&!document.hidden?.48:0,context.currentTime,.15);});
  return {update({position,inside,onBoat,time}){if(!context||!enabled)return;const t=context.currentTime,nearLake=onBoat?1:Math.exp(-Math.abs(position.y+23)*.065)*Math.exp(-Math.max(0,Math.abs(position.z-110)-100)*.02);
    water.gain.setTargetAtTime(inside?0:nearLake*(.3+.08*Math.sin(time*.8)),t,.5);
    wind.gain.setTargetAtTime(inside?.018:.12+.025*Math.sin(time*.21),t,.7);
    fire.gain.setTargetAtTime(inside?.09+.025*Math.sin(time*4.3)*Math.sin(time*7.1):onBoat?.035:0,t,.2);
  }};
}
