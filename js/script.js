// The menu button itself opens and closes the menu (see the onclick on the button in index.html).
// This script only handles closing the menu after someone taps a link.

const mainNav = document.getElementById('mainNav');
const navLinks = mainNav.querySelectorAll('a');

for (let i = 0; i < navLinks.length; i++) {
  navLinks[i].addEventListener('click', function () {
    mainNav.classList.remove('open');
  });
}
