ScrollReveal({ distance: '80px' });
ScrollReveal().reveal('#python', {origin: "left", delay: '500'});
ScrollReveal().reveal('#python2', {origin: "right", delay: '500'});
ScrollReveal().reveal('#html', {origin: "left", delay: '500'});
ScrollReveal().reveal('#css', {origin: "right", delay: '500'});
ScrollReveal().reveal('#js', {origin: "left", delay: '500'})

const bTheme = document.getElementById('theme');
const root = document.querySelector(':root');
bTheme.addEventListener('click', () => {
    const color = getComputedStyle(root).getPropertyValue('--bg-body');

    if(color === '#1A368B, #000000, #1A368B'){
        bTheme.src = 'img/sol.png'
        root.style.setProperty('--bg-body', '#F2F2F2, #e6e6e6, #F2F2F2');
        root.style.setProperty('--bg', '#F8F8F8');
        root.style.setProperty('--text-color', '#000000');
    }
    else{
        bTheme.src = 'img/moon.png'
        root.style.setProperty('--bg-body', '#1A368B, #000000, #1A368B');
        root.style.setProperty('--bg', '#1c2959');
        root.style.setProperty('--text-color', '#FFF6F6');
    }
});