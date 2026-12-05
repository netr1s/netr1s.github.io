const markerTypes = {
  spaceship: { name: 'Часть корабля', label: 'Части корабля', icon: 'icons/spaceship-part-ic.png', collectible: true },
  'stunt-jumps': { name: 'Трюковый прыжок', label: 'Трюковые прыжки', icon: 'icons/stunt-jump-ic.png' },
  letters: { name: 'Обрывок письма', label: 'Обрывки письма', icon: 'icons/letter-scrap-ic.png', collectible: true },
  bridges: { name: 'Полёт под мостом', label: 'Полёты под мостами', icon: 'icons/under-the-bridge-ic.png' },
  'hidden-packages': { name: 'Скрытый пакет', label: 'Скрытые пакеты', icon: 'icons/hidden-package-ic.png', referenceOnly: true },
};
const hideCompletedKey = 'gta-v-map-hide-completed';
const byId = id => document.getElementById(id);
const viewport = byId('map-viewport');
const mapImage = byId('map-image');
const canvas = byId('map-canvas');
const context = canvas.getContext('2d');
const pins = byId('map-pins');
const categories = byId('map-categories');
const hideCompleted = byId('hide-completed');
const mapMenu = byId('map-menu');
const toggleMapMenu = byId('toggle-map-menu');
const typeFilters = new Map();
const markerPositions = new Map();
// World-to-image calibration for the Rockstar Atlas used by gta-v-map.png.
// https://github.com/Rendererrr/gtaDiscoveryApi#world-map-domain
for (const [type, coordinates] of Object.entries(GTA_V_MAP_COORDINATES)) {
  coordinates.forEach(([x, y, name, quantity], index) => {
    markerPositions.set(type + ':' + index, {
      type,
      index,
      name: name ?? markerTypes[type].name,
      quantity,
      x: 0.458203125 + x * 0.0000809375,
      y: 0.675 - y * 0.000080078125,
    });
  });
}
let activeSave = null;
const camera = { x: .5, y: .5, size: 1, width: 0, height: 0, mapWidth: 0, mapHeight: 0 };
let drag = null;

function markerIcon(type) {
  const icon = document.createElement('img');
  icon.src = markerTypes[type].icon;
  icon.alt = '';
  icon.draggable = false;
  return icon;
}

for (const [type, { label }] of Object.entries(markerTypes)) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'map-category';
  button.dataset.type = type;
  button.setAttribute('aria-pressed', 'true');
  button.setAttribute('aria-controls', 'map-pins');
  const swatch = document.createElement('span');
  swatch.className = 'map-category-icon';
  swatch.append(markerIcon(type));
  const name = document.createElement('span');
  name.textContent = label;
  button.append(swatch, name);
  button.addEventListener('click', () => {
    button.setAttribute('aria-pressed', String(button.getAttribute('aria-pressed') === 'false'));
    renderMarkers();
  });
  typeFilters.set(type, button);
  categories.append(button);
}

function setAllCategories(visible) {
  for (const button of typeFilters.values()) button.setAttribute('aria-pressed', String(visible));
  if (visible && completedHidden()) setCompletedVisibility(false);
  else renderMarkers();
}

function completedHidden() {
  return hideCompleted.getAttribute('aria-pressed') === 'true';
}

function setCompletedVisibility(hidden) {
  hideCompleted.setAttribute('aria-pressed', String(hidden));
  try {
    localStorage.setItem(hideCompletedKey, String(hidden));
  } catch {
    // The filter still works for the open page.
  }
  renderMarkers();
}

function getMarkerState(marker, spaceshipMask) {
  const { collectible, referenceOnly } = markerTypes[marker.type];
  if (referenceOnly) return { key: 'unknown', text: 'Статус сбора недоступен' };
  if (!activeSave) return { key: 'unknown', text: 'Загрузи сейв в анализаторе' };
  const mask = marker.type === 'spaceship' ? spaceshipMask : activeSave.mapFlags[marker.type]?.[0];
  if (typeof mask !== 'bigint') return { key: 'unknown', text: 'В сейве нет данных для проверки' };
  if ((mask & (1n << BigInt(marker.index))) === 0n) {
    return { key: 'incomplete', text: collectible ? 'Не собрано' : 'Не пройден' };
  }
  return { key: 'complete', text: collectible ? 'Собрано' : 'Пройден' };
}

