let x = 0;
let y = 0;

const pointer = document.querySelector('.pointer');

window.addEventListener('mousemove', (e) => {
    x = e.clientX;
    y = e.clientY;
    pointer.style.setProperty('--x', `${x}px`);
    pointer.style.setProperty('--y', `${y}px`);
});