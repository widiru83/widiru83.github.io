(function () {
  var ALLOWED_HOSTS = {
    'widirustudio.com': true,
    'www.widirustudio.com': true
  };
  if (window.location.hostname === 'widiru83.github.io') {
    window.location.replace(
      'https://widirustudio.com' +
        window.location.pathname +
        window.location.search +
        window.location.hash
    );
  }
  var isEmbedded = false;
  try {
    isEmbedded = window.self !== window.top;
  } catch (e) {
    isEmbedded = true;
  }
  if (isEmbedded || window.location.protocol === 'file:' || !ALLOWED_HOSTS[window.location.hostname]) {
    document.body.innerHTML =
      '<div style="font-family:system-ui,sans-serif;max-width:520px;margin:80px auto;padding:24px;border:1px solid #cbd5e1;border-radius:10px;background:#fff;color:#0f172a;">' +
      '<h2 style="margin:0 0 10px;font-size:20px;">Unauthorized Mirror / Framing Blocked</h2>' +
      '<p style="margin:0 0 16px;color:#475569;font-size:14px;line-height:1.5;">Widiru Studio Hub is only authorized to run from its official origin.</p>' +
      '<a href="https://widirustudio.com/" style="color:#0066cc;font-weight:700;text-decoration:none;">Open Official Widiru Studio Hub →</a>' +
      '</div>';
    return;
  }

  var root = document.getElementById('hero-slideshow');
  if (!root) return;
  var slides = Array.prototype.slice.call(root.querySelectorAll('.hero-slide'));
  var tabs = Array.prototype.slice.call(root.querySelectorAll('.hero-tab'));
  var prevBtn = document.getElementById('hero-prev');
  var nextBtn = document.getElementById('hero-next');
  var counter = document.getElementById('hero-counter');
  var current = 0;
  var timer = null;
  var total = slides.length;

  function show(index) {
    current = (index + total) % total;
    slides.forEach(function (el, i) {
      el.classList.toggle('is-active', i === current);
    });
    tabs.forEach(function (tab, i) {
      var active = i === current;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    if (counter) {
      counter.textContent = (current + 1 < 10 ? '0' : '') + (current + 1) + ' / ' + (total < 10 ? '0' : '') + total;
    }
  }

  function startAuto() {
    stopAuto();
    timer = window.setInterval(function () {
      show(current + 1);
    }, 6500);
  }

  function stopAuto() {
    if (timer) {
      window.clearInterval(timer);
      timer = null;
    }
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var idx = parseInt(tab.getAttribute('data-slide-to'), 10);
      if (!isNaN(idx)) {
        show(idx);
        startAuto();
      }
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', function () {
      show(current - 1);
      startAuto();
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      show(current + 1);
      startAuto();
    });
  }

  root.addEventListener('mouseenter', stopAuto);
  root.addEventListener('mouseleave', startAuto);
  root.addEventListener('focusin', stopAuto);
  root.addEventListener('focusout', startAuto);
  root.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { show(current - 1); startAuto(); }
    if (e.key === 'ArrowRight') { show(current + 1); startAuto(); }
  });

  startAuto();
})();
