const root = document.documentElement;
const navigation = document.querySelector('#navigation');
const toggle = document.querySelector('#toggle');
const links = [...navigation.querySelectorAll('a')];
const theme = document.querySelector('#theme');

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.querySelector('use').setAttribute('href', open ? '#close' : '#menu');
  navigation.classList.toggle('open', open);
}
toggle.addEventListener('click', () => setMenu(!navigation.classList.contains('open')));
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});

function updateNavigation() {
  const bottom = window.scrollY + window.innerHeight >= root.scrollHeight - 2;
  const active = bottom ? links.at(-1) : links.filter(link =>
    document.querySelector(link.hash).getBoundingClientRect().top <= 110
  ).at(-1) || links[0];
  for (const link of links) {
    if (link === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', updateNavigation, { passive: true });
window.addEventListener('resize', updateNavigation);
window.addEventListener('load', updateNavigation);

theme.addEventListener('click', () => {
  const dark = root.classList.toggle('dark');
  theme.setAttribute('aria-pressed', String(dark));
  theme.querySelector('use').setAttribute('href', dark ? '#sun' : '#moon');
});

const translated = [...document.querySelectorAll('[data-en]')].map(element => ({
  element, chinese: [...element.childNodes], english: element.dataset.en
}));
const labels = [...document.querySelectorAll('[data-label]')].map(element => ({
  element, chinese: element.getAttribute('aria-label'), english: element.dataset.label
}));
const chineseTitle = document.title;
document.querySelector('#language').addEventListener('click', () => {
  const toEnglish = root.lang !== 'en';
  root.lang = toEnglish ? 'en' : 'zh-CN';
  document.title = toEnglish ? 'Junyun Fu · Hyperspectral Unmixing and Remote Sensing' : chineseTitle;
  for (const { element, chinese, english } of translated) {
    if (toEnglish) element.textContent = english;
    else element.replaceChildren(...chinese);
  }
  for (const { element, chinese, english } of labels) {
    element.setAttribute('aria-label', toEnglish ? english : chinese);
  }
  updateNavigation();
});

const filters = document.querySelectorAll('[data-filter]');
const articles = document.querySelectorAll('[data-status]');
for (const button of filters) {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    for (const option of filters) option.setAttribute('aria-pressed', String(option === button));
    for (const paper of articles) paper.hidden = filter !== 'all' && paper.dataset.status !== filter;
    updateNavigation();
  });
}
