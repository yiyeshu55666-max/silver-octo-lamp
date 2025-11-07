const navToggle = document.querySelector('.nav-toggle');
const navList = document.getElementById('primary-navigation');

if (navToggle && navList) {
  navToggle.addEventListener('click', () => {
    const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!isExpanded));
    navList.dataset.visible = (!isExpanded).toString();
  });

  navList.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navToggle.setAttribute('aria-expanded', 'false');
      navList.dataset.visible = 'false';
    });
  });
}

const heroList = document.querySelector('.hero-card ul');
if (heroList) {
  const items = Array.from(heroList.children);
  let activeIndex = 0;

  if (items.length > 1) {
    setInterval(() => {
      items.forEach((item, index) => {
        item.classList.toggle('is-active', index === activeIndex);
      });
      activeIndex = (activeIndex + 1) % items.length;
    }, 4000);
  }
}

const detailsElements = document.querySelectorAll('details');
detailsElements.forEach((details) => {
  details.addEventListener('toggle', () => {
    if (details.open) {
      details.parentElement?.querySelectorAll('details').forEach((other) => {
        if (other !== details) {
          other.open = false;
        }
      });
    }
  });
});
