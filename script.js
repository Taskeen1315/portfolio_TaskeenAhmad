/* ============================================================
   Taskeen Ahmad — Portfolio Scripts
   ============================================================ */

/* ── CUSTOM CURSOR ── */
var cur  = document.getElementById('cursor');
var ring = document.getElementById('cursor-ring');
var mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', function (e) {
  mx = e.clientX;
  my = e.clientY;
  cur.style.left = mx + 'px';
  cur.style.top  = my + 'px';
});

(function animRing() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px';
  ring.style.top  = ry + 'px';
  requestAnimationFrame(animRing);
})();

document.querySelectorAll('a, button, .btn, .skill-card, .cert-row, .hobby-card').forEach(function (el) {
  el.addEventListener('mouseenter', function () {
    cur.style.width   = '18px';
    cur.style.height  = '18px';
    ring.style.width  = '52px';
    ring.style.height = '52px';
  });
  el.addEventListener('mouseleave', function () {
    cur.style.width   = '10px';
    cur.style.height  = '10px';
    ring.style.width  = '36px';
    ring.style.height = '36px';
  });
});

/* ── NAVBAR: add .scrolled class on scroll ── */
window.addEventListener('scroll', function () {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 40);
});

/* ── SCROLL REVEAL (IntersectionObserver) ── */
var revealObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (e) {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.fade-up, .fade-left, .fade-right').forEach(function (el) {
  revealObserver.observe(el);
});

/* ── COUNT-UP ANIMATION ── */
function countUp(el, target, decimals, duration) {
  var start = 0;
  var step  = target / (duration / 16);
  var timer = setInterval(function () {
    start += step;
    if (start >= target) {
      start = target;
      clearInterval(timer);
    }
    el.textContent = decimals > 0 ? start.toFixed(decimals) : Math.floor(start);
  }, 16);
}

var countObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (e) {
    if (e.isIntersecting) {
      var el  = e.target;
      var val = parseFloat(el.dataset.count);
      var dec = parseInt(el.dataset.dec) || 0;
      countUp(el, val, dec, 1400);
      countObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-count]').forEach(function (el) {
  countObserver.observe(el);
});

/* ── PROGRESS BAR ANIMATION ── */
var progressObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (e) {
    if (e.isIntersecting) {
      e.target.style.width = e.target.dataset.pct + '%';
      progressObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.progress-fill').forEach(function (el) {
  progressObserver.observe(el);
});

/* ── RESPONSIVE HERO GRID ── */
function fixHero() {
  var g = document.getElementById('hero-grid');
  if (g) {
    g.style.gridTemplateColumns = window.innerWidth <= 960 ? '1fr' : '1fr 420px';
  }
}
fixHero();
window.addEventListener('resize', fixHero);

/* ── SMOOTH SCROLL WITH OFFSET ── */
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
  anchor.addEventListener('click', function (e) {
    var target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
    }
  });
});
