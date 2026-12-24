/* Masterbrand motion: drag-to-scroll with momentum for the brand-family rail.
   Direct scrollLeft updates (no CSS variables), velocity-based fling,
   respects prefers-reduced-motion and fine-pointer only. */
(function () {
  'use strict';

  var rail = document.getElementById('brandFamily');
  if (!rail) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!window.matchMedia('(pointer: fine)').matches) return;

  var down = false;
  var startX = 0;
  var startScroll = 0;
  var lastX = 0;
  var lastT = 0;
  var velocity = 0;
  var raf = 0;

  function stopMomentum() {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  }

  rail.addEventListener('pointerdown', function (e) {
    down = true;
    stopMomentum();
    rail.classList.add('dragging');
    startX = lastX = e.clientX;
    startScroll = rail.scrollLeft;
    lastT = performance.now();
    velocity = 0;
    try { rail.setPointerCapture(e.pointerId); } catch (err) { /* older engines */ }
  });

  rail.addEventListener('pointermove', function (e) {
    if (!down) return;
    rail.scrollLeft = startScroll - (e.clientX - startX);
    var now = performance.now();
    var dt = Math.max(now - lastT, 1);
    velocity = (e.clientX - lastX) / dt;
    lastX = e.clientX;
    lastT = now;
  });

  function end() {
    if (!down) return;
    down = false;
    rail.classList.remove('dragging');
    var v = -velocity * 16;
    if (Math.abs(v) <= 0.5) return;
    function step() {
      if (down || Math.abs(v) < 0.5) { raf = 0; return; }
      rail.scrollLeft += v;
      v *= 0.94;
      raf = requestAnimationFrame(step);
    }
    raf = requestAnimationFrame(step);
  }

  rail.addEventListener('pointerup', end);
  rail.addEventListener('pointercancel', end);
})();
