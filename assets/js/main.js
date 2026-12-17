// Мінімальний JS: мобільне меню, фільтр податкового календаря, поява секцій.
document.documentElement.classList.add('js');

// Мобільне меню
const burger = document.querySelector('[data-menu-toggle]');
const menu = document.getElementById('mobile-menu');
if (burger && menu) {
  const setOpen = (open) => {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? burger.dataset.labelClose : burger.dataset.labelOpen);
    menu.hidden = !open;
    burger.querySelector('[data-icon-open]').hidden = open;
    burger.querySelector('[data-icon-close]').hidden = !open;
  };
  burger.addEventListener('click', () => setOpen(burger.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') { setOpen(false); burger.focus(); }
  });
}

// Фільтр календаря за категорією платника
const filters = document.querySelectorAll('[data-cal-filter]');
if (filters.length) {
  const apply = (cat) => {
    filters.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.calFilter === cat)));
    document.querySelectorAll('[data-month]').forEach((month) => {
      let visible = 0;
      month.querySelectorAll('[data-who]').forEach((item) => {
        const show = cat === 'all' || item.dataset.who.split(' ').includes(cat);
        item.hidden = !show;
        if (show) visible += 1;
      });
      month.hidden = visible === 0;
    });
  };
  filters.forEach((b) => b.addEventListener('click', () => apply(b.dataset.calFilter)));
}

// Плавна поява секцій
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
    });
  }, { rootMargin: '0px 0px -10% 0px' });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
} else {
  document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
}
