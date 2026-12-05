const saveFile = document.querySelector('#save-file');
const upload = document.querySelector('#upload');
const chooseSave = document.querySelector('#choose-save');
const openUpload = document.querySelector('#open-upload');
const statusElement = document.querySelector('#status');
const result = document.querySelector('#result');
const resultTitle = document.querySelector('#result-title');
const metric = document.querySelector('#percentage');
const loadedAt = document.querySelector('#loaded-at');
const saveName = document.querySelector('#save-name');
const mission = document.querySelector('#mission');
const date = document.querySelector('#date');
const savedDate = document.querySelector('#saved-date');
const checklistPanel = document.querySelector('#checklist-panel');
const extraPanel = document.querySelector('#extra-panel');
const directorPanel = document.querySelector('#director-panel');
const collectionsPanel = document.querySelector('#collections-panel');
const checklistTemplate = document.querySelector('#checklist-template');
const requiredChecklists = document.querySelector('#required-checklists');
const extraChecklists = document.querySelector('#extra-checklists');
const directorChecklists = document.querySelector('#director-checklists');
const siteHeader = document.querySelector('.site-header');
const analyzer = document.querySelector('.analyzer');
const mapLink = document.querySelector('.collection-map-link');
const mapView = document.querySelector('#map-view');
const mapFrame = document.querySelector('#map-frame');
const backFromMap = document.querySelector('#back-from-map');
const percentFormat = new Intl.NumberFormat('ru', { style: 'percent', maximumFractionDigits: 2 });
const uploadTimeFormat = new Intl.DateTimeFormat('ru', { dateStyle: 'short', timeStyle: 'short' });
const uploadTitle = document.title;
let selection = 0;
let mapProgress = null;

const checklistViews = [
  ['missions', 'Сюжетные миссии'],
  ['strangers', 'Чудаки и прочие незнакомцы'],
  ['hobbies', 'Хобби и развлечения'],
  ['events', 'Случайные события', 'Для 100% достаточно любых 14 событий.'],
  ['misc', 'Прочие задачи'],
  ['optional-strangers', 'Дополнительные задания незнакомцев'],
  ['odd-jobs', 'Подработки и испытания'],
  ['optional-misc', 'Другие занятия и покупки'],
  ['director-story', 'Сюжетные персонажи'],
  ['director-heist', 'Участники ограблений'],
  ['director-special', 'Особые персонажи'],
  ['director-animals', 'Животные'],
].map(([id, name, note]) => {
  const view = checklistTemplate.content.firstElementChild.cloneNode(true);
  const list = view.querySelector('.activity-list');
  const isDirector = id.startsWith('director-');
  view.open = id === 'missions';
  view.querySelector('.activity-title').textContent = name;
  const noteElement = view.querySelector('.activity-note');
  noteElement.textContent = note ?? '';
  noteElement.hidden = !note;

  function render(items) {
    const rows = document.createDocumentFragment();
    for (const { name, completed, progress, target } of items) {
      const item = document.createElement('li');
      const icon = document.createElement('img');
      const title = document.createElement('span');
      item.dataset.completed = String(completed);
      icon.className = 'activity-icon';
      icon.src = completed ? 'icons/checkmark-ic.png' : 'icons/cross-ic.png';
      icon.alt = isDirector
        ? (completed ? 'Открыт' : 'Закрыт')
        : (completed ? 'Выполнено' : 'Не выполнено');
      title.textContent = name;
      item.append(icon, title);
      if (typeof progress === 'number') {
        const counter = document.createElement('span');
        counter.className = 'activity-progress';
        counter.textContent = Math.min(progress, target) + ' из ' + target;
        item.append(counter);
      }
      rows.append(item);
    }
    list.replaceChildren(rows);
  }

  const container = isDirector ? directorChecklists
    : id.startsWith('optional-') || id === 'odd-jobs' ? extraChecklists
    : requiredChecklists;
  container.append(view);
  return { id, update(checklist, summary) {
    const items = checklist?.items ?? [];
    const total = summary?.total ?? items.length;
    const completed = summary?.completed ?? checklist?.completed ?? null;
    const count = view.querySelector('.activity-count');
    count.textContent = completed === null ? 'Нет данных' : Math.min(completed, total) + ' из ' + total;
    if (id === 'events' && checklist) count.textContent += ' для 100% · ' + checklist.completed + ' из ' + items.length + ' всего';
    view.hidden = !isDirector && !summary && !checklist;
    view.querySelector('.activity-unavailable').hidden = Boolean(checklist);
    view.querySelector('.activity-content').hidden = !checklist;
    render(items);
  } };
});

function sendMapProgress() {
  const origin = location.protocol === 'file:' ? '*' : location.origin;
  mapFrame.contentWindow?.postMessage({ type: 'gta-v-map-progress', progress: mapProgress }, origin);
}

