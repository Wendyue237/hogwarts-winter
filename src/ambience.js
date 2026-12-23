// Everything is synthesized on the first explicit sound gesture. The buffers
// and filters are reused when switching between the lake and the interiors.
const tau = 2 * Math.PI;
const random = () => Math.random() * 2 - 1;

function makeSoundscape(context) {
  const rate = context.sampleRate;
  const master = context.createGain();
  master.gain.value = 0;
  master.connect(context.destination);

  function clip(seconds, sample) {
    const buffer = context.createBuffer(1, Math.ceil(rate * seconds), rate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = sample(i / rate);
    return buffer;
  }
  // Gentle high roll-off keeps the wind out of the range of the brass strike.
  let band = 0;
  const bed = clip(7.67, () => (band += 0.23 * (random() - band)));
  // One diffuse loop per side with different filtering, playback speeds and
  // starting phases. Independent slow envelopes prevent a repeating swell.
  function air(type, cutoff, resonance, pan, speed) {
    const source = context.createBufferSource();
    source.buffer = bed;
    source.loop = true;
    source.playbackRate.value = speed;
    const filter = context.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = cutoff;
    filter.Q.value = resonance;
    const level = context.createGain();
    level.gain.value = 0;
    const ear = context.createStereoPanner();
    ear.pan.value = pan;
    source.connect(filter).connect(level).connect(ear).connect(master);
    source.start(0, Math.random() * bed.duration);
    return (gain, hz) => {
      level.gain.setTargetAtTime(gain, context.currentTime, 0.44);
      filter.frequency.setTargetAtTime(hz, context.currentTime, 0.59);
    };
  }
  const breeze = air('bandpass', 275, 1.3, -0.42, 0.83);
  const gust = air('bandpass', 660, 1.1, 0.43, 1.08);
  const lake = air('lowpass', 580, 0.45, -0.2, 0.911);
  const hearth = air('bandpass', 380, 0.96, 0.19, 0.728);

  function play(buffer, gain, pan, speed = 1, delay = 0) {
    const clip = context.createBufferSource();
    const amp = context.createGain();
    const ear = context.createStereoPanner();
    clip.buffer = buffer;
    amp.gain.value = gain;
    clip.playbackRate.value = speed;
    ear.pan.value = pan;
    clip.connect(amp).connect(ear).connect(master);
    clip.onended = () => {
      clip.disconnect();
      amp.disconnect();
      ear.disconnect();
    };
    clip.start(context.currentTime + delay);
  }

  // A brass strike gives way to slowly beating partials. The return from
  // across the water is quieter and later than the direct sound.
  function bell(pitch, duration) {
    const partials = [
      [1, 1, 3.8],
      [1.007, 0.26, 4.9],
      [2.536, 0.43, 6.3],
      [4.009, 0.25, 9.3],
      [5.42, 0.128, 13],
    ];
    return clip(duration, (t) => {
      const f = t / duration;
      const value = partials.reduce(
        (sum, [multiple, gain, decay]) => sum + gain * Math.sin(tau * pitch * multiple * t) * Math.exp(-f * decay),
        0
      );
      return value * 0.55 * (1 - Math.exp(-t * 410)) * Math.min(1, (duration - t) * 12);
    });
  }
  const boatBell = bell(466, 2.4);
  const clockBell = bell(196, 4.8);
  const pop = clip(0.061, (t) => random() * (1 - Math.exp(-t * 1400)) * Math.exp(-t * 115));
  const ripple = clip(0.31, (t) => Math.sin(tau * t * (330 + 278 * t)) * (1 - Math.exp(-t * 110)) * Math.exp(-t * 23));

  // A scatter of air bubbles during the short break of a wave. A single
  // reusable buffer, gently detuned on each side of the boat, avoids
  // scheduling a large number of Web Audio nodes for individual bubbles.
  const wash = clip(1.17, () => 0);
  const wave = wash.getChannelData(0);
  for (let i = 0; i < 174; i++) {
    const start = Math.floor(rate * Math.random() ** 1.77 * 0.91);
    const pitch = 178 + Math.random() ** 1.6 * 1490;
    const fall = 23 + Math.random() * 64;
    const level = (0.024 + Math.random() * 0.07) * (1 - start / wave.length);
    for (let k = 0; k < rate * 0.207; k++) {
      const t = k / rate;
      wave[start + k] +=
        level * Math.sin(tau * pitch * t * (1 + 0.77 * t)) * Math.min(1, t * 603) * Math.exp(-fall * t);
    }
  }

  // A low heel impact, a later scuff and a separate toe contact. Generate
  // these once and vary their mix and pitch as the surface changes.
  function tread(pitch, friction, decay) {
    let low = 0,
      medium = 0;
    return clip(0.38, (t) => {
      const n = random();
      low += 0.046 * (n - low);
      medium += 0.32 * (n - medium);
      const contact = Math.min(1, t * 210) * Math.exp(-decay * t);
      const heel = (0.33 * Math.sin(tau * t * (pitch + 28 * Math.exp(-t * 37))) + 1.6 * low) * contact;
      const toe = Math.max(0, t - 0.074);
      const brush = medium * friction * (t * 31 * Math.exp(-t * 22) + toe * 60 * Math.exp(-toe * 36));
      const board = 0.14 * Math.sin(tau * 2.32 * pitch * t) * contact;
      return (heel + brush + board) * Math.min(1, (0.38 - t) * 55);
    });
  }
  const steps = {
    stone: tread(94, 0.124, 34),
    wood: tread(129, 0.18, 22),
    snow: tread(76, 0.55, 33),
    rug: tread(69, 0.085, 43),
  };
  let last,
    stride = 0,
    side = 1,
    nextChime = 0,
    nextFlicker = 0,
    nextRipple = 0,
    nextWave = 0;
  function update({ position, room, view, journey, onBoat, flying, walking }) {
    const t = context.currentTime;
    const { x, y, z } = position;
    const place = room || (onBoat ? 'boat' : journey ? 'pier' : flying ? 'air' : view);
    const elapsed = last ? t - last.at : 0;
    const continuing = last && place === last.place && elapsed > 0 && elapsed < 0.48;
    const distance = continuing ? Math.hypot(x - last.x, y - last.y, z - last.z) : 0;
    const speed = continuing ? distance / elapsed : 0;
    if (!continuing) {
      stride = 0;
      nextChime = t + 7.1;
    }
    last = { x, y, z, at: t, place };
    const gusts = 0.5 + 0.29 * Math.sin(t * 0.482) + 0.21 * Math.sin(t * 0.723 + 1.7);
    const rush = flying ? Math.min(1, speed / 29) : 0;
    const sheltered = room ? 0.092 : journey && !onBoat ? 0.62 : 1;
    breeze(sheltered * (0.112 + 0.061 * gusts + 0.157 * rush), 175 + 100 * gusts + 256 * rush);
    gust(sheltered * (0.028 + 0.039 * gusts + 0.089 * rush), 630 + 145 * Math.sin(t * 0.34) + 440 * rush);

    const shore = onBoat ? 1 : Math.exp(-Math.abs(y + 23) * 0.075 - Math.max(0, Math.abs(z - 110) - 100) * 0.024);
    const swell = 0.5 + 0.29 * Math.sin(t * 1.32) + 0.21 * Math.sin(t * 0.825 + 1.5);
    const submerged = room === 'slytherin';
    lake(submerged ? 0.22 : room ? 0 : shore * (0.061 + 0.128 * swell), submerged ? 174 : 304 + swell * 396);
    if (!room && shore > 0.27 && t > nextWave) {
      play(wash, shore * (0.176 + 0.128 * swell), random() * 0.77, 0.83 + 0.265 * random());
      nextWave = t + 0.77 + Math.random() * 1.84;
    }
    if (t > nextRipple && ((!room && shore > 0.47) || submerged || room === 'potions')) {
      const low = submerged ? 0.61 : room ? 1.6 : 1;
      play(ripple, 0.018 + 0.011 * swell, random() * 0.72, low * (1 + random() * 0.29));
      if (swell > 0.56) play(ripple, 0.007, random() * 0.5, low * 1.34, 0.185);
      nextRipple = t + 1.1 + Math.random() * 2.1;
    }
    const warmth = room === 'gryffindor' ? 1 : submerged || room === 'ravenclaw' ? 0 : room ? 0.51 : journey ? 0.2 : 0;
    hearth(warmth * (0.119 + 0.016 * Math.sin(3.27 * t)), 334 + 61 * gusts);
    if (warmth && t > nextFlicker) {
      play(pop, (0.045 + Math.random() * 0.047) * warmth, 0.23 + random() * 0.19, 0.76 + 0.21 * random());
      nextFlicker = t + 0.17 + Math.random() * 0.73;
    }
    if (place === 'courtyard' && t > nextChime) {
      play(clockBell, 0.093, -0.14);
      play(clockBell, 0.021, 0.46, 0.999, 0.39);
      nextChime = t + 60;
    }
    // Accumulate the distance actually covered, so pushing against furniture,
    // looking around and moving a display model produce no footfalls.
    if (!walking || !continuing || speed > 8 || distance < 0.002) {
      stride = 0;
      return;
    }
    stride += distance;
    const stepLength = Math.min(1.92, Math.max(1.02, speed * 0.36));
    if (stride < stepLength) return;
    stride %= stepLength;
    const rug = (room === 'hall' && Math.abs(x) < 1.95) || room === 'gryffindor';
    const wood = (journey && z > 44.5) || room === 'office' || room === 'hufflepuff';
    const sound = rug ? steps.rug : wood ? steps.wood : room || journey ? steps.stone : steps.snow;
    const pitch = 1 + random() * 0.057;
    const volume = (rug ? 0.107 : journey ? 0.124 : 0.107) * (1 + random() * 0.133);
    side = -side;
    play(sound, volume, side * 0.14, pitch);
    if (room || journey)
      play(sound, volume * (room === 'hall' ? 0.29 : 0.14), -side * 0.48, pitch, room === 'hall' ? 0.109 : 0.073);
  }
  return {
    fade(audible) {
      last = null;
      master.gain.setTargetAtTime(audible ? 0.55 : 0, context.currentTime, audible ? 0.21 : 0.048);
    },
    landingBell(distance) {
      const level = 0.171 / (1 + distance / 74);
      play(boatBell, level, -0.17, 1, 0.35);
      play(boatBell, level * 0.225, 0.47, 0.997, 0.74);
    },
    update,
  };
}

export function createAmbience() {
  const button = document.querySelector('#sound-toggle');
  let context,
    sound,
    enabled = false;
  function audible() {
    return enabled && !document.hidden && context?.state === 'running';
  }
  function fade() {
    sound?.fade(enabled && !document.hidden);
  }
  button.onclick = async () => {
    try {
      context ??= new AudioContext();
      await context.resume();
      sound ??= makeSoundscape(context);
      enabled = !enabled;
      fade();
      button.textContent = enabled ? '声音：开' : '声音：关';
      button.setAttribute('aria-pressed', String(enabled));
    } catch {
      button.textContent = '声音暂不可用';
    }
  };
  document.addEventListener('visibilitychange', fade);
  return {
    update(state) {
      if (audible()) sound.update(state);
    },
    landingBell(distance) {
      if (audible()) sound.landingBell(distance);
    },
  };
}
