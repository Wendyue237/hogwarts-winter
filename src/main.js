import { createResolutionBudget } from './resolution-budget.js';
import { atStreet, createOutdoorWalk } from './walking.js';
import { detailViewport, landmarkView, createModelStage, hamlet } from './winter-gallery.js';
import { chimneySmoke } from './hogsmeade.js';
import { createSnapshot } from './snapshot.js';
import { addLakeFirs } from './lake-firs.js';
import './style.css';
import { createWinterOptics } from './winter-optics.js';
import { createSnow } from './winter-weather.js';
import { makeMap } from './grounds-labels.js';
import { frameView, cameraMove, tourStops, tourFrame, shotLength } from './winter-views.js';
import { createMarkerTracker, limitLakeReflections, mobileRenderBudget, showSceneGuide } from './render-runtime.js';
import * as T from 'three';
import { referenceImage } from './reference-images.js';
import { woodColor } from './winter-surfaces.js';
import { createWinterSky } from './winter-sky.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { createCastle, createLandscape, createBroom, catalog } from './world.js';
import { createGreatHall } from './hall.js';
import { createCommonRooms } from './common-rooms.js';
import { getHouse } from './houses.js';
import { createInteriorGuide, showBuildingEntrances } from './interior-guide.js';
import { createPortals } from './portals.js';
import { grounds, terrainHeight } from './layout.js';
import { createFlying } from './flying.js';
import { createLakeBoats } from './lake-boats.js';
import { createArrivalRoute } from './arrival-route.js';
import { createAmbience } from './ambience.js';
import { createNightLighting } from './night-lighting.js';
const $ = (s) => document.querySelector(s);
const compactGPU = mobileRenderBudget();
let renderer;
try {
  renderer = new T.WebGLRenderer({
    antialias: false,
    powerPreference: 'high-performance',
  });
} catch {
  showSceneGuide();
}
if (renderer) startWorld(renderer);

