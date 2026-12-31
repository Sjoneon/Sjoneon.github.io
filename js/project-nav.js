// 로컬에서는 Jekyll이 include를 합치지 않으므로 notes/preview.mjs의 결과를 연다.
if (location.protocol === 'file:' || ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)) {
  for (const link of document.querySelectorAll('a[href^="../portfolio.html#"]')) {
    link.href = '../index_test_preview.html' + link.hash;
  }
}

const menus = document.querySelectorAll('header details');
const menuButton = document.querySelector('header button');
const projectMenu = document.getElementById('project-menu');

function setMenuOpen(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  if (open) projectMenu.querySelector('summary').focus();
  else closeMenus();
}

menuButton.addEventListener('click', () => setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true'));

const gallery = document.getElementById('gallery');
const projects = document.querySelectorAll('main article');
const galleryTitle = document.title;

const sidebar = document.querySelector('main aside');
const contents = sidebar.querySelector('nav');

function showProject() {
  const target = document.getElementById(location.hash.slice(1));
  const active = target?.closest('article');
  gallery.hidden = Boolean(active);
  sidebar.hidden = !active;
  for (const project of projects) project.hidden = project !== active;
  document.title = galleryTitle;
  if (active) {
    document.title = active.querySelector('h1').textContent + ' — ' + galleryTitle;
    const overview = document.querySelector('details a[href="#' + active.id + '"]');
    contents.replaceChildren(...overview.parentElement.cloneNode(true).children);
    contents.querySelector('a[href="' + location.hash + '"]').setAttribute('aria-current', 'location');
  }
  if (target && active !== target && target.id !== 'profile') {
    target.scrollIntoView();
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
  } else {
    window.scrollTo(0, 0);
  }
}

window.addEventListener('hashchange', showProject);
showProject();

function closeMenus(except) {
  for (const menu of menus) {
    if (menu !== except) menu.open = false;
  }
}

for (const menu of menus) {
  const summary = menu.querySelector('summary');
  summary.addEventListener('click', event => {
    // 마우스를 올려 이미 열린 메뉴가 첫 클릭에 닫히지 않게 한다.
    if (event.pointerType === 'mouse' && !menuButton.offsetWidth && menu.open) event.preventDefault();
  });
  menu.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'mouse' || menuButton.offsetWidth) return;
    closeMenus(menu);
    menu.open = true;
  });
  menu.addEventListener('pointerleave', event => {
    if (event.pointerType === 'mouse' && !menuButton.offsetWidth && !menu.querySelector('a:focus-visible')) menu.open = false;
  });
  menu.addEventListener('toggle', () => {
    if (menu.open) closeMenus(menu);
  });
}

document.addEventListener('click', event => {
  if (menuButton.contains(event.target)) return;
  const summary = event.target.closest('header summary');
  if (summary) closeMenus(summary.parentElement);
  else setMenuOpen(false);
});
document.addEventListener('focusin', event => {
  if (projectMenu.contains(event.target)) closeMenus(event.target.closest('details'));
  else if (event.target !== menuButton) setMenuOpen(false);
});
document.addEventListener('keydown', event => {
  const active = document.querySelector('header details[open]');
  if (event.key === 'Escape' && active) {
    active.open = false;
    active.querySelector('summary').focus();
  } else if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    menuButton.focus();
  }
});
