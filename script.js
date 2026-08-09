// Select the header element
const header = document.querySelector('header');

// Listen for the scroll event
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('nav-scrolled');
  } else {
    header.classList.remove('nav-scrolled');
  }
});