function startWorld(renderer) {
  const outdoorFogDensity = 0.00102;
  const scene = new T.Scene();
  scene.background = new T.Color(0xa7b8c7);
  scene.fog = new T.FogExp2(0x9ab3c9, outdoorFogDensity);
  const pixelBudget = compactGPU ? 1.28e6 : 3.25e6;
  const baseRatio = () =>
    Math.min(devicePixelRatio, compactGPU ? 1.8 : 1.68, Math.sqrt(pixelBudget / (innerWidth * innerHeight)));
  const renderBudget = createResolutionBudget();
  renderer.setPixelRatio(baseRatio());
  renderer.setSize(innerWidth, innerHeight);
  renderer.outputColorSpace = T.SRGBColorSpace;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  $('#scene').appendChild(renderer.domElement);
  const snapshot = createSnapshot(renderer.domElement);
  const camera = new T.PerspectiveCamera(43, innerWidth / innerHeight, 0.12, 1800);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.075;
  controls.minDistance = 3.4;
  controls.maxDistance = 1100;
  controls.maxPolarAngle = Math.PI * 0.79;
  controls.zoomSpeed = 0.83;
  // PMREM, reflection targets and post-processing must agree on renderable formats.
  const hdr =
    renderer.extensions.has('EXT_color_buffer_float') || renderer.extensions.has('EXT_color_buffer_half_float');
  const winterSky = createWinterSky(scene, hdr);
  const { sun, weights } = winterSky;
  sun.shadow.mapSize.setScalar(compactGPU ? 1536 : 4096);
  const optics = createWinterOptics(renderer, camera, winterSky, compactGPU, hdr);
  const landscape = createLandscape(scene, compactGPU);
  limitLakeReflections(landscape, compactGPU, hdr);
  const interiors = {
    draw: optics.renderRoom,
    prepare(room, id) {
      room.environment = scene.environment;
      room.environmentIntensity = id === 'ravenclaw' ? 0.32 : id === 'slytherin' ? 0.067 : 0.123;
      room.environmentRotation.copy(scene.environmentRotation);
      if (id === 'ravenclaw') {
        const sky = winterSky.dome.clone();
        room.add(sky);
        const ridge = landscape.getObjectByName('Highland ridges').clone();
        ridge.scale.set(0.107, 0.146, 0.107);
        ridge.position.y = -3.8;
        room.add(ridge);
      }
    },
  };
  const buildings = createCastle(scene);
  landscape.add(buildings.get('hogsmeade').userData.lane);
  const stage = createModelStage(scene, buildings, landscape);
  const chimneys = ['hogsmeade', 'hagrid'].map((id) => chimneySmoke(buildings.get(id), weights));
  const broom = createBroom(scene);
  const nightLighting = createNightLighting(scene);
  const lakeBoats = createLakeBoats(landscape);
  const updateLakeFirs = addLakeFirs(landscape, compactGPU);
  const snow = createSnow(scene, compactGPU, weights);
  snow.setDensity(35);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let animateWorld = !reduced,
    snowing = true,
    snowDensity = 35,
    flight = false,
    selected = null,
    isolated = false,
    transition = null,
    time = 0;
  $('#motion-toggle').checked = animateWorld;
  let activeView = 'overview',
    manuallyMoved = false;
  let outsideName = 'overview',
    outsideMoved = false;
  let inHall = false,
    hall = null,
    exteriorView = null,
    inRoom = false,
    roomId = null,
    commonRooms = null;
  for (const [i, info] of catalog.entries()) {
    const button = document.createElement('button');
    button.className = 'object-item';
    button.dataset.object = info.id;
    button.innerHTML = `<span class="number">${String(i + 1).padStart(2, '0')}</span><span>${info.name}</span>`;
    button.onclick = () => selectObject(info.id, true);
    $('#object-list').appendChild(button);
  }
  const placeMap = makeMap(camera, selectObject, showView);
  let mapView = false;
  function updateMapLabels() {
    placeMap(mapView && !inHall && !inRoom && !portals.busy && !transition && !touring);
  }
  $('#explore-mobile').onclick = () => {
    const open = document.body.classList.toggle('catalog-open');
    $('#explore-mobile').setAttribute('aria-expanded', String(open));
  };
  function markView(view) {
    walk.enable(view);
    activeView = view;
    manuallyMoved = false;
    document.body.classList.toggle('pitch-view', view === 'pitch');
    mapView = view === 'map';
    document.body.classList.toggle('map-view', mapView);
    document.querySelectorAll('[data-view]').forEach((b) => {
      b.classList.toggle('active', b.dataset.view === view);
      b.setAttribute('aria-pressed', String(b.dataset.view === view));
    });
  }
  function setLens(fov) {
    if (camera.fov === fov) return;
    camera.fov = fov;
    camera.updateProjectionMatrix();
  }
  let touring = false,
    shotTime = 0;
  const fade = $('#view-fade');
  const tourButton = $('#tour-toggle');
  function finishMove() {
    transition = null;
    fade.style.opacity = '0';
    document.body.classList.remove('changing-view');
  }
  function travel(pos, target, duration = 1.6, fov = 43) {
    // Dispose of OrbitControls' residual momentum before the camera takes over.
    controls.enableDamping = false;
    controls.update();
    controls.enableDamping = true;
    transition = cameraMove(camera.position, controls.target, camera.fov, pos, target, fov, duration, reduced);
    document.body.classList.add('changing-view');
    $('#hover-label').style.display = 'none';
  }
  function placeCamera(v) {
    camera.position.set(...v.position);
    controls.target.set(...v.target);
    setLens(v.fov);
  }
  function visitView(name, instant = false) {
    const v = frameView(name, camera.aspect);
    if (instant) {
      finishMove();
      placeCamera(v);
      controls.update();
    } else travel(v.position, v.target, touring ? 3.4 : 1.86, v.fov);
  }
  function setTour(value) {
    if (touring === value) return;
    touring = value;
    shotTime = 0;
    tourButton.setAttribute('aria-pressed', String(value));
    tourButton.title = value ? '暂停漫游' : '自动漫游';
    tourButton.querySelector('span').textContent = value ? '暂停' : '漫游';
    document.body.classList.toggle('touring', value);
    if (value) {
      const name = tourStops.includes(activeView) ? activeView : 'overview';
      showView(name, true);
    } else {
      if (transition) finishMove();
      updateMapLabels();
    }
  }
  function showView(name, auto = false) {
    if (flying.active || portals.busy || inHall || inRoom || arrival.active) return;
    if (!auto) setTour(false);
    clearSelection();
    flight = name === 'flight' && !auto && !reduced;
    markView(name);
    if (auto) shotTime = 0;
    const v = frameView(name, camera.aspect);
    const sameShot =
      Math.hypot(...v.position.map((x, i) => x - camera.position.getComponent(i))) < 0.1 &&
      Math.hypot(...v.target.map((x, i) => x - controls.target.getComponent(i))) < 0.1;
    visitView(name, auto && sameShot);
  }
  function updateTour(dt) {
    if (document.querySelector('dialog[open]') || !$('#atlas-panel').hidden) return;
    shotTime += dt;
    const progress = Math.min(shotTime / shotLength(activeView), 1);
    if (!reduced) placeCamera(tourFrame(activeView, camera.aspect, progress));
    if (progress >= 1) showView(tourStops[(tourStops.indexOf(activeView) + 1) % tourStops.length], true);
  }
  tourButton.onclick = () => setTour(!touring);
  $('.brand').onclick = home;

  let detailOrigin = null;
  function restoreWorld() {
    if (isolated) {
      stage.hide();
      winterSky.dome.visible = true;
      isolated = false;
      for (const root of buildings.values()) root.visible = true;
      landscape.visible = true;
      broom.visible = true;
      snow.setDensity(snowing ? snowDensity : 0);
      controls.maxPolarAngle = Math.PI * 0.79;
      controls.minDistance = 3.4;
      controls.enablePan = true;
      applyLight();
    }
    document.body.classList.remove('inspecting');
    $('#return-btn').hidden = true;
    $('#inspect-btn').innerHTML = '单体鉴赏 <span>↗</span>';
  }
  function clearSelection() {
    if (!selected) return;
    document.body.classList.remove('reading-detail');
    restoreWorld();
    selected = null;
    camera.clearViewOffset();
    $('#detail').hidden = true;
    document.querySelectorAll('[data-object]').forEach((b) => b.classList.remove('active'));
  }
  function home() {
    if (flying.active) {
      flying.stop();
      return;
    }
    if (portals.busy || arrival.active) return;
    if (inRoom) {
      leaveRoom();
      return;
    }
    if (inHall) {
      leaveHall();
      return;
    }
    showView('overview');
  }
  function focusObject(instant = false) {
    const area = detailViewport(camera, $('#detail'));
    const v = isolated ? stage.display(selected, area) : landmarkView(selected, area);
    if (isolated) {
      controls.maxPolarAngle = Math.PI * 0.493;
      controls.minDistance = v.radius * 0.18;
      controls.enablePan = false;
    }
    if (instant) {
      finishMove();
      placeCamera(v);
      controls.update();
    } else travel(v.position, v.target, 1.33, v.fov);
  }
  function selectObject(id, focus = true) {
    const root = buildings.get(id);
    if (!root || arrival.active || inHall || inRoom || portals.busy || flying.active) return;
    setTour(false);
    if (!selected) {
      detailOrigin = {
        position: camera.position.toArray(),
        target: controls.target.toArray(),
        fov: camera.fov,
        name: activeView,
        manual: manuallyMoved,
        flight,
        aspect: camera.aspect,
      };
    }
    const fromStage = isolated;
    restoreWorld();
    selected = id;
    flight = false;
    markView('');
    document.body.classList.add('reading-detail');
    document.body.classList.remove('catalog-open');
    $('#explore-mobile').setAttribute('aria-expanded', 'false');
    const info = root.userData.info;
    $('#detail').hidden = false;
    $('#detail').scrollTop = 0;
    showBuildingEntrances(id);
    $('#detail-view-pitch').hidden = id !== 'quidditch';
    $('#environment').hidden = true;
    $('#environment-btn').setAttribute('aria-expanded', 'false');
    $('#detail-category').textContent = info.category;
    $('#detail-title').textContent = info.name;
    $('#detail-en').textContent = info.en;
    $('#detail-desc').textContent = info.desc;
    $('#detail-meta').innerHTML = `<dt>主要材质</dt><dd>${info.material}</dd><dt>建筑细节</dt><dd>${info.feature}</dd>`;
    document.querySelectorAll('[data-object]').forEach((b) => b.classList.toggle('active', b.dataset.object === id));
    if (focus) focusObject(fromStage);
  }
  function closeDetail() {
    clearSelection();
    if (!detailOrigin) {
      home();
      return;
    }
    const v = detailOrigin;
    markView(v.name);
    manuallyMoved = v.manual;
    flight = v.flight;
    if (!v.manual && !v.flight && tourStops.includes(v.name)) visitView(v.name);
    else travel(v.position, v.target, 1.36, v.fov);
    detailOrigin = null;
  }
  function stopInspection() {
    restoreWorld();
    if (selected) focusObject(true);
  }
  $('#inspect-btn').onclick = () => {
    if (!selected) return;
    if (isolated) {
      stopInspection();
      return;
    }
    isolated = true;
    document.body.classList.add('inspecting');
    landscape.visible = false;
    broom.visible = false;
    winterSky.dome.visible = false;
    snow.setDensity(0);
    applyLight();
    $('#return-btn').hidden = false;
    $('#inspect-btn').textContent = '退出单体鉴赏';
    focusObject(true);
  };
  $('#return-btn').onclick = closeDetail;
  $('#close-detail').onclick = closeDetail;
  document.querySelectorAll('[data-view]').forEach((b) => (b.onclick = () => showView(b.dataset.view)));
  $('#reset-btn').onclick = home;
  function activateHall() {
    if (inHall) return;
    clearSelection();
    flight = false;
    transition = null;
    controls.enabled = false;
    inHall = true;
    if (!hall) hall = createGreatHall(renderer, renderer.domElement, leaveHall, interiors);
    hall.activate();
    $('#scene').setAttribute('aria-label', '可自由漫游的霍格沃茨大礼堂');
    document.body.classList.add('inside-hall');
    $('#hall-ui').hidden = false;
    $('#environment').hidden = true;
    $('#environment-btn').setAttribute('aria-expanded', 'false');
    $('#hover-label').style.display = 'none';
    $('.brand small').textContent = 'A MAGICAL FEAST';
    $('#hall-animation').textContent = animateWorld ? '暂停魔法' : '继续魔法';
    $('#hall-animation').setAttribute('aria-pressed', String(animateWorld));
    renderer.domElement.style.cursor = 'grab';
  }
  function deactivateHall() {
    if (!inHall) return;
    hall.deactivate();
    inHall = false;
    controls.enabled = true;
    $('#scene').setAttribute('aria-label', '可交互的三维霍格沃茨雪景');
    camera.position.copy(exteriorView.position);
    controls.target.copy(exteriorView.target);
    renderer.toneMappingExposure = exteriorView.exposure;
    controls.update();
    document.body.classList.remove('inside-hall');
    $('#hall-ui').hidden = true;
    $('.brand small').textContent = 'HOGWARTS IN WINTER';
    markView(outsideName);
    manuallyMoved = outsideMoved;
  }
  $('#detail-view-pitch').onclick = () => {
    clearSelection();
    flight = false;
    markView('pitch');
    const [x, y, z] = grounds.quidditch;
    travel([x + 8, y + 13, z - 19], [x - 5, y + 10.4, z + 14], 2.2, innerWidth < 620 ? 63 : 52);
  };
  $('#hall-animation').onclick = () => {
    animateWorld = !animateWorld;
    $('#motion-toggle').checked = animateWorld;
    $('#hall-animation').textContent = animateWorld ? '暂停魔法' : '继续魔法';
    $('#hall-animation').setAttribute('aria-pressed', String(animateWorld));
  };
  function activateRoom(id) {
    clearSelection();
    flight = false;
    transition = null;
    controls.enabled = false;
    if (!commonRooms) commonRooms = createCommonRooms(renderer, renderer.domElement, interiors);
    commonRooms.activate(id);
    inRoom = true;
    roomId = id;
    const house = getHouse(id);
    document.body.classList.add('inside-room');
    document.body.dataset.house = id;
    document.body.style.setProperty('--room-accent', house.accent);
    $('#room-ui').hidden = false;
    $('#environment').hidden = true;
    $('#environment-btn').setAttribute('aria-expanded', 'false');
    $('#hover-label').style.display = 'none';
    $('#room-name').textContent = house.name;
    $('#room-location').textContent = house.location;
    $('#room-subtitle').textContent = house.subtitle;
    $('.brand small').textContent = house.english + (house.source ? ' COMMON ROOM' : '');
    $('#scene').setAttribute('aria-label', house.name + '，支持自由漫游');
    $('#room-animation').textContent = animateWorld ? '暂停氛围' : '继续氛围';
    $('#room-animation').setAttribute('aria-pressed', String(animateWorld));
    renderer.domElement.style.cursor = 'grab';
  }
  function deactivateRoom() {
    if (!inRoom) return;
    commonRooms.deactivate();
    inRoom = false;
    roomId = null;
    controls.enabled = true;
    camera.position.copy(exteriorView.position);
    controls.target.copy(exteriorView.target);
    renderer.toneMappingExposure = exteriorView.exposure;
    controls.update();
    document.body.classList.remove('inside-room');
    delete document.body.dataset.house;
    $('#room-ui').hidden = true;
    $('.brand small').textContent = 'HOGWARTS IN WINTER';
    $('#scene').setAttribute('aria-label', '可交互的三维霍格沃茨雪景');
    markView(outsideName);
    manuallyMoved = outsideMoved;
  }
  const portals = createPortals({
    camera,
    controls,
    reduced,
    isInside: () => inHall || inRoom,
    onStart: () => {
      setTour(false);
      let returnView;
      if (!inHall && !inRoom) {
        const origin = selected && detailOrigin;
        outsideName = origin ? origin.name : activeView;
        outsideMoved = origin ? origin.manual : manuallyMoved;
        if (origin) {
          returnView = {
            position: new T.Vector3(...origin.position),
            target: new T.Vector3(...origin.target),
            fov: origin.fov,
            aspect: origin.aspect,
          };
        }
        exteriorView = {
          position: camera.position.clone(),
          target: controls.target.clone(),
          exposure: renderer.toneMappingExposure,
        };
      }
      flight = false;
      finishMove();
      $('#environment').hidden = true;
      $('#hover-label').style.display = 'none';
      return returnView;
    },
    onReturned: reframeAfterResize,
    onEnter: (id) => (id === 'hall' ? activateHall() : activateRoom(id)),
    onLeave: () => {
      if (inHall) deactivateHall();
      if (inRoom) deactivateRoom();
      controls.enabled = false;
    },
  });
  createInteriorGuide({
    busy: () => portals.busy || flying.active || arrival.active,
    current: () => (inHall ? 'hall' : roomId),
    pause() {
      setTour(false);
      $('#hover-label').style.display = 'none';
      $('#environment').hidden = true;
      $('#environment-btn').setAttribute('aria-expanded', 'false');
    },
    enter: (id) => portals.go(id),
  });
  function leaveHall() {
    portals.exit();
  }
  function leaveRoom() {
    portals.exit();
  }
  $('#room-exit').onclick = leaveRoom;
  $('#room-animation').onclick = () => {
    animateWorld = !animateWorld;
    $('#motion-toggle').checked = animateWorld;
    $('#room-animation').textContent = animateWorld ? '暂停氛围' : '继续氛围';
    $('#room-animation').setAttribute('aria-pressed', String(animateWorld));
  };
  $('#environment-btn').onclick = () => {
    if (selected) closeDetail();
    const open = $('#environment').hidden;
    $('#environment').hidden = !open;
    $('#environment-btn').setAttribute('aria-expanded', String(open));
  };
  $('#close-environment').onclick = () => {
    $('#environment').hidden = true;
    $('#environment-btn').setAttribute('aria-expanded', 'false');
  };
  function setSnow(value) {
    if (value && !snowDensity) {
      snowDensity = 35;
      $('#snow-density').value = snowDensity;
      $('#snow-value').textContent = snowDensity + '%';
    }
    snowing = value;
    snow.setDensity(value && !isolated ? snowDensity : 0);
    $('#snow-btn span').textContent = value ? '飘雪中' : '飘雪关闭';
    $('#snow-btn').setAttribute('aria-pressed', String(value));
  }
  $('#snow-btn').onclick = () => setSnow(!snowing);
  $('#snow-density').oninput = (e) => {
    snowDensity = Number(e.target.value);
    $('#snow-value').textContent = snowDensity + '%';
    setSnow(snowDensity > 0);
  };
  $('#motion-toggle').onchange = (e) => {
    animateWorld = e.target.checked;
  };
  const glass = [];
  for (const root of buildings.values())
    root.traverse((o) => {
      if (o.userData.originalEmissive?.getHex() === 0xe6b477) glass.push(o);
    });
  let lightMode = 'day';
  function applyLight() {
    const { x, y, z } = weights;
    scene.fog.density = (isolated ? 0.00046 : outdoorFogDensity) * (x + 1.23 * y + 1.39 * z);
    renderer.toneMappingExposure = 0.96 * x + 1.01 * y + 1.06 * z;
    landscape.userData.lake.setLight(weights, winterSky.direction);
    lakeBoats.setLight(weights);
    for (const o of glass) {
      o.userData.originalIntensity = (1.39 * x + 3.41 * y + 2.85 * z) * (o.material.userData.transmission ?? 1);
      o.material.emissiveIntensity = o.userData.originalIntensity;
    }
  }
  function setLight(mode, instant = false) {
    lightMode = mode;
    winterSky.setMode(mode, instant || reduced);
    applyLight();
    document.querySelectorAll('[data-light]').forEach((b) => {
      const active = b.dataset.light === mode;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', String(active));
    });
  }
  setLight('day', true);
  document.querySelectorAll('[data-light]').forEach((b) => (b.onclick = () => setLight(b.dataset.light)));
  function referenceInfo() {
    if (inRoom) {
      const room = getHouse(roomId);
      return [roomId + '-reference.png', room.name, room.location + '。' + room.description];
    }
    if (inHall) return ['hall-reference.png', '大礼堂', '沿长桌之间的红毯前行，可以看见彩绘高窗、浮空烛火和教师席。'];
    if (hamlet.includes(selected) || activeView === 'village')
      return [
        'hogsmeade-reference.png',
        '霍格莫德',
        '沿积雪的石板街探索商店和酒馆。街巷的走向与部分建筑背面由模型补全。',
      ];
    if (activeView === 'pitch' || selected === 'quidditch')
      return [
        'quidditch-reference.png',
        '魁地奇球场',
        '球场保留了十二座观赛亭、学院棋盘格布幔和两端各三枚高低错落的球环。',
      ];
    if (selected === 'hagrid')
      return ['hagrid-blueprint.png', '海格小屋', '石墙托起层叠的圆锥屋顶。小屋背靠森林，门前有菜园和石板小路。'];
    if (selected) return ['castle-blueprint.png', '城堡建筑', '尖塔的窗列、檐口、老虎窗和回廊依照参考图的比例搭建。'];
    return [
      'reference.png',
      '冬日城堡',
      '城堡的尖塔群、冷灰石墙和覆雪屋顶取自这幅冬景。背面和被遮挡的部分按漫游路线补全。',
    ];
  }
  $('#reference-btn').onclick = () => {
    const [image, title, description] = referenceInfo();
    const img = $('#reference-dialog img');
    img.src = referenceImage(image);
    img.alt = title + '参考图';
    $('#reference-dialog h2').textContent = img.alt;
    $('#reference-dialog p').textContent = description;
    $('#reference-dialog').showModal();
  };
  $('#close-reference').onclick = () => $('#reference-dialog').close();
  $('#reference-dialog').onclick = (e) => {
    if (e.target === $('#reference-dialog')) $('#reference-dialog').close();
  };
  $('#fullscreen-btn').onclick = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      $('.controls-hint').textContent = '此浏览器不支持全屏，仍可拖动探索';
    }
  };
  document.addEventListener('fullscreenchange', () => {
    const name = document.fullscreenElement ? '退出全屏' : '进入全屏';
    $('#fullscreen-btn').setAttribute('aria-label', name);
    $('#fullscreen-btn').title = name + '（F）';
  });
  const flying = createFlying({
    scene,
    camera,
    controls,
    canvas: renderer.domElement,
    buildings,
    onStart: () => {
      setTour(false);
      flight = false;
      finishMove();
      if (selected && detailOrigin) {
        const origin = detailOrigin;
        clearSelection();
        markView(origin.name);
        manuallyMoved = origin.manual;
        placeCamera(origin);
        controls.update();
        detailOrigin = null;
      }
    },
    onExit: (aspect) => {
      reframeAfterResize(aspect);
      controls.update();
    },
  });
  $('#first-flight-btn').onclick = () => {
    if (!inHall && !inRoom && !portals.busy) flying.start(selected || activeView);
  };
  const ambience = createAmbience();
  let arrivalLight = 'day',
    arrivalView = 'overview',
    arrivalMoved = false;
  function backFromBoat(aspect) {
    markView(arrivalView);
    manuallyMoved = arrivalMoved;
    setLight(arrivalLight);
    reframeAfterResize(aspect);
  }
  const arrival = createArrivalRoute({
    camera,
    controls,
    scene,
    timber: woodColor,
    reduced,
    onStart: () => {
      setTour(false);
      arrivalLight = lightMode;
      arrivalView = activeView;
      arrivalMoved = manuallyMoved;
      clearSelection();
      flight = false;
      finishMove();
      markView('');
      setLight('night', true);
      $('#environment').hidden = true;
    },
    onSignal: (distance) => ambience.landingBell(distance),
    onFinish: (saved) => portals.go('hall', { ...saved, onReturn: backFromBoat }),
    onCancel: backFromBoat,
  });
  $('#arrival-start').onclick = () => {
    if (!inHall && !inRoom && !portals.busy && !flying.active) arrival.start();
  };
  const canvas = renderer.domElement;
  const pointer = new T.Vector2(),
    ray = new T.Raycaster();
  const hover = $('#hover-label');
  const available = () => !inRoom && !inHall && !portals.busy && !flying.active && !arrival.active;
  const canWalk = () =>
    available() &&
    !selected &&
    !transition &&
    !document.querySelector('dialog[open]') &&
    $('#environment').hidden &&
    $('#atlas-panel').hidden;
  function takeOver() {
    setTour(false);
    if (transition) finishMove();
    if (flight) {
      flight = false;
      markView('');
    }
    manuallyMoved = true;
  }
  const walk = createOutdoorWalk({ camera, controls, canvas, canMove: canWalk, takeOver, setLens });
  const hitRoots = new Map();
  for (const [id, root] of buildings) {
    root.updateWorldMatrix(true, true);
    const box = new T.Box3().setFromObject(root);
    hitRoots.set(id, { root, box });
  }
  function hit(x, y) {
    pointer.set((x / innerWidth) * 2 - 1, (-y / innerHeight) * 2 + 1);
    ray.setFromCamera(pointer, camera);
    const candidates = [];
    for (const { root, box } of hitRoots.values()) {
      if (root.visible && ray.ray.intersectsBox(box)) candidates.push(root);
    }
    const first = ray.intersectObjects(candidates, true)[0];
    if (!first) return null;
    let o = first.object;
    while (o.parent && o.parent !== scene) o = o.parent;
    return o.userData.info?.id;
  }
  let down = null,
    hoverRequest = null;
  const contacts = new Set();
  function resetPointer() {
    contacts.clear();
    down = null;
    hoverRequest = null;
    hover.style.display = 'none';
  }
  canvas.addEventListener('pointerdown', (e) => {
    if (!available()) return;
    contacts.add(e.pointerId);
    down = contacts.size === 1 && e.button === 0 ? { x: e.clientX, y: e.clientY, pointer: e.pointerId } : null;
    hover.style.display = 'none';
    hoverRequest = null;
    // A tap on a building does not make a preset camera a manual view.
    // Preserve automatic framing when a side panel narrows the viewport.
    if (touring || flight || transition || contacts.size > 1 || e.button !== 0) takeOver();
  });
  canvas.addEventListener('pointerup', (e) => {
    contacts.delete(e.pointerId);
    if (
      available() &&
      !isolated &&
      !document.body.classList.contains('hidden-hud') &&
      down?.pointer === e.pointerId &&
      Math.hypot(e.clientX - down.x, e.clientY - down.y) < 5
    ) {
      const id = hit(e.clientX, e.clientY);
      if (id && id !== selected) selectObject(id, true);
    }
    down = null;
  });
  canvas.addEventListener('pointermove', (e) => {
    if (down && Math.hypot(e.clientX - down.x, e.clientY - down.y) >= 5) {
      takeOver();
      down = null;
    }
    if (
      !available() ||
      isolated ||
      contacts.size ||
      touring ||
      transition ||
      document.body.classList.contains('hidden-hud') ||
      e.pointerType === 'touch'
    ) {
      hover.style.display = 'none';
      hoverRequest = null;
      return;
    }
    hoverRequest = { x: e.clientX, y: e.clientY };
  });
  let hoverAfter = 0;
  function updateHover(now) {
    if (!hoverRequest || now < hoverAfter) return;
    const { x, y } = hoverRequest;
    hoverRequest = null;
    hoverAfter = now + 57;
    const id = hit(x, y);
    canvas.style.cursor = id ? 'pointer' : 'grab';
    hover.style.display = id ? 'block' : 'none';
    if (id) {
      hover.textContent = buildings.get(id).userData.info.name + ' · 点击探索';
      hover.style.left = Math.min(x + 16, innerWidth - hover.offsetWidth - 11) + 'px';
      hover.style.top = Math.min(y + 16, innerHeight - hover.offsetHeight - 11) + 'px';
    }
  }
  canvas.addEventListener('pointerleave', resetPointer);
  canvas.addEventListener('pointercancel', resetPointer);
  window.addEventListener('blur', resetPointer);
  canvas.addEventListener(
    'wheel',
    () => {
      if (available()) takeOver();
    },
    { passive: true }
  );
  addEventListener('keydown', (e) => {
    if (e.defaultPrevented || flying.active || arrival.active || document.querySelector('dialog[open]')) return;
    if (e.key === 'Escape' && touring) {
      setTour(false);
      return;
    }
    if (e.key === 'Escape') {
      if (inRoom && !$('#room-item').hidden) {
        $('#room-item-close').click();
        return;
      }
      if (inHall && !$('#hall-object-info').hidden) {
        $('#hall-info-close').click();
        return;
      }
      if (!$('#environment').hidden) {
        $('#close-environment').click();
        return;
      }
      if (isolated) {
        stopInspection();
        return;
      }
      if (selected) {
        closeDetail();
        return;
      }
      home();
    }
    if (
      !portals.busy &&
      !e.ctrlKey &&
      !e.metaKey &&
      !e.altKey &&
      e.code === 'KeyR' &&
      !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)
    ) {
      if (inRoom) commonRooms.reset();
      else if (inHall) hall.reset();
      else home();
    }
  });
  function reframeAfterResize(previousAspect) {
    if (!manuallyMoved && tourStops.includes(activeView) && camera.aspect !== previousAspect) {
      placeCamera(frameView(activeView, camera.aspect));
      controls.update();
    }
  }
  function resizeBuffers() {
    renderer.setPixelRatio(baseRatio() * renderBudget.scale);
    renderer.setSize(innerWidth, innerHeight);
    optics.resize();
    if (hall) hall.resize();
    if (commonRooms) commonRooms.resize();
  }
  addEventListener('resize', () => {
    renderBudget.reset();
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    resizeBuffers();
    if (flying.active) setLens(camera.aspect < 0.88 ? 69 : 57);
    else if (selected) focusObject(true);
    else if (
      tourStops.includes(activeView) &&
      !manuallyMoved &&
      !inRoom &&
      !inHall &&
      !arrival.active &&
      !portals.busy &&
      !flying.active &&
      !flight
    )
      visitView(activeView, true);
  });
  let prev = null;
  let started = false;
  let renderStats;
  let lastShadowIsolation = null;
  let lastShadowLight = null;
  let nextSoundUpdate = 0;
  const frameDurations = [];
  const markersChanged = createMarkerTracker(camera);

  const orbitOffset = new T.Vector3();
  const verticalAxis = new T.Vector3(0, 1, 0);

  function updateOutdoorAnimation(dt) {
    if (landscape.visible) {
      lakeBoats.update(time);
      landscape.userData.lake.update(time);
    }
    const court = buildings.get('courtyard');
    if (court.visible) court.userData.animate(time);
    const pitch = buildings.get('quidditch');
    if (pitch.visible) pitch.userData.update(time);
    if (broom.visible) {
      broom.position.set(Math.sin(time * 0.13) * 30, 33 + Math.sin(time * 0.25) * 4, Math.cos(time * 0.13) * 23);
      broom.rotation.y = -time * 0.13;
      broom.rotation.z = Math.sin(time * 0.4) * 0.08;
    }
  }

  function frame(now) {
    requestAnimationFrame(frame);
    if (document.hidden) {
      prev = null;
      return;
    }
    const elapsed = prev === null ? 0 : now - prev;
    prev = now;
    const dt = Math.min(elapsed / 1000, 0.05);
    if (elapsed > 0) {
      frameDurations.push(elapsed);
      if (frameDurations.length > 60) frameDurations.shift();
    }
    if (!started || portals.busy || transition || document.querySelector('dialog[open]')) renderBudget.reset();
    else if (renderBudget.observe(elapsed)) resizeBuffers();
    if (arrival.active) arrival.update(dt);
    if (now >= nextSoundUpdate) {
      const inside = inHall || inRoom;
      const listener = inHall ? hall : inRoom ? commonRooms : null;
      ambience.update({
        position: listener?.position ?? camera.position,
        room: inHall ? 'hall' : roomId,
        view: activeView,
        journey: arrival.active,
        onBoat: arrival.onBoat,
        flying: flying.active,
        walking:
          !portals.busy &&
          (inside
            ? listener.arrived
            : arrival.active
              ? !arrival.onBoat && !reduced
              : !touring && atStreet(activeView) && canWalk()),
      });
      nextSoundUpdate = now + 100;
    }

    if (portals.busy) {
      portals.update(dt);
      updateMapLabels();
    }
    if (inRoom) {
      renderStats = commonRooms.render(dt, animateWorld);
      snapshot.save();
      return;
    }
    if (inHall) {
      renderStats = hall.render(dt, animateWorld);
      snapshot.save();
      return;
    }

    if (selected && camera.view) {
      const frameForPanel = !snapshot.pending && !document.body.classList.contains('hidden-hud');
      if (camera.view.enabled !== frameForPanel) {
        camera.view.enabled = frameForPanel;
        camera.updateProjectionMatrix();
      }
    }
    if (animateWorld) {
      time += dt;
      updateOutdoorAnimation(dt);
    }
    if (winterSky.update(Math.min(0.15, elapsed / 1000), time)) applyLight();
    // The architecture and terrain are static. Only camera-independent light
    // changes and isolation require a fresh 4k map. Boats receive shadows.
    if (lastShadowLight !== lightMode || lastShadowIsolation !== isolated || !sun.shadow.map) {
      sun.shadow.needsUpdate = true;
      lastShadowLight = lightMode;
      lastShadowIsolation = isolated;
    }
    if (flying.active) {
      flying.update(dt, animateWorld);
    } else {
      if (transition) {
        const step = transition(dt);
        setLens(step.fov);
        fade.style.opacity = String(step.opacity);
        if (step.complete) finishMove();
      } else if (touring) {
        updateTour(dt);
      } else if (flight) {
        orbitOffset
          .copy(camera.position)
          .sub(controls.target)
          .applyAxisAngle(verticalAxis, dt * 0.075);
        camera.position.copy(controls.target).add(orbitOffset);
      }
      if (!portals.busy && !arrival.active) {
        walk.update(dt);
        controls.update();
        if (!isolated && manuallyMoved) {
          const { x, y, z } = camera.position;
          const ground = Math.max(-24.25, terrainHeight(x, z) + 0.84);
          if (y < ground) {
            camera.position.y = ground;
            camera.lookAt(controls.target);
          }
        }
      }
    }
    if (
      !flying.active &&
      !arrival.active &&
      !portals.busy &&
      markersChanged(
        [mapView, touring, !!transition, camera.fov].join('/') +
          '|' +
          isolated +
          '|' +
          document.querySelector('#castle-portals').hidden
      )
    ) {
      camera.updateMatrixWorld();
      portals.update(0);
      updateMapLabels();
    }
    if (available()) updateHover(now);
    nightLighting.update(time, isolated, weights, camera, renderer, arrival.active && !arrival.onBoat);
    winterSky.focusShadows(camera.position);
    snow.update(camera, time, renderer);
    updateLakeFirs(camera, time);
    for (const smoke of chimneys)
      smoke(time, camera.position, (renderer.domElement.height * 0.5) / Math.tan((camera.fov * Math.PI) / 360));
    const depthOfField =
      isolated || arrival.active || flying.active || portals.busy
        ? 0
        : T.MathUtils.smoothstep(camera.position.distanceTo(controls.target), 48, 160);
    renderStats = optics.render(scene, time, isolated, depthOfField);
    snapshot.save();

    if (!started) {
      started = true;
      $('#loading').style.opacity = 0;
      setTimeout(() => ($('#loading').hidden = true), 850);
    }
  }
  document.addEventListener('visibilitychange', () => {
    prev = null;
  });
  visitView('overview', true);
  winterSky.ready.then(() => requestAnimationFrame(frame));
  renderer.domElement.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
    $('#loading').hidden = false;
    $('#loading').style.opacity = 1;
    $('#loading p').textContent = '正在恢复画面';
    $('#loading span').textContent = '图形连接中断，稍后将重新进入城堡';
  });
  renderer.domElement.addEventListener('webglcontextrestored', () => location.reload());
  // Read-only scene diagnostics used to verify selectable models and rendering health.
  window.sceneDiagnostics = () => ({
    inHall,
    inRoom,
    roomId,
    models: [...buildings.keys()],
    selected,
    isolated,
    snowing,
    snowDensity,
    animateWorld,
    flight,
    touring,
    moving: !!transition,
    boat: arrival.active,
    flying: flying.active,
    camera: camera.position.toArray(),
    target: controls.target.toArray(),
    drawCalls: renderStats?.drawCalls ?? renderer.info.render.calls,
    triangles: renderStats?.triangles ?? renderer.info.render.triangles,
    lightMode,
    programs: renderer.info.programs.length,
    weights: weights.toArray(),
    hdr: optics.hdr,
    ratio: renderer.getPixelRatio(),
    view: activeView,
    fov: camera.fov,
    fps: frameDurations.length
      ? Math.round((1000 * frameDurations.length) / frameDurations.reduce((sum, ms) => sum + ms, 0))
      : 0,
    visibleModels: [...buildings].filter(([, g]) => g.visible).map(([id]) => id),
  });
}
