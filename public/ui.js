// Petites interactions du site : menu mobile et ouverture fluide des questions (details).
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Menu mobile
  var btn = document.querySelector('.nav-burger'), nav = document.querySelector('.nav');
  if (btn && nav) {
    var set = function (open) { nav.classList.toggle('open', open); btn.setAttribute('aria-expanded', String(open)); document.documentElement.classList.toggle('menu-open', open); };
    btn.addEventListener('click', function () { set(!nav.classList.contains('open')); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
    nav.querySelectorAll('.nav-links a').forEach(function (a) { a.addEventListener('click', function () { set(false); }); });
  }

  // Groupes du menu : clic pour ouvrir (mobile, clavier, tactile), un seul ouvert à la fois
  var groups = document.querySelectorAll('.nav-g');
  groups.forEach(function (g) {
    var b = g.querySelector('.nav-top');
    b.addEventListener('click', function () {
      var open = !g.classList.contains('open');
      groups.forEach(function (o) { o.classList.remove('open'); o.querySelector('.nav-top').setAttribute('aria-expanded', 'false'); });
      g.classList.toggle('open', open); b.setAttribute('aria-expanded', String(open));
    });
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('.nav-g') && window.innerWidth > 980) groups.forEach(function (o) { o.classList.remove('open'); }); });

  // Questions : la hauteur s'anime au lieu de sauter
  document.querySelectorAll('details').forEach(function (d) {
    var s = d.querySelector('summary'); if (!s) return;
    var body = document.createElement('div'); body.className = 'd-body';
    while (s.nextSibling) body.appendChild(s.nextSibling);
    d.appendChild(body);
    var anim = null;
    s.addEventListener('click', function (e) {
      if (reduce || !body.animate) return;
      e.preventDefault();
      if (anim) anim.cancel();
      var opening = !d.classList.contains('is-open');
      if (opening) d.open = true;
      var h = body.scrollHeight;
      d.classList.toggle('is-open', opening);
      anim = body.animate(
        opening ? [{ height: '0px', opacity: 0 }, { height: h + 'px', opacity: 1 }] : [{ height: h + 'px', opacity: 1 }, { height: '0px', opacity: 0 }],
        { duration: opening ? 260 : 200, easing: 'cubic-bezier(.2,.7,.2,1)' }
      );
      var mine = anim;
      var done = function () { if (anim !== mine) return; mine.cancel(); anim = null; if (!opening) d.open = false; };
      anim.onfinish = done;
      setTimeout(done, (opening ? 260 : 200) + 80); // filet si l'onglet est en arrière-plan
    });
    if (d.open) d.classList.add('is-open');
  });
})();

/* Apparition douce des blocs marqués .reveal (une seule fois). */
window.__ui = 1;
(function () {
  // Les blocs sous l'écran au chargement apparaissent en douceur quand on y arrive ; ce qui est déjà visible ne bouge pas.
  var vh = window.innerHeight;
  document.querySelectorAll('main h2, main .th-c, main .tc a, main .tl li, main .bt, main .big li, main .th-main, main .gp-l li, main .steps li, main .hub-c, main .feat, main .tile, main details, main table, main .appcard, main .mcta').forEach(function (e) {
    if (!e.closest('.tool') && !e.closest('.reveal') && e.getBoundingClientRect().top > vh) e.classList.add('reveal');
  });
  var els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
  els.forEach(function (e) { io.observe(e); });
})();
