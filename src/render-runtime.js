import { Matrix4, UnsignedByteType } from 'three';
import { referenceImage } from './reference-images.js';
import { houses, encounters } from './houses.js';
import './scene-guide.css';

// The shorter screen edge also catches a phone held horizontally.
export function mobileRenderBudget() {
  return (
    Math.min(innerWidth, innerHeight) <= 700 ||
    (matchMedia('(pointer: coarse)').matches && Math.min(innerWidth, innerHeight) <= 1024)
  );
}

export function limitLakeReflections(landscape, compact, hdr) {
  landscape.traverse((object) => {
    if (!object.isReflector) return;
    const target = object.getRenderTarget();
    target.samples = 0;
    if (!hdr) target.texture.type = UnsignedByteType;
    const size = compact ? 384 : 768;
    target.setSize(size, size);
    const renderReflection = object.onBeforeRender;
    const lastView = new Matrix4(),
      lastLens = new Matrix4();
    let lastTime = -Infinity,
      lastLight;
    object.onBeforeRender = function (renderer, scene, camera) {
      const now = performance.now();
      const changed =
        !lastView.equals(camera.matrixWorld) ||
        !lastLens.equals(camera.projectionMatrix) ||
        lastLight !== scene.environmentIntensity;
      // Water displacement and lamp glints are shaded every frame. A fixed
      // camera only needs a fresh reflected sky and boats a few times a second.
      if (now - lastTime < (changed ? (compact ? 100 : 55) : compact ? 200 : 142)) return;
      lastTime = now;
      lastLight = scene.environmentIntensity;
      lastView.copy(camera.matrixWorld);
      lastLens.copy(camera.projectionMatrix);
      renderReflection.call(this, renderer, scene, camera);
    };
  });
}

// Different views need the entrance pins laid out again even when the camera is stationary.
export function createMarkerTracker(camera) {
  const lastPosition = camera.position.clone();
  const lastRotation = camera.quaternion.clone();
  let lastState;
  let invalidated = true;
  const invalidate = () => {
    invalidated = true;
  };
  window.addEventListener('resize', invalidate);
  document.fonts?.ready.then(invalidate);
  return (state) => {
    if (
      !invalidated &&
      lastState === state &&
      lastPosition.equals(camera.position) &&
      lastRotation.equals(camera.quaternion)
    )
      return false;
    invalidated = false;
    lastState = state;
    lastPosition.copy(camera.position);
    lastRotation.copy(camera.quaternion);
    return true;
  };
}

export function showSceneGuide() {
  const guide = document.createElement('main');
  guide.id = 'scene-guide';
  guide.innerHTML = `<h1>霍格沃茨冬日图册</h1>
    <p>当前浏览器无法开启 WebGL 2。选择地点，可以查看场景参考图。</p>
    <nav aria-label="选择图册地点"></nav>
    <figure><img alt=""><figcaption aria-live="polite"></figcaption></figure>
    <button class="retry-scene" type="button">重新尝试 3D 漫游</button>`;
  const nav = guide.querySelector('nav');
  const image = guide.querySelector('img');
  const caption = guide.querySelector('figcaption');
  const entries = [
    { name: '城堡全景', image: 'reference.png', description: '霍格沃茨冬日城堡，黑湖畔的高塔与礼堂。' },
    { name: '大礼堂', image: 'hall-reference.png', description: '悬浮烛火下，四张学院长桌沿中央通道伸向教师席。' },
    ...[...houses, ...encounters].map((place) => ({
      name: place.name,
      image: place.id + '-reference.png',
      description: place.description,
    })),
  ];
  for (const entry of entries) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = entry.name;
    button.onclick = () => {
      for (const sibling of nav.children) sibling.setAttribute('aria-pressed', String(button === sibling));
      image.src = referenceImage(entry.image);
      image.alt = entry.name + '场景参考图';
      caption.textContent = entry.description;
    };
    nav.append(button);
  }
  guide.querySelector('.retry-scene').onclick = () => location.reload();
  document.body.replaceChildren(guide);
  nav.firstElementChild.click();
}
