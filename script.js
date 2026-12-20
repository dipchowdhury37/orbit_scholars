(function () {
  var body = document.body;
  var folders = document.querySelectorAll('.folder');
  var layers = {};
  document.querySelectorAll('.bg-layer').forEach(function (l) { layers[l.dataset.for] = l; });

  // Preload GIFs so the background switches instantly on hover
  document.querySelectorAll('.bg-layer').forEach(function (l) {
    var m = l.style.backgroundImage.match(/url\(["']?(.*?)["']?\)/);
    if (m) { var i = new Image(); i.src = m[1]; }
  });

  // Still photo of the coaching center: images/center.jpg (or .png / .webp)
  (function () {
    var idle = document.getElementById('bgIdle');
    var tries = ['images/profile-pic/center.png', 'images/center.jpg', 'images/center.png', 'images/center.webp', 'images/center.jpeg'];
    (function next() {
      if (!tries.length) return;
      var src = tries.shift(), im = new Image();
      im.onload = function () { idle.style.setProperty('--idle-img', 'url("' + src + '")'); idle.classList.add('ready'); body.classList.add('has-idle'); };
      im.onerror = next;
      im.src = src;
    })();
  })();

  function showBg(id) {
    Object.keys(layers).forEach(function (k) { layers[k].classList.toggle('on', k === id); });
    body.classList.add('hovering');
  }
  function hideBg() {
    Object.keys(layers).forEach(function (k) { layers[k].classList.remove('on'); });
    body.classList.remove('hovering');
  }

  var panel = document.getElementById('panel');
  var avatar = document.getElementById('avatar');
  var panelName = document.getElementById('panelName');
  var panelSub = document.getElementById('panelSub');
  var presList = document.getElementById('presList');
  var viewer = document.getElementById('viewer');
  var current = null;
  var viewing = false;

  folders.forEach(function (f) {
    f.addEventListener('mouseenter', function () { showBg(f.dataset.id); });
    f.addEventListener('focus',      function () { showBg(f.dataset.id); });
    f.addEventListener('mouseleave', hideBg);
    f.addEventListener('blur',       hideBg);
    f.addEventListener('click',      function () { openFolder(f); });
  });

  function fillPanel(id) {
    var t = window.TEACHERS[id];
    avatar.src = t.photo; avatar.alt = t.name;
    panelName.textContent = t.name;
    panelSub.textContent = t.presentations.length ? 'Presentations' : 'No presentations yet';
    presList.innerHTML = '';
    t.presentations.forEach(function (p, i) {
      var b = document.createElement('button');
      b.className = 'pcard'; b.style.setProperty('--i', i);
      b.innerHTML = '<span class="num">' + (i + 1) + '</span><h3></h3><p></p><span class="go">Open &rarr;</span>';
      b.querySelector('h3').textContent = p.title;
      b.querySelector('p').textContent = p.desc || '';
      b.addEventListener('click', function () { openDeck(p.id); });
      presList.appendChild(b);
    });
  }

  function openFolder(f) {
    if (current) return;
    current = f;
    var r = f.getBoundingClientRect();
    panel.style.setProperty('--ox', (r.left + r.width / 2) + 'px');
    panel.style.setProperty('--oy', (r.top + r.height / 2) + 'px');
    fillPanel(f.dataset.id);
    panel.scrollTop = 0;
    f.classList.add('opening');                 // lid opens
    setTimeout(function () {                    // then the folder expands into the panel
      body.classList.add('panel-open');
      panel.classList.add('show');
      panel.setAttribute('aria-hidden', 'false');
    }, 450);
  }

  function closeFolder() {
    if (!current) return;
    panel.classList.remove('show');
    panel.setAttribute('aria-hidden', 'true');
    body.classList.remove('panel-open');
    var f = current;
    setTimeout(function () { f.classList.remove('opening'); current = null; }, 750);
  }

  function openDeck(id) {
    var html = window.DECKS && window.DECKS[id];
    if (!html) return;
    SlideEngine.mount(viewer, html, window.DECK_INIT && window.DECK_INIT[id]);
    viewer.classList.add('open');
    viewer.setAttribute('aria-hidden', 'false');
    viewing = true;
  }
  function closeDeck() {
    if (!viewing) return;
    viewer.classList.remove('open');
    viewer.setAttribute('aria-hidden', 'true');
    viewing = false;
    setTimeout(function () { if (!viewing) SlideEngine.unmount(); }, 500);
  }

  document.getElementById('back').addEventListener('click', closeFolder);
  document.getElementById('vClose').addEventListener('click', closeDeck);
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (viewing) closeDeck(); else closeFolder();
  });
})();
