// Catalogue filter: one button active at a time, rows carry data-cat="solo chamber ...".
(function () {
  var list = document.getElementById('catalogue');
  if (!list) return;
  var rows = Array.prototype.slice.call(list.children);
  var buttons = Array.prototype.slice.call(document.querySelectorAll('.filters button'));
  var count = document.getElementById('count');

  function apply(filter) {
    var shown = 0;
    rows.forEach(function (row) {
      var cats = (row.getAttribute('data-cat') || '').split(' ');
      var show = filter === 'all' || cats.indexOf(filter) !== -1;
      row.hidden = !show;
      if (show) shown += 1;
    });
    buttons.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-filter') === filter));
    });
    count.textContent = shown + (shown === 1 ? ' work' : ' works');
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () { apply(b.getAttribute('data-filter')); });
  });
})();

// Players load only when asked for, so no third-party request happens on page load.
(function () {
  var links = document.querySelectorAll('.embed a.load');
  Array.prototype.forEach.call(links, function (a) {
    a.addEventListener('click', function (e) {
      var src = a.getAttribute('data-embed');
      if (!src) return;
      e.preventDefault();
      var f = document.createElement('iframe');
      f.src = src;
      f.title = a.getAttribute('data-title') || 'Player';
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.setAttribute('allowfullscreen', '');
      if (a.getAttribute('data-kind') === 'audio') f.className = 'audio';
      var box = a.parentNode;
      box.innerHTML = '';
      box.appendChild(f);
    });
  });
})();

/* audio player */
(function () {
  function fmt(s) { if (!isFinite(s)) return '0:00'; s = Math.floor(s); return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }
  document.querySelectorAll('[data-player]').forEach(function (p) {
    var a = p.querySelector('audio'), b = p.querySelector('.player-btn'), r = p.querySelector('.player-bar'), t = p.querySelector('.player-time');
    if (!a || !b || !r) return;
    var label = b.getAttribute('aria-label').replace(/^Play /, '');
    function show() { t.textContent = fmt(a.currentTime) + (isFinite(a.duration) ? ' / ' + fmt(a.duration) : ''); }
    b.addEventListener('click', function () { if (a.paused) { a.play(); } else { a.pause(); } });
    a.addEventListener('play', function () { b.textContent = 'Pause'; b.setAttribute('aria-label', 'Pause ' + label); });
    a.addEventListener('pause', function () { b.textContent = 'Play'; b.setAttribute('aria-label', 'Play ' + label); });
    a.addEventListener('loadedmetadata', show);
    a.addEventListener('timeupdate', function () { if (isFinite(a.duration) && a.duration > 0) r.value = Math.round(1000 * a.currentTime / a.duration); show(); });
    a.addEventListener('ended', function () { r.value = 0; a.currentTime = 0; });
    r.addEventListener('input', function () { if (isFinite(a.duration)) a.currentTime = a.duration * r.value / 1000; });
  });
})();

/* texts: the newest text shows its opening paragraphs, the rest unfolds in place */
(function () {
  var KEEP = 3;
  document.querySelectorAll('[data-fold]').forEach(function (art) {
    var body = art.querySelector('.prose');
    if (!body || body.children.length < KEEP + 2) { return; }
    var rest = Array.prototype.slice.call(body.children, KEEP);
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'text-more';
    function set(open) {
      rest.forEach(function (el) { el.hidden = !open; });
      btn.textContent = open ? 'Show less' : 'Read the rest';
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') !== 'true';
      set(open);
      if (!open) { art.scrollIntoView({ block: 'start' }); }
    });
    set(false);
    art.appendChild(btn);
  });
})();

/* contact form: show that it is sending, and bring the result into view after the reload */
(function () {
  var box = document.querySelector('.contact-form');
  if (!box) return;
  var form = box.querySelector('form');
  var button = box.querySelector('button[type=submit]');
  if (form && button) {
    var label = button.textContent;
    form.addEventListener('submit', function () {
      button.textContent = 'Sending…';
      setTimeout(function () { button.disabled = true; }, 0);
    });
    window.addEventListener('pageshow', function () { button.disabled = false; button.textContent = label; });
  }
  var note = box.querySelector('.notices');
  if (!note) return;
  note.setAttribute('role', 'status');
  note.setAttribute('tabindex', '-1');
  var show = function () { note.scrollIntoView({ block: 'center' }); note.focus({ preventScroll: true }); };
  show();
  window.addEventListener('load', show);
})();
