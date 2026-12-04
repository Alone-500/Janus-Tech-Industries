/* Progressive enhancement only: every link and all content work without this file. */
(function () {
  'use strict';

  /* Editable WhatsApp draft */
  var text = document.getElementById('wa-text');
  var link = document.getElementById('wa-draft');
  if (text && link) {
    var sync = function () {
      var value = text.value.trim();
      link.href = link.dataset.base + (value ? '?text=' + encodeURIComponent(value) : '');
    };
    text.closest('.draft-edit').hidden = false;
    document.querySelector('.draft-fallback').hidden = true;
    text.addEventListener('input', sync);
    sync();
  }

  /* On-demand live previews. The poster stays in place unless a frame loads.
     Browsers do not reveal HTTP errors or embed refusals for cross-origin frames,
     so "Close preview" and the direct link are always available. */
  var TIMEOUT = 12000;
  document.querySelectorAll('.preview').forEach(function (box) {
    var tools = box.querySelector('.preview-tools');
    var load = box.querySelector('.preview-load');
    var close = box.querySelector('.preview-close');
    var status = box.querySelector('.preview-status');
    var frame = null, timer = 0, attempt = 0;
    tools.hidden = false;

    function reset(message, refocus) {
      attempt++;
      clearTimeout(timer);
      if (frame) frame.remove();
      frame = null;
      box.classList.remove('is-live');
      load.hidden = false;
      load.removeAttribute('aria-disabled');
      close.hidden = true;
      status.textContent = message || '';
      if (refocus) load.focus();
    }
    function fail() { reset('The preview did not load. Use "View live site" to open the project.'); }

    load.addEventListener('click', function () {
      if (load.getAttribute('aria-disabled')) return;
      var mine = ++attempt;
      var abort = window.AbortController ? new AbortController() : null;
      load.setAttribute('aria-disabled', 'true');
      status.textContent = 'Loading preview…';
      close.hidden = false;
      timer = setTimeout(function () { if (abort) abort.abort(); fail(); }, TIMEOUT);

      /* reachability check first: a frame fires "load" even for network error pages */
      fetch(box.dataset.src, { mode: 'no-cors', signal: abort ? abort.signal : undefined }).then(function () {
        if (mine !== attempt) return;
        frame = document.createElement('iframe');
        frame.title = box.dataset.title;
        frame.setAttribute('sandbox', 'allow-same-origin allow-scripts');
        frame.addEventListener('load', function () {
          if (mine !== attempt) return;
          clearTimeout(timer);
          box.classList.add('is-live');
          load.hidden = true;
          status.textContent = 'Preview loaded. If it looks blank, close it and open the live site.';
        });
        frame.src = box.dataset.src;
        box.insertBefore(frame, tools);
      }).catch(function () { if (mine === attempt) fail(); });
    });
    close.addEventListener('click', function () { reset('', true); });
  });

  /* One ripple per press on buttons and project cards */
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  document.addEventListener('pointerdown', function (event) {
    if (calm.matches || event.button !== 0 || !event.target.closest) return;
    var hit = event.target.closest('.btn, .btn-ghost, .featured-item');
    if (!hit) return;
    var host = hit.querySelector('.poster') || hit;
    var box = host.getBoundingClientRect();
    var size = 2 * Math.hypot(box.width, box.height);
    var ring = document.createElement('span');
    ring.className = 'ripple';
    ring.setAttribute('aria-hidden', 'true');
    ring.style.width = ring.style.height = size + 'px';
    ring.style.left = (event.clientX - box.left - size / 2) + 'px';
    ring.style.top = (event.clientY - box.top - size / 2) + 'px';
    host.appendChild(ring);
    setTimeout(function () { ring.remove(); }, 700);
  });
})();
