(function () {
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
