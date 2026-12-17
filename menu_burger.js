const burger = document.querySelector('#burger');
const menu = document.querySelector('#menu');

burger.addEventListener('click', () => {
  menu.classList.toggle('ouvert');
});

document.addEventListener('click', (event) => {
  if (!menu.contains(event.target) && !burger.contains(event.target)) {
    menu.classList.remove('ouvert');
  }
});