function renderMarkers() {
  const focusedId = document.activeElement?.dataset.markerId;
  const spaceshipMask = getGtaVSpaceshipMask(activeSave?.mapFlags.spaceship,
    activeSave?.counts.find(entry => entry.id === 'spaceship')?.completed);
  const fragment = document.createDocumentFragment();
  const omitCompleted = completedHidden();
  let focusTarget = null;

  for (const [id, marker] of markerPositions) {
    if (typeFilters.get(marker.type).getAttribute('aria-pressed') === 'false') continue;
    const state = getMarkerState(marker, spaceshipMask);
    if (omitCompleted && state.key === 'complete') continue;
    const pin = document.createElement('span');
    pin.className = 'map-pin';
    pin.dataset.type = marker.type;
    pin.dataset.state = state.key;
    pin.dataset.markerId = id;
    pin.tabIndex = 0;
    pin.title = marker.name + ' · ' + state.text;
    pin.setAttribute('role', 'img');
    pin.setAttribute('aria-label', pin.title);
    pin.append(markerIcon(marker.type));
    if (marker.quantity) {
      const quantity = document.createElement('span');
      quantity.className = 'map-pin-quantity';
      quantity.setAttribute('aria-hidden', 'true');
      quantity.textContent = '×' + marker.quantity;
      pin.append(quantity);
    }
    fragment.append(pin);
    if (id === focusedId) focusTarget = pin;
  }

  pins.replaceChildren(fragment);
  positionPins();
  if (focusedId) {
    const filter = mapMenu.inert ? toggleMapMenu : typeFilters.get(markerPositions.get(focusedId).type);
    (focusTarget ?? filter).focus({ preventScroll: true });
  }
}

function positionPins() {
  for (const pin of pins.children) {
    const marker = markerPositions.get(pin.dataset.markerId);
    const x = (marker.x - camera.x) * camera.mapWidth + camera.width / 2;
    const y = (marker.y - camera.y) * camera.mapHeight + camera.height / 2;
    pin.hidden = !camera.mapWidth || x < -24 || x > camera.width + 24 || y < -24 || y > camera.height + 24;
    if (!pin.hidden) {
      pin.style.left = x + 'px';
      pin.style.top = y + 'px';
    }
  }
}

function drawMap() {
  if (!mapImage.naturalWidth || !context) return;
  const { width, height, mapWidth, mapHeight } = camera;
  context.clearRect(0, 0, width, height);
  const left = width / 2 - camera.x * mapWidth;
  const top = height / 2 - camera.y * mapHeight;
  const x = Math.max(0, left);
  const y = Math.max(0, top);
  const visibleWidth = Math.min(width, left + mapWidth) - x;
  const visibleHeight = Math.min(height, top + mapHeight) - y;
  if (visibleWidth > 0 && visibleHeight > 0) {
    // Draw only the visible source rectangle, keeping the canvas viewport-sized at any zoom.
    const sx = mapImage.naturalWidth / mapWidth;
    const sy = mapImage.naturalHeight / mapHeight;
    context.drawImage(mapImage, (x - left) * sx, (y - top) * sy, visibleWidth * sx, visibleHeight * sy,
      x, y, visibleWidth, visibleHeight);
  }
  positionPins();
}

function resizeMap() {
  camera.width = viewport.clientWidth;
  camera.height = viewport.clientHeight;
  const pixelRatio = window.devicePixelRatio || 1;
  canvas.width = Math.round(camera.width * pixelRatio);
  canvas.height = Math.round(camera.height * pixelRatio);
  if (!camera.width || !camera.height || !context) return;
  context.setTransform(canvas.width / camera.width, 0, 0, canvas.height / camera.height, 0, 0);
  const ratio = mapImage.naturalWidth / mapImage.naturalHeight || 1;
  camera.mapWidth = Math.min(camera.width, camera.height * ratio) * camera.size;
  camera.mapHeight = camera.mapWidth / ratio;
  drawMap();
}

function zoomMap(factor, x = camera.width / 2, y = camera.height / 2) {
  if (camera.size * factor <= 1) {
    if (camera.size !== 1 || camera.x !== .5 || camera.y !== .5) resetCamera();
    return;
  }
  const width = camera.mapWidth * factor;
  const height = camera.mapHeight * factor;
  if (!(width > 0 && height > 0 && Number.isFinite(width) && Number.isFinite(height))) return;
  const nextX = camera.x + (x - camera.width / 2) * (1 / camera.mapWidth - 1 / width);
  const nextY = camera.y + (y - camera.height / 2) * (1 / camera.mapHeight - 1 / height);
  if (!Number.isFinite(nextX) || !Number.isFinite(nextY)) return;
  Object.assign(camera, { x: nextX, y: nextY, size: camera.size * factor, mapWidth: width, mapHeight: height });
  drawMap();
}

