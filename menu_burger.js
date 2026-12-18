const burger = document.querySelector('#burger');
const menu = document.querySelector('#menu');

burger.addEventListener('click', () => {
  menu.classList.toggle('ouvert');
});

document.addEventListener('click', (event) => {
  if (burger.contains(event.target)) return;
  if (!menu.contains(event.target) || event.target.tagName === 'A') {
    menu.classList.remove('ouvert');
  }
});

