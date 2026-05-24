/* ─── 3D Kart Tilt Effect ─── */
(function () {
  var container = document.getElementById('kartContainer');
  var inner     = document.getElementById('kartInner');
  if (!container || !inner) return;

  container.addEventListener('mousemove', function (e) {
    var rect = container.getBoundingClientRect();
    var x    = e.clientX - rect.left;
    var y    = e.clientY - rect.top;
    var cx   = rect.width  / 2;
    var cy   = rect.height / 2;
    var rotX = ((y - cy) / cy) * -9;
    var rotY = ((x - cx) / cx) *  9;
    inner.style.transform =
      'perspective(800px) rotateX(' + rotX + 'deg) rotateY(' + rotY + 'deg)';
  });

  container.addEventListener('mouseleave', function () {
    inner.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg)';
  });
})();

/* ─── Scroll Entrance Animations (IntersectionObserver) ─── */
(function () {
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.fade-in').forEach(function (el) {
    observer.observe(el);
  });
})();

/* ─── Scroll-to-Top Button ─── */
(function () {
  var btn = document.getElementById('scrollTop');
  if (!btn) return;

  window.addEventListener('scroll', function () {
    if (window.scrollY > 450) {
      btn.classList.add('show');
    } else {
      btn.classList.remove('show');
    }
  }, { passive: true });

  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

/* ─── Active Nav Link Highlight on Scroll ─── */
(function () {
  var sections = document.querySelectorAll('section[id]');
  var links    = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', function () {
    var scrollY = window.scrollY + 120;
    sections.forEach(function (sec) {
      if (scrollY >= sec.offsetTop && scrollY < sec.offsetTop + sec.offsetHeight) {
        links.forEach(function (a) { a.style.color = ''; });
        var active = document.querySelector('.nav-links a[href=\"#' + sec.id + '\"]');
        if (active) active.style.color = 'var(--accent)';
      }
    });
  }, { passive: true });
})();
