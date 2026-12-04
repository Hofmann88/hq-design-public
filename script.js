const menuButton = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('#mobile-menu');

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Открыть меню' : 'Закрыть меню');
  mobileMenu.hidden = isOpen;
});

mobileMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Открыть меню');
    mobileMenu.hidden = true;
  });
});

const serviceDetails = {
  project: {
    index: '01',
    title: 'Дизайн-проект',
    description: 'Цельное решение для будущего интерьера: от планировки и концепции до чертежей, по которым можно вести ремонт.',
    items: ['Планировочное решение', 'Концепция и визуализации', 'Рабочая документация'],
  },
  layout: {
    index: '02',
    title: 'Планировочное решение',
    description: 'Продумываем удобное зонирование, мебель и основные сценарии жизни в заданном пространстве.',
    items: ['Анализ исходной планировки', 'Варианты расстановки мебели', 'Обсуждение оптимального решения'],
  },
  supervision: {
    index: '04',
    title: 'Авторский надзор',
    description: 'Во время ремонта сверяю работы с чертежами и отвечаю на вопросы строителей. Если на объекте нужно изменить решение, обсуждаем его вместе. К ремонту можно подключить нашу строительную бригаду.',
    items: ['Проверка соответствия проекту', 'Консультации строителей', 'Согласование изменений'],
  },
  consult: {
    index: '03',
    title: 'Консультация',
    description: 'Разбираем ваш запрос и объект, чтобы определить приоритеты и понять, с чего лучше начать.',
    items: ['Разбор задачи и планов', 'Ответы на вопросы', 'Рекомендации по следующим шагам'],
  },
};

const serviceTabs = [...document.querySelectorAll('.service-tab')];
const servicePanel = document.querySelector('#service-panel');

function selectService(tab, moveFocus = false) {
  const service = serviceDetails[tab.dataset.service];
  serviceTabs.forEach((item) => {
    const selected = item === tab;
    item.setAttribute('aria-selected', String(selected));
    item.tabIndex = selected ? 0 : -1;
  });
  servicePanel.setAttribute('aria-labelledby', tab.id);
  document.querySelector('#service-index').textContent = service.index;
  document.querySelector('#service-name').textContent = service.title;
  document.querySelector('#service-description').textContent = service.description;
  document.querySelector('#service-includes').innerHTML = service.items.map((item) => `<li>${item}</li>`).join('');
  if (moveFocus) tab.focus();
}

serviceTabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectService(tab));
  tab.addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const nextIndex = event.key === 'Home' ? 0
      : event.key === 'End' ? serviceTabs.length - 1
        : (index + (event.key === 'ArrowRight' ? 1 : -1) + serviceTabs.length) % serviceTabs.length;
    selectService(serviceTabs[nextIndex], true);
  });
});

const viewer = document.querySelector('.viewer');
const photo = viewer.querySelector('.viewer-photo');
const counter = viewer.querySelector('.viewer-count');
let seriesCard;
let frame;
function showFrame(offset) {
  const total = Number(seriesCard.dataset.count);
  frame = (frame + offset + total) % total;
  const title = seriesCard.querySelector('strong').textContent;
  photo.src = 'gallery/' + seriesCard.dataset.series + '-' + (frame + 1) + '.jpg';
  photo.alt = title + ', кадр ' + (frame + 1);
  counter.textContent = (frame + 1) + ' / ' + total;
}
document.querySelectorAll('.gallery-card').forEach(card => card.addEventListener('click', () => {
  seriesCard = card;
  frame = 0;
  viewer.querySelector('h3').textContent = card.querySelector('strong').textContent;
  showFrame(0);
  viewer.showModal();
}));
viewer.querySelector('.viewer-next').onclick = () => showFrame(1);
viewer.querySelector('.viewer-prev').onclick = () => showFrame(-1);
viewer.querySelector('.viewer-close').onclick = () => viewer.close();
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    showFrame(event.key === 'ArrowLeft' ? -1 : 1);
  }
});
let touchStart;
photo.addEventListener('touchstart', event => { touchStart = event.touches.length === 1 ? event.touches[0].clientX : null; });
photo.addEventListener('touchend', event => {
  if (touchStart === null) return;
  const dx = event.changedTouches[0].clientX - touchStart;
  if (Math.abs(dx) > 50) showFrame(dx < 0 ? 1 : -1);
  touchStart = null;
});
