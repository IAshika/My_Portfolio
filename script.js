/* Theme toggle */
  const html = document.documentElement;
  const btn  = document.getElementById('themeBtn');
  btn.addEventListener('click', () => {
    const isDark = html.getAttribute('data-theme') === 'dark';
    html.setAttribute('data-theme', isDark ? 'light' : 'dark');
    btn.textContent = isDark ? '🌙' : '☀️';
  });

  /* Typed effect */
  const words = ['Frontend Developer.','UI/UX Designer.','Problem Solver.'];
  let wi = 0, ci = 0, del = false;
  const el = document.getElementById('typed');
  function type() {
    const w = words[wi];
    el.textContent = del ? w.slice(0, --ci) : w.slice(0, ++ci);
    if (!del && ci === w.length) { del = true; setTimeout(type, 1800); return; }
    if (del && ci === 0)         { del = false; wi = (wi + 1) % words.length; }
    setTimeout(type, del ? 50 : 80);
  }
  type();

  /* Mobile menu */
  function toggleMenu() { document.getElementById('navLinks').classList.toggle('open'); }
  document.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => document.getElementById('navLinks').classList.remove('open')));

  /* Tap overlay */
  const thumbs = document.querySelectorAll('.proj-thumb');
  function tap(i) {
    thumbs.forEach((t, idx) => { if (idx !== i) t.classList.remove('tapped'); });
    thumbs[i].classList.toggle('tapped');
  }
  document.addEventListener('click', e => { if (!e.target.closest('.proj-thumb')) thumbs.forEach(t => t.classList.remove('tapped')); });

  /* Scroll reveal */
  const ro = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); ro.unobserve(e.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => ro.observe(el));