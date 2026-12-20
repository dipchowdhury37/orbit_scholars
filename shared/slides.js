/* ===== Shared slide engine =====
   SlideEngine.mount(viewerEl, html) fills the deck and starts it.
   SlideEngine.unmount() stops it. */
window.SlideEngine = (function () {
  var cleanup = null;

  function mount(root, html, init) {
    unmount();
    var deck = root.querySelector('.deck');
    var bar = root.querySelector('.progress');
    var counter = root.querySelector('.counter');
    var dotsBox = root.querySelector('.dots');
    deck.innerHTML = html;
    deck.scrollTop = 0;
    dotsBox.innerHTML = '';
    var slides = Array.prototype.slice.call(deck.querySelectorAll('.slide'));
    var index = 0;

    slides.forEach(function (s, i) {
      var b = document.createElement('button');
      b.setAttribute('aria-label', 'Go to slide ' + (i + 1));
      b.addEventListener('click', function () { go(i); });
      dotsBox.appendChild(b);
    });
    var dots = dotsBox.querySelectorAll('button');

    function go(i) {
      i = Math.max(0, Math.min(slides.length - 1, i));
      slides[i].scrollIntoView({ behavior: 'smooth' });
    }
    function setActive(i) {
      index = i;
      slides.forEach(function (s, k) { s.classList.toggle('active', k === i); });
      dots.forEach(function (d, k) { d.classList.toggle('on', k === i); });
      bar.style.width = ((i + 1) / slides.length * 100) + '%';
      counter.textContent = (i + 1) + ' / ' + slides.length;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && e.intersectionRatio > 0.55) setActive(slides.indexOf(e.target));
      });
    }, { root: deck, threshold: [0.55] });
    slides.forEach(function (s) { io.observe(s); });
    setActive(0);

    function onKey(e) {
      var t = e.target.tagName, k = e.key;
      if (t === 'INPUT' || t === 'TEXTAREA') return;
      if (k === 'ArrowDown' || k === 'ArrowRight' || k === 'PageDown' || (k === ' ' && t !== 'BUTTON')) { e.preventDefault(); go(index + 1); }
      else if (k === 'ArrowUp' || k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); go(index - 1); }
      else if (k === 'Home') { go(0); }
      else if (k === 'End') { go(slides.length - 1); }
      else if (k === 'f' || k === 'F') { toggleFs(); }
    }
    document.addEventListener('keydown', onKey);

    function toggleFs() {
      if (!document.fullscreenElement) { if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen(); }
      else document.exitFullscreen();
    }
    var fs = root.querySelector('.fs');
    fs.onclick = toggleFs;

    widgets(deck);
    var userCleanup = init ? init(deck, slides) : null;

    cleanup = function () {
      if (typeof userCleanup === 'function') userCleanup();
      document.removeEventListener('keydown', onKey);
      io.disconnect();
      fs.onclick = null;
      timers.forEach(clearInterval); timers = [];
      deck.innerHTML = '';
      if (document.fullscreenElement) document.exitFullscreen();
    };
  }

  function unmount() { if (cleanup) { cleanup(); cleanup = null; } }

  var timers = [];

  /* ---------- interactive widgets ---------- */
  function widgets(deck) {
    deck.querySelectorAll('.rcard').forEach(function (c) {
      c.addEventListener('click', function () { c.classList.toggle('open'); });
    });

    deck.querySelectorAll('.flip').forEach(function (c) {
      c.addEventListener('click', function () { c.classList.toggle('on'); });
    });

    deck.querySelectorAll('.quiz').forEach(function (q) {
      var answer = Number(q.dataset.answer);
      var fb = q.parentElement.querySelector('.feedback');
      var opts = q.querySelectorAll('.opt');
      opts.forEach(function (o, i) {
        o.addEventListener('click', function () {
          if (i === answer) {
            o.classList.add('right');
            fb.textContent = q.dataset.good || 'Correct!';
            fb.style.color = 'var(--good)';
            opts.forEach(function (x) { x.disabled = true; });
          } else {
            o.classList.remove('wrong'); void o.offsetWidth; o.classList.add('wrong');
            fb.textContent = q.dataset.bad || 'Try again';
            fb.style.color = 'var(--bad)';
          }
        });
      });
    });

    deck.querySelectorAll('.poll').forEach(function (p) {
      var bars = p.querySelectorAll('.pbar');
      var votes = Array.prototype.map.call(bars, function () { return 0; });
      bars.forEach(function (b, i) {
        b.addEventListener('click', function () {
          votes[i]++;
          var total = votes.reduce(function (a, c) { return a + c; }, 0);
          bars.forEach(function (x, k) {
            var pct = Math.round(votes[k] / total * 100);
            x.querySelector('i').style.width = pct + '%';
            x.querySelector('.pct').textContent = votes[k] ? pct + '%' : '';
          });
        });
      });
    });

    deck.querySelectorAll('.timer').forEach(function (t) {
      var out = t.querySelector('.big');
      var start = Number(t.dataset.seconds) || 60, left = start, id = null;
      function draw() { out.textContent = Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0'); }
      function stop() { clearInterval(id); id = null; }
      draw();
      t.querySelector('[data-act="start"]').addEventListener('click', function () {
        if (id) return;
        id = setInterval(function () { left--; draw(); if (left <= 0) stop(); }, 1000);
        timers.push(id);
      });
      t.querySelector('[data-act="pause"]').addEventListener('click', stop);
      t.querySelector('[data-act="reset"]').addEventListener('click', function () { stop(); left = start; draw(); });
    });

    deck.querySelectorAll('.picker').forEach(function (p) {
      var out = p.querySelector('.pick');
      p.querySelector('.btn').addEventListener('click', function () {
        var names = (p.dataset.names || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean);
        if (!names.length) { out.textContent = 'Add names in the slide'; return; }
        var n = 0, id = setInterval(function () {
          out.textContent = names[Math.floor(Math.random() * names.length)];
          if (++n > 22) clearInterval(id);
        }, 70);
      });
    });
  }

  return { mount: mount, unmount: unmount };
})();
