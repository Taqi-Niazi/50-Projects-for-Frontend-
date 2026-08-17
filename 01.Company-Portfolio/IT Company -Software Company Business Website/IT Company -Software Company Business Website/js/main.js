// Simple vanilla JS — no jQuery needed for these two effects.

// 1) Add a "scrolled" style to the header once the user scrolls down
window.addEventListener('scroll', function () {
    var header = document.querySelector('.header');
    if (window.scrollY > 80) {
        header.classList.add('header-scrolled');
    } else {
        header.classList.remove('header-scrolled');
    }
});

// 2) Show the "back to top" button after scrolling, and scroll smoothly on click
var backToTop = document.querySelector('.back-to-top');

window.addEventListener('scroll', function () {
    if (window.scrollY > 100) {
        backToTop.style.display = 'block';
    } else {
        backToTop.style.display = 'none';
    }
});

backToTop.addEventListener('click', function (e) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
});