function resetCamera() {
  Object.assign(camera, { x: .5, y: .5, size: 1 });
  resizeMap();
}

function panMap(dx, dy) {
  if (!camera.mapWidth || !camera.mapHeight) return;
  const x = camera.x - dx / camera.mapWidth;
  const y = camera.y - dy / camera.mapHeight;
  if (!Number.isFinite(x) || !Number.isFinite(y)) return;
  camera.x = x;
  camera.y = y;
  drawMap();
}

viewport.addEventListener('wheel', event => {
  event.preventDefault();
  const rect = viewport.getBoundingClientRect();
  const step = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? camera.height : 1;
  zoomMap(Math.exp(-event.deltaY * step / 400), event.clientX - rect.left, event.clientY - rect.top);
}, { passive: false });
const cameraKeys = {
  '+': () => zoomMap(1.5),
  '=': () => zoomMap(1.5),
  '-': () => zoomMap(1 / 1.5),
  ArrowUp: () => panMap(0, 48),
  ArrowDown: () => panMap(0, -48),
  ArrowLeft: () => panMap(48, 0),
  ArrowRight: () => panMap(-48, 0),
};
viewport.addEventListener('keydown', event => {
  if (event.target === viewport && Object.hasOwn(cameraKeys, event.key)) {
    event.preventDefault();
    cameraKeys[event.key]();
  }
});
viewport.addEventListener('pointerdown', event => {
  if (!event.isPrimary || event.button !== 0) return;
  drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
  viewport.focus({ preventScroll: true });
});
viewport.addEventListener('pointermove', event => {
  if (drag?.id !== event.pointerId) return;
  const dx = event.clientX - drag.x;
  const dy = event.clientY - drag.y;
  if (!drag.moving && Math.hypot(dx, dy) < 5) return;
  if (!drag.moving) viewport.setPointerCapture(event.pointerId);
  drag.moving = true;
  viewport.dataset.mode = 'dragging';
  panMap(dx, dy);
  drag.x = event.clientX;
  drag.y = event.clientY;
});
for (const type of ['pointerup', 'pointercancel', 'lostpointercapture', 'pointerleave']) {
  viewport.addEventListener(type, event => {
    if (drag?.id !== event.pointerId) return;
    drag = null;
    viewport.dataset.mode = '';
  });
}
new ResizeObserver(resizeMap).observe(viewport);
mapImage.addEventListener('load', resizeMap);
mapImage.addEventListener('error', () => {
  const error = byId('map-error');
  error.hidden = false;
  error.textContent = 'Не удалось открыть изображение карты.';
});

byId('hide-all').addEventListener('click', () => setAllCategories(false));
byId('show-all').addEventListener('click', () => setAllCategories(true));
hideCompleted.addEventListener('click', () => setCompletedVisibility(!completedHidden()));
toggleMapMenu.addEventListener('click', () => {
  mapMenu.inert = !mapMenu.inert;
  const label = mapMenu.inert ? 'Показать меню' : 'Скрыть меню';
  toggleMapMenu.setAttribute('aria-expanded', String(!mapMenu.inert));
  toggleMapMenu.setAttribute('aria-label', label);
  toggleMapMenu.title = label;
});
window.addEventListener('storage', event => {
  if (event.key !== hideCompletedKey && event.key !== null) return;
  hideCompleted.setAttribute('aria-pressed', String(event.newValue === 'true'));
  renderMarkers();
});
try {
  hideCompleted.setAttribute('aria-pressed', String(localStorage.getItem(hideCompletedKey) === 'true'));
} catch {
  // Use the initial button state when browser storage is unavailable.
}
renderMarkers();

if (window.parent !== window) {
  window.addEventListener('message', event => {
    if (event.source !== window.parent || event.data?.type !== 'gta-v-map-progress') return;
    if (location.protocol !== 'file:' && event.origin !== location.origin) return;
    activeSave = event.data.progress;
    renderMarkers();
  });
}
