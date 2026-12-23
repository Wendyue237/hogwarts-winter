import { houses, encounters, getHouse } from './houses.js';

const previews = import.meta.glob('./assets/interiors/*.webp', { eager: true, query: '?url', import: 'default' });
const $ = (s) => document.querySelector(s);
const hall = {
  id: 'hall',
  name: '大礼堂',
  english: 'THE GREAT HALL',
  location: '西翼 · 临湖石阶上方',
  description: '从悬浮烛火下的长桌间穿过，走向彩绘高窗和教师席。可在经典宴会、圣诞盛宴与万圣节之间切换。',
  accent: '#eac487',
};

// These are routes from the clicked landmark. The dungeons and kitchen
// have no separate exterior mesh to click on.
const routes = {
  central: 'gryffindor',
  raven: 'ravenclaw',
  bell: 'office',
  hall: 'hufflepuff',
  astronomy: 'potions',
  library: 'potions',
  boathouse: 'slytherin',
};
const isHouse = (id) => houses.some((house) => house.id === id);
const placeName = (place) => place.name + (isHouse(place.id) ? '休息室' : '');

export function showBuildingEntrances(id) {
  const room = getHouse(routes[id]);
  const entry = $('#detail-enter-room');
  $('#detail-enter-hall').hidden = id !== 'hall';
  $('#detail-guide').hidden = !!room || id === 'quidditch';
  entry.hidden = !room;
  entry.dataset.enter = room?.id ?? '';
  if (room) {
    const arrow = document.createElement('span');
    arrow.textContent = '↗';
    entry.replaceChildren(
      (['boathouse', 'astronomy', 'library', 'hall'].includes(id) ? '前往' : '进入') + placeName(room),
      arrow
    );
  }
}

export function createInteriorGuide({ busy, current, pause, enter }) {
  const dialog = $('#house-dialog');
  const groups = $('#house-destinations');
  const notes = $('#location-notes');
  const cards = [];
  function travel(id) {
    if (!id || busy()) return;
    if (dialog.open) dialog.close();
    if (id !== current()) enter(id);
  }
  for (const button of document.querySelectorAll('[data-enter]')) {
    button.onclick = () => travel(button.dataset.enter);
  }
  for (const place of [hall, ...encounters, ...houses]) {
    const { id, name, english, accent, location, entry, description, source } = place;
    const card = document.createElement('button');
    card.className = 'house-destination';
    card.dataset.house = id;
    card.style.setProperty('--house-accent', accent);
    card.innerHTML = `<img alt="" width="448" height="280" decoding="async">
      <span class="place-caption"><strong>${name}</strong><small>${english}</small></span>
      <span class="place-action" aria-hidden="true">↗</span>`;
    card.onclick = () => travel(id);
    $(isHouse(id) ? '#house-rooms .room-choices' : '#school-rooms .room-choices').append(card);
    cards.push({ card, place, img: card.querySelector('img') });

    const note = document.createElement('article');
    note.innerHTML = `<h4>${placeName(place)}</h4><small>${location}${entry ? ' · ' + entry : ''}</small>
      <p>${description}${source ? ` <a href="${source}" target="_blank" rel="noopener noreferrer">位置依据 ↗</a>` : ''}</p>`;
    notes.append(note);
  }
  function open(housesFirst = false) {
    if (busy() || dialog.open) return;
    pause();
    notes.open = false;
    groups.prepend($(housesFirst ? '#house-rooms' : '#school-rooms'));
    const active = current();
    for (const { card, place, img } of cards) {
      const here = place.id === active;
      if (!img.hasAttribute('src')) img.src = previews['./assets/interiors/' + place.id + '.webp'];
      card.setAttribute('aria-label', (here ? '当前所在，返回' : '进入') + placeName(place));
      if (here) card.setAttribute('aria-current', 'location');
      else card.removeAttribute('aria-current');
      card.querySelector('.place-action').textContent = here ? '当前' : '↗';
    }
    dialog.showModal();
    dialog.scrollTop = 0;
  }
  $('#quick-houses').onclick = () => open(true);
  for (const selector of ['#house-nav', '#detail-guide', '#room-switch', '#hall-switch']) {
    $(selector).onclick = () => open();
  }
  $('#house-close').onclick = () => dialog.close();
  dialog.onclick = (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    )
      dialog.close();
  };
}