function updateMapView() {
  const showMap = location.hash === '#map';
  if (mapView.hidden === !showMap) return;
  mapView.hidden = !showMap;
  document.body.classList.toggle('viewing-map', showMap);
  siteHeader.inert = showMap;
  analyzer.inert = showMap;

  if (showMap) {
    document.title = 'SA - GTA V Map';
    if (mapFrame.hasAttribute('src')) sendMapProgress();
    else mapFrame.src = mapLink.href;
    backFromMap.focus({ preventScroll: true });
  } else {
    document.title = result.hidden ? uploadTitle : 'SA - GTA V';
    (result.hidden ? chooseSave : mapLink).focus({ preventScroll: true });
  }
}

mapFrame.addEventListener('load', sendMapProgress);
mapLink.addEventListener('click', event => {
  if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  history.pushState({ map: true }, '', '#map');
  updateMapView();
});
backFromMap.addEventListener('click', () => {
  if (history.state?.map) history.back();
  else {
    history.replaceState(null, '', location.pathname + location.search);
    updateMapView();
  }
});
window.addEventListener('popstate', updateMapView);
updateMapView();

function showStatus(message, kind = '') {
  statusElement.textContent = message;
  statusElement.dataset.kind = kind;
}

function showUpload() {
  mapProgress = null;
  document.title = uploadTitle;
  openUpload.setAttribute('aria-current', 'page');
  upload.hidden = false;
  result.hidden = true;
  checklistPanel.hidden = true;
  collectionsPanel.hidden = true;
  extraPanel.hidden = true;
  directorPanel.hidden = true;
}

async function analyzeSave(file) {
  const current = ++selection;
  const uploadedAt = new Date();
  const focusWasInResults = result.contains(document.activeElement);
  showUpload();
  if (focusWasInResults) chooseSave.focus();
  showStatus('Проверяю файл…');

  try {
    if (file.size > 4 * 1024 * 1024) {
      throw new Error('Этот файл слишком большой для поддерживаемого формата сохранений GTA V.');
    }
    const save = await readGtaVSave(await file.arrayBuffer());
    if (current !== selection) return;

    mapProgress = {
      name: file.name,
      savedAt: save.savedAt,
      counts: save.counts.filter(({ id }) => Object.hasOwn(save.mapFlags, id)),
      mapFlags: save.mapFlags,
    };
    metric.textContent = save.percentage === null ? '—' : percentFormat.format(save.percentage / 100);
    loadedAt.textContent = uploadTimeFormat.format(uploadedAt);
    saveName.textContent = file.name;
    mission.textContent = save.title || 'Название слота отсутствует';
    savedDate.hidden = !save.savedAt;
    date.textContent = save.savedAt;
    for (const { id, total, completed } of save.counts) {
      const count = collectionsPanel.querySelector('[data-count="' + id + '"]');
      if (count) count.textContent = completed === null ? 'Нет данных' : completed + ' из ' + total;
    }
    for (const { id, update } of checklistViews) {
      update(save.checklists[id], save.counts.find(count => count.id === id));
    }
    showStatus('');
    upload.hidden = true;
    result.hidden = false;
    document.title = 'SA - GTA V';
    openUpload.removeAttribute('aria-current');
    checklistPanel.hidden = false;
    extraPanel.hidden = !extraChecklists.querySelector('details:not([hidden])');
    collectionsPanel.hidden = false;
    directorPanel.hidden = false;
    window.scrollTo(0, 0);
    resultTitle.focus({ preventScroll: true });
  } catch (error) {
    if (current === selection) showStatus(error.message, 'error');
  }
}

chooseSave.addEventListener('click', () => saveFile.click());
openUpload.addEventListener('click', () => {
  selection++;
  showUpload();
  showStatus('');
  window.scrollTo(0, 0);
  chooseSave.focus({ preventScroll: true });
});

saveFile.addEventListener('change', () => {
  const file = saveFile.files[0];
  saveFile.value = '';
  if (file) analyzeSave(file);
});

chooseSave.addEventListener('dragover', event => {
  if (!event.dataTransfer.types.includes('Files')) return;
  event.preventDefault();
  event.dataTransfer.dropEffect = 'copy';
  chooseSave.classList.add('is-dragover');
});

chooseSave.addEventListener('dragleave', event => {
  if (!chooseSave.contains(event.relatedTarget)) chooseSave.classList.remove('is-dragover');
});

chooseSave.addEventListener('drop', event => {
  event.preventDefault();
  chooseSave.classList.remove('is-dragover');
  if (event.dataTransfer.files.length === 1) analyzeSave(event.dataTransfer.files[0]);
  if (event.dataTransfer.files.length > 1) showStatus('Выбери один файл сохранения.', 'error');
});
