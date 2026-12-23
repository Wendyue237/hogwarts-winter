const byId = (id) => document.getElementById(id);
const atlasPanel = byId('atlas-panel');
if (atlasPanel) initializeAtlas(atlasPanel);

function initializeAtlas(atlas) {
  const body = document.body;
  const toggle = byId('atlas-toggle');
  const restore = byId('hud-restore');
  const views = Array.from(atlas.querySelectorAll('[data-view]'));
  const sceneTitles = {
    overview: ['冬日城堡', 'The castle'],
    lakeside: ['黑湖之畔', 'The Black Lake'],
    map: ['校园地图', 'The grounds'],
    courtyard: ['钟楼庭院', 'The courtyard'],
    village: ['霍格莫德', 'Hogsmeade'],
    flight: ['群塔飞览', 'Above the spires'],
  };
  const inside = () => body.matches('.inside-hall, .inside-room');
  const special = () => body.matches('.in-passage, .first-flight, .arrival-active');

  function setAtlas(open, focus = false) {
    atlas.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    if (!open) {
      body.classList.remove('catalog-open');
      byId('explore-mobile').setAttribute('aria-expanded', 'false');
    }
    if (focus) (open ? byId('atlas-close') : toggle).focus({ preventScroll: true });
  }

  let revealTimer;
  // A touch on an empty part of the screen always brings the eye back.
  function revealEye() {
    if (restore.hidden) return;
    restore.classList.add('shown');
    clearTimeout(revealTimer);
    revealTimer = setTimeout(() => restore.classList.remove('shown'), 2000);
  }
  document.addEventListener('pointermove', revealEye, { passive: true });
  document.addEventListener('pointerdown', revealEye, { passive: true });
  function setHidden(hidden) {
    body.classList.toggle('hidden-hud', hidden);
    restore.hidden = !hidden;
    setAtlas(false);
    if (hidden) {
      document.activeElement?.blur();
      revealEye();
    } else restore.classList.remove('shown');
  }

  toggle.addEventListener('click', () => setAtlas(atlas.hidden, true));
  byId('atlas-close').addEventListener('click', () => setAtlas(false, true));
  byId('hud-hide').addEventListener('click', () => setHidden(true));
  restore.addEventListener('click', () => setHidden(false));

  atlas.addEventListener('click', (event) => {
    const control = event.target.closest('button');
    if (
      !control ||
      ['atlas-close', 'explore-mobile', 'sound-toggle', 'snow-btn', 'fullscreen-btn'].includes(control.id)
    )
      return;
    if (atlas.hidden) return;
    setAtlas(false);
    if (control.id === 'environment-btn') byId('close-environment').focus();
    else if (!document.querySelector('dialog[open]') && !special()) toggle.focus({ preventScroll: true });
  });
  document.addEventListener('pointerdown', (event) => {
    if (!atlas.hidden && !atlas.contains(event.target) && !toggle.contains(event.target)) setAtlas(false);
  });

  let lastView = 0;
  function updateView() {
    const active = views.findIndex((button) => button.classList.contains('active'));
    if (active >= 0) lastView = active;
    const [title, english] = body.classList.contains('pitch-view')
      ? ['魁地奇球场', 'The pitch']
      : active >= 0
        ? sceneTitles[views[active].dataset.view]
        : ['自由探索', 'The grounds'];
    const map = views[active]?.dataset.view === 'map';
    const flight = views[active]?.dataset.view === 'flight';
    const touch = matchMedia('(pointer:coarse)').matches;
    const street = ['village', 'courtyard'].includes(views[active]?.dataset.view);
    document.querySelector('.controls-hint').textContent = map
      ? '点击地名探索 · 滚轮或双指缩放'
      : flight
        ? '拖动接管视角 · 点击建筑探索'
        : street
          ? touch
            ? '拖动环顾 · 方向键步行'
            : '拖动环顾 · WASD 步行 · 点击建筑探索'
          : active < 0
            ? '拖动环顾 · 点击建筑探索'
            : '拖动环顾 · 点击光点进入';
    byId('view-title').textContent = title;
    byId('view-en').textContent = english;
    byId('view-count').textContent = lastView + 1 + ' / ' + views.length;
  }
  const viewChange = new MutationObserver(updateView);
  views.forEach((button) => viewChange.observe(button, { attributes: true, attributeFilter: ['class'] }));
  let pitch = false;
  new MutationObserver(() => {
    const next = body.classList.contains('pitch-view');
    if (pitch !== next) {
      pitch = next;
      updateView();
    }
  }).observe(body, { attributes: true, attributeFilter: ['class'] });
  function step(direction) {
    views[(lastView + direction + views.length) % views.length].click();
  }
  byId('view-previous').addEventListener('click', () => step(-1));
  byId('view-next').addEventListener('click', () => step(1));
  updateView();

  document.addEventListener(
    'keydown',
    (event) => {
      if (
        !atlas.isConnected ||
        !(event.target instanceof Element) ||
        event.defaultPrevented ||
        event.isComposing ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        document.querySelector('dialog[open]') ||
        event.target.closest('input, textarea, select, [contenteditable=true]')
      )
        return;
      if (event.key === 'Escape' && (!atlas.hidden || !restore.hidden)) {
        event.preventDefault();
        if (restore.hidden) setAtlas(false, true);
        else setHidden(false);
      } else if (!event.repeat && event.code === 'KeyM') {
        event.preventDefault();
        byId('sound-toggle').click();
      } else if (!event.repeat && event.code === 'KeyH') {
        event.preventDefault();
        setHidden(restore.hidden);
      } else if (!event.repeat && event.code === 'KeyP' && !body.matches('.in-passage')) {
        event.preventDefault();
        byId('snapshot-btn').click();
      } else if (!event.repeat && event.code === 'KeyF' && !body.matches('.in-passage')) {
        event.preventDefault();
        byId('fullscreen-btn').click();
      } else if (!inside() && !special() && /^Digit[1-3]$/.test(event.code)) {
        event.preventDefault();
        const times = document.querySelectorAll('.sky-times [data-light]');
        times[Number(event.code.slice(-1)) - 1].click();
      } else if (
        !inside() &&
        !special() &&
        atlas.hidden &&
        restore.hidden &&
        ['ArrowRight', 'ArrowLeft'].includes(event.key)
      ) {
        event.preventDefault();
        step(event.key === 'ArrowRight' ? 1 : -1);
      }
    },
    true
  );
}
