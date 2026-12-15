const toggle = document.querySelector('#toggle');
const menu = document.querySelector('#menu');
const links = [...menu.querySelectorAll('a')];
const sections = links.map(link => document.querySelector(link.hash));

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
  menu.classList.toggle('visible', open);
}
toggle.addEventListener('click', () => setMenu(!menu.classList.contains('visible')));
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('visible')) {
    setMenu(false);
    toggle.focus();
  }
});
document.addEventListener('focusin',event => {
  if (!event.target.closest('header')) setMenu(false);
});
function updateCurrent() {
  let index = 0;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= innerHeight * .35) index = i;
  });
  if (scrollY + innerHeight >= document.documentElement.scrollHeight - 3) index = sections.length - 1;
  links.forEach((link, i) => {
    if (index === i) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateCurrent, {passive:true});
window.addEventListener('resize', updateCurrent);
updateCurrent();
const dialog = document.querySelector('dialog');
document.querySelector('[data-dialog]').addEventListener('click', () => dialog.showModal());
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
});
