/* ===== পৃথিবীর গতি ও ঋতু পরিবর্তন — ৭টি স্লাইড (বাংলা) =====
   সবকিছু SVG + CSS + JavaScript দিয়ে আঁকা, কোনো সাউন্ড নেই। */
window.DECKS = window.DECKS || {};
window.DECK_INIT = window.DECK_INIT || {};

window.DECKS['zunayed-1'] = `
<style>
.d-earth-spin{animation:espin var(--dur,30s) linear infinite}
@keyframes espin{from{transform:translateX(0)}to{transform:translateX(var(--w))}}
.d-star{animation:twk 3s ease-in-out infinite}
@keyframes twk{50%{opacity:.25}}
.d-orb{animation:orb 9s linear infinite}
@keyframes orb{to{transform:rotate(360deg)}}
.d-ray{stroke:#ffd166;stroke-width:2.5;stroke-dasharray:10 8;animation:rdash .7s linear infinite}
@keyframes rdash{to{stroke-dashoffset:-18}}
.d-pulse{animation:pls 1.6s ease-out infinite;transform-box:fill-box;transform-origin:center}
@keyframes pls{from{transform:scale(.6);opacity:.9}to{transform:scale(2.4);opacity:0}}

.slide.tight{padding:3vh 4vw}
.slide.tight h2{font-size:clamp(1.5rem,3.1vw,2.6rem);margin-bottom:1vh}
.slide.tight .tag{margin-bottom:1vh}
.hero-row{display:flex;gap:4vw;align-items:center;justify-content:center;flex-wrap:wrap}
.hero-text{text-align:left;max-width:36ch}
.hero-text h1{font-size:clamp(2.2rem,5vw,4.2rem)}
.hero-art svg{width:min(44vw,500px);height:auto;display:block}
.small{font-size:clamp(.95rem,1.4vw,1.15rem)}
.fig{width:min(1000px,96%)}
.fig svg{display:block;width:100%;height:min(50vh,440px)}
.fig.sm svg{height:min(48vh,420px)}
.ctl{display:flex;gap:14px;align-items:center;justify-content:center;flex-wrap:wrap;margin-top:1vh}
.ctl input[type=range]{width:min(380px,60vw);accent-color:#f2b84b}
.readout{font-size:clamp(1.25rem,2.4vw,1.9rem);font-weight:700;color:#f2b84b;min-width:8.5em;text-align:center}
.chips{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-top:1.2vh}
.chip{padding:5px 14px;border-radius:999px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);font-size:clamp(.9rem,1.3vw,1.05rem)}
.chip b{color:#f2b84b}
.note{color:#a9a6b8;font-size:clamp(.9rem,1.25vw,1.05rem);margin-top:1vh;max-width:70ch}
.pill{display:inline-block;padding:3px 14px;border-radius:999px;font-weight:700;font-size:1rem}
.pill.day{background:#ffd166;color:#2b1d02}.pill.night{background:#2a3470;color:#d6dcff}
.pill.eq{background:#4cd98a;color:#06301b}
.btn.sel{background:#4cd98a;color:#06301b}
svg text{font-family:inherit;fill:#f4f1ea}
svg .lbl{font-size:17px;fill:#cfd3ea;paint-order:stroke;stroke:#0e1124;stroke-width:4px;stroke-linejoin:round}
svg.orbit .lbl{font-size:20px}
svg.orbit .lbl.sub{font-size:16px}
svg.orbit .lbl.hot{font-size:20px}
svg .lbl.hot{fill:#ffd166;font-weight:700}
svg .lbl.sub{font-size:14px;fill:#9aa0c8}
svg .lbl.sub.hot{fill:#ffd166}
.dcard{width:min(400px,42vw);padding:18px 20px;min-height:0}
.dcard svg{width:150px;height:150px;display:block;margin:0 auto 6px}
.dcard .q{font-size:clamp(1.3rem,2.2vw,1.8rem)}
.dcard .sub{color:#f2b84b;font-weight:600;margin-top:2px}
.dcard .a{font-size:clamp(.95rem,1.35vw,1.15rem);color:#d6d3e4}
.seasonwrap{display:flex;gap:2vw;align-items:center;justify-content:center;flex-wrap:wrap;width:100%}
.seasonwrap .fig{flex:1 1 520px;max-width:760px}
.panel6{flex:1 1 300px;max-width:420px;text-align:left;display:grid;gap:10px}
.stations{display:flex;gap:8px;flex-wrap:wrap}
.stations .btn{padding:8px 14px;font-size:.95rem}
.hemi{padding:12px 16px;border-radius:14px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14)}
.hemi h4{font-size:.95rem;color:#a9a6b8;font-weight:500}
.hemi .season{font-size:clamp(1.5rem,2.6vw,2.2rem);font-weight:700;transition:color .4s}
.season.s-sum{color:#ff9a4d}.season.s-win{color:#7fb7ff}.season.s-spr{color:#6fe29a}.season.s-aut{color:#e8c25a}
.sunat{font-size:clamp(.95rem,1.35vw,1.1rem);color:#d6d3e4}
.sumlist{display:grid;gap:10px;text-align:left}
.sumitem{padding:12px 16px;border-radius:14px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);font-size:clamp(1rem,1.5vw,1.25rem)}
.sumitem b{color:#f2b84b}
.final{display:flex;gap:3vw;align-items:flex-start;justify-content:center;flex-wrap:wrap;width:100%;margin-top:1vh}
.final>div{flex:1 1 340px;max-width:520px}
.qbox{text-align:left}
.qbox .qn{color:#a9a6b8;font-size:.95rem}
.qbox .qt{font-size:clamp(1.15rem,1.9vw,1.5rem);font-weight:600;margin:4px 0 10px}
.qbox .quiz{width:100%;margin-top:0}
.qbox .opt{font-size:clamp(.95rem,1.4vw,1.15rem);padding:12px 16px}
.qbox .exp{min-height:1.5em;margin-top:8px;font-weight:600}
</style>

<!-- ১ · শিরোনাম -->
<section class="slide" id="sl1">
  <div class="hero-row">
    <div class="hero-text">
      <span class="tag rv" data-anim="down">ORBIT Scholar's</span>
      <h1 class="rv" data-anim="blur" data-d="2">পৃথিবীর গতি ও <span class="hl">ঋতু পরিবর্তন</span></h1>
      <p class="lead rv" data-anim="up" data-d="4">আহ্নিক গতি · বার্ষিক গতি · ঋতুর রহস্য</p>
      <p class="lead small rv" data-anim="up" data-d="5">উপস্থাপনায়: Zunayed<br>পরের স্লাইডে যেতে ↓ বা → চাপো</p>
    </div>
    <div class="hero-art rv" data-anim="zoom" data-d="2"><svg id="s1svg" viewBox="-230 -200 460 400" role="img" aria-label="নিজ অক্ষে ঘূর্ণায়মান পৃথিবী"></svg></div>
  </div>
</section>

<!-- ২ · দুটি গতি -->
<section class="slide alt tight" id="sl2">
  <span class="tag rv" data-anim="down">ভূমিকা</span>
  <h2 class="rv" data-anim="down" data-d="1">পৃথিবী একসাথে দুটি গতিতে ঘুরছে</h2>
  <p class="lead rv" data-anim="up" data-d="2" style="margin-top:0">কার্ডে ক্লিক করে বিস্তারিত দেখো</p>
  <div class="cards">
    <button class="rcard dcard rv" data-anim="left" data-d="3">
      <svg id="c1svg" viewBox="-75 -75 150 150"></svg>
      <div class="q">আহ্নিক গতি</div><div class="sub">নিজ অক্ষে ঘোরা</div>
      <div class="a">পৃথিবী নিজের অক্ষের চারদিকে পশ্চিম থেকে পূর্বে ঘোরে। একবার ঘুরতে সময় লাগে প্রায় <b>২৪ ঘণ্টা</b>। এর ফলে হয় <b>দিন ও রাত</b>।</div>
    </button>
    <button class="rcard dcard rv" data-anim="right" data-d="4">
      <svg id="c2svg" viewBox="-75 -75 150 150"></svg>
      <div class="q">বার্ষিক গতি</div><div class="sub">সূর্যকে প্রদক্ষিণ</div>
      <div class="a">পৃথিবী সূর্যের চারদিকে ডিম্বাকার পথে ঘোরে। একবার ঘুরতে সময় লাগে <b>৩৬৫ দিন ৬ ঘণ্টা</b>। এর ফলে হয় <b>বছর</b> এবং (অক্ষের হেলানোর কারণে) <b>ঋতু পরিবর্তন</b>।</div>
    </button>
  </div>
</section>

<!-- ৩ · আহ্নিক গতি -->
<section class="slide tight" id="sl3">
  <span class="tag rv" data-anim="down">গতি ১</span>
  <h2 class="rv" data-anim="down" data-d="1">আহ্নিক গতি: নিজ অক্ষে ঘোরা</h2>
  <div class="fig rv" data-anim="zoom" data-d="2"><svg id="s3svg" viewBox="0 0 780 430"></svg></div>
  <div class="ctl rv" data-anim="up" data-d="3">
    <button class="btn" id="s3play">থামাও</button>
    <input type="range" id="s3rng" min="0" max="24" step="0.05" value="6" aria-label="দিনের সময়">
    <div class="readout" id="s3out"></div>
  </div>
  <div class="chips rv" data-anim="up" data-d="4">
    <span class="chip">সময়: <b>২৪ ঘণ্টা</b></span>
    <span class="chip">দিক: <b>পশ্চিম থেকে পূর্বে</b></span>
    <span class="chip">ফল: <b>দিন ও রাত</b></span>
  </div>
  <p class="note rv" data-anim="up" data-d="5">উত্তর মেরুর ওপর থেকে দেখা দৃশ্য। স্লাইডার টেনে সময় বদলাও, লাল বিন্দুটি আমাদের বাংলাদেশ।</p>
</section>

<!-- ৪ · বার্ষিক গতি -->
<section class="slide alt tight" id="sl4">
  <span class="tag rv" data-anim="down">গতি ২</span>
  <h2 class="rv" data-anim="down" data-d="1">বার্ষিক গতি: সূর্যের চারদিকে ঘোরা</h2>
  <div class="fig rv" data-anim="zoom" data-d="2"><svg id="s4svg"></svg></div>
  <div class="ctl rv" data-anim="up" data-d="3">
    <button class="btn" id="s4play">থামাও</button>
    <input type="range" id="s4rng" min="0" max="365" step="1" value="79" aria-label="বছরের দিন">
    <div class="readout" id="s4out"></div>
  </div>
  <div class="chips rv" data-anim="up" data-d="4">
    <span class="chip">সময়: <b>৩৬৫ দিন ৬ ঘণ্টা</b></span>
    <span class="chip">গতিবেগ: <b>প্রায় ৩০ কিমি/সেকেন্ড</b></span>
    <span class="chip">পথ: <b>ডিম্বাকার কক্ষপথ</b></span>
  </div>
  <p class="note rv" data-anim="up" data-d="5">প্রতি বছরে অতিরিক্ত ৬ ঘণ্টা জমে ৪ বছরে ১ দিন হয়। তাই প্রতি ৪ বছরে একবার অধিবর্ষ (লিপ ইয়ার), ফেব্রুয়ারি তখন ২৯ দিনের।</p>
</section>

<!-- ৫ · অক্ষের হেলানো -->
<section class="slide tight" id="sl5">
  <span class="tag rv" data-anim="down">ঋতুর কারণ ১</span>
  <h2 class="rv" data-anim="down" data-d="1">পৃথিবীর অক্ষ হেলানো <span class="hl">২৩.৫°</span></h2>
  <div class="fig sm rv" data-anim="zoom" data-d="2"><svg id="s5svg" viewBox="0 0 780 420"></svg></div>
  <div class="ctl rv" data-anim="up" data-d="3">
    <button class="btn sel" id="s5jun">২১ জুন</button>
    <button class="btn ghost" id="s5dec">২২ ডিসেম্বর</button>
    <input type="range" id="s5rng" min="0" max="45" step="0.5" value="23.5" aria-label="অক্ষের হেলানো">
    <div class="readout" id="s5tilt" style="min-width:4.5em"></div>
    <button class="btn ghost" id="s5zero">হেলানো না থাকলে?</button>
  </div>
  <p class="lead rv" data-anim="up" data-d="4" id="s5txt" style="font-size:clamp(1rem,1.7vw,1.35rem);margin-top:1vh"></p>
</section>

<!-- ৬ · ঋতু পরিবর্তন -->
<section class="slide alt tight" id="sl6">
  <span class="tag rv" data-anim="down">ঋতুর কারণ ২</span>
  <h2 class="rv" data-anim="down" data-d="1">হেলানো অক্ষ + বার্ষিক গতি = <span class="hl">ঋতু</span></h2>
  <div class="seasonwrap rv" data-anim="up" data-d="2">
    <div class="fig sm"><svg id="s6svg"></svg></div>
    <div class="panel6">
      <div class="stations" id="s6st">
        <button class="btn sel" data-d="171">২১ জুন</button>
        <button class="btn ghost" data-d="355">২২ ডিসেম্বর</button>
        <button class="btn ghost" data-d="79">২১ মার্চ</button>
        <button class="btn ghost" data-d="265">২৩ সেপ্টেম্বর</button>
      </div>
      <div class="hemi"><h4>উত্তর গোলার্ধ (বাংলাদেশ এখানে)</h4><div class="season" id="nS"></div><span class="pill" id="nP"></span></div>
      <div class="hemi"><h4>দক্ষিণ গোলার্ধ</h4><div class="season" id="sS"></div><span class="pill" id="sP"></span></div>
      <div class="sunat" id="s6at"></div>
    </div>
  </div>
  <p class="note rv" data-anim="up" data-d="4">আমাদের বাংলাদেশে আমরা ৬টি ঋতু দেখি: গ্রীষ্ম, বর্ষা, শরৎ, হেমন্ত, শীত ও বসন্ত।</p>
</section>

<!-- ৭ · কুইজ ও সারসংক্ষেপ -->
<section class="slide tight" id="sl7">
  <span class="tag rv" data-anim="down">ঝটপট যাচাই</span>
  <h2 class="rv" data-anim="down" data-d="1">সংক্ষেপে মনে রাখি</h2>
  <div class="final rv" data-anim="up" data-d="2">
    <div class="sumlist">
      <div class="sumitem"><b>আহ্নিক গতি</b> (২৪ ঘণ্টা) → দিন ও রাত</div>
      <div class="sumitem"><b>বার্ষিক গতি</b> (৩৬৫ দিন ৬ ঘণ্টা) → বছর</div>
      <div class="sumitem"><b>অক্ষ হেলানো ২৩.৫°</b> + বার্ষিক গতি → ঋতু পরিবর্তন</div>
    </div>
    <div class="qbox" id="qbox"></div>
  </div>
</section>
`;

/* ================== ইন্টারঅ্যাকশন ও অ্যানিমেশন ================== */
window.DECK_INIT['zunayed-1'] = function (deck) {
  var BN = '০১২৩৪৫৬৭৮৯';
  function bn(x) { return String(x).replace(/\d/g, function (d) { return BN[d]; }); }
  function $(s) { return deck.querySelector(s); }
  function slideOn(id) { return $(id).classList.contains('active'); }
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  var tasks = [], running = true, last = performance.now();
  function frame(now) {
    if (!running) return;
    var dt = Math.min(0.1, (now - last) / 1000); last = now;
    tasks.forEach(function (t) { t(dt); });
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  /* ---------- গোলক (পাশ থেকে দেখা, ঘূর্ণায়মান মহাদেশ) ---------- */
  function sphere(id, r, dur, tiltDeg) {
    var blobs = [[0.3, -0.35, 0.38, 0.26], [0.95, 0.25, 0.3, 0.46], [1.75, -0.15, 0.42, 0.3], [2.4, 0.4, 0.26, 0.2], [3.05, -0.4, 0.36, 0.22], [3.55, 0.12, 0.3, 0.4]];
    function strip(off) {
      return blobs.map(function (b) {
        return '<ellipse cx="' + (b[0] * r - r + off) + '" cy="' + (b[1] * r) + '" rx="' + (b[2] * r) + '" ry="' + (b[3] * r) + '" fill="#4fb36d"/>';
      }).join('');
    }
    return '<defs><clipPath id="' + id + 'c"><circle r="' + r + '"/></clipPath>' +
      '<radialGradient id="' + id + 'g" cx="35%" cy="35%" r="80%"><stop offset="0" stop-color="#7cc0ff"/><stop offset=".55" stop-color="#2f74d6"/><stop offset="1" stop-color="#12306b"/></radialGradient>' +
      '<radialGradient id="' + id + 's" cx="32%" cy="30%" r="85%"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient></defs>' +
      '<g transform="rotate(' + tiltDeg + ')"><g clip-path="url(#' + id + 'c)"><circle r="' + r + '" fill="url(#' + id + 'g)"/>' +
      '<g class="d-earth-spin" style="--w:' + (4 * r) + 'px;--dur:' + dur + 's">' + strip(-4 * r) + strip(0) + '</g></g>' +
      '<line y1="' + (-r - r * 0.28) + '" y2="' + (r + r * 0.28) + '" stroke="#ffd166" stroke-width="' + Math.max(1.5, r / 55) + '" stroke-dasharray="6 5" opacity=".9"/>' +
      '<circle cy="' + (-r - r * 0.28) + '" r="' + Math.max(3, r / 25) + '" fill="#ffd166"/></g>' +
      '<circle r="' + r + '" fill="url(#' + id + 's)"/><circle r="' + r + '" fill="none" stroke="#9fd0ff" stroke-opacity=".55" stroke-width="' + Math.max(1.5, r / 60) + '"/>';
  }

  /* ---------- স্লাইড ১ ---------- */
  (function () {
    var svg = $('#s1svg'), seed = 7;
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    var stars = '';
    for (var i = 0; i < 46; i++) {
      stars += '<circle class="d-star" cx="' + (-225 + rnd() * 450) + '" cy="' + (-195 + rnd() * 390) + '" r="' + (0.8 + rnd() * 1.6) + '" fill="#fff" opacity="' + (0.4 + rnd() * 0.5) + '" style="animation-delay:' + (rnd() * 3).toFixed(2) + 's"/>';
    }
    svg.innerHTML = stars +
      '<ellipse rx="215" ry="62" transform="rotate(-14)" fill="none" stroke="#7c8cff" stroke-opacity=".35" stroke-dasharray="4 7"/>' +
      sphere('h1', 120, 26, 23.5) +
      '<text x="-222" y="176" class="lbl hot" style="font-size:18px">২৩.৫° হেলানো অক্ষ</text>';
  })();

  /* ---------- স্লাইড ২: কার্ডের ছোট অ্যানিমেশন ---------- */
  $('#c1svg').innerHTML = sphere('c1', 50, 14, 23.5);
  $('#c2svg').innerHTML =
    '<defs><radialGradient id="c2sun"><stop offset="0" stop-color="#fff3c4"/><stop offset=".5" stop-color="#ffc94d"/><stop offset="1" stop-color="#ff9a1f" stop-opacity="0"/></radialGradient></defs>' +
    '<circle r="30" fill="url(#c2sun)"/><circle r="13" fill="#ffc94d"/>' +
    '<circle r="52" fill="none" stroke="#7c8cff" stroke-opacity=".5" stroke-dasharray="3 5"/>' +
    '<g class="d-orb"><circle cx="52" r="9" fill="#2f74d6" stroke="#9fd0ff" stroke-width="1.5"/><ellipse cx="50" cy="-1" rx="4" ry="3" fill="#4fb36d"/></g>';

  /* ---------- সময় ও তারিখ ---------- */
  function period(h) {
    if (h < 4) return 'গভীর রাত'; if (h < 6) return 'ভোর'; if (h < 12) return 'সকাল';
    if (h < 15) return 'দুপুর'; if (h < 18) return 'বিকাল'; if (h < 19) return 'সন্ধ্যা'; return 'রাত';
  }
  function clock(h) {
    var hh = Math.floor(h) % 24, mm = Math.floor((h % 1) * 60);
    var h12 = ((hh + 11) % 12) + 1;
    return period(h) + ' ' + bn(h12) + ':' + bn(('0' + mm).slice(-2));
  }
  var MD = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  var MN = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];
  function dateOf(d) {
    d = Math.floor(d) % 365;
    for (var m = 0; m < 12; m++) { if (d < MD[m]) return bn(d + 1) + ' ' + MN[m]; d -= MD[m]; }
    return '';
  }

  /* ---------- স্লাইড ৩: আহ্নিক গতি (ওপর থেকে দেখা) ---------- */
  (function () {
    var svg = $('#s3svg'), cx = 440, cy = 215, R = 135;
    var rays = '';
    for (var y = -R + 14; y <= R - 14; y += 28) {
      rays += '<line class="d-ray" x1="150" y1="' + (cy + y) + '" x2="' + (cx - Math.sqrt(R * R - y * y) - 8) + '" y2="' + (cy + y) + '"/>';
    }
    var blobs = [[0.62, 20, 0.26, 0.15], [0.68, 100, 0.2, 0.27], [0.55, 175, 0.3, 0.14], [0.72, 240, 0.22, 0.2], [0.45, 305, 0.2, 0.24], [0.82, 335, 0.14, 0.14]];
    var land = blobs.map(function (b) {
      var a = b[1] * Math.PI / 180;
      return '<ellipse cx="' + (b[0] * R * Math.cos(a)) + '" cy="' + (-b[0] * R * Math.sin(a)) + '" rx="' + (b[2] * R) + '" ry="' + (b[3] * R) + '" transform="rotate(' + (-b[1] + 90) + ' ' + (b[0] * R * Math.cos(a)) + ' ' + (-b[0] * R * Math.sin(a)) + ')" fill="#4fb36d"/>';
    }).join('');
    var Rr = R + 24, a1 = 62 * Math.PI / 180, a2 = 118 * Math.PI / 180;
    svg.innerHTML =
      '<defs><radialGradient id="s3sun"><stop offset="0" stop-color="#fff3c4"/><stop offset=".45" stop-color="#ffc94d"/><stop offset="1" stop-color="#ff9a1f" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="s3oc" cx="40%" cy="40%" r="75%"><stop offset="0" stop-color="#5aa6f5"/><stop offset="1" stop-color="#1c4fa3"/></radialGradient>' +
      '<clipPath id="s3cl"><circle cx="' + cx + '" cy="' + cy + '" r="' + R + '"/></clipPath>' +
      '<marker id="s3ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#ffd166"/></marker></defs>' +
      '<circle cx="30" cy="' + cy + '" r="150" fill="url(#s3sun)"/><circle cx="30" cy="' + cy + '" r="64" fill="#ffc94d"/>' +
      '<text x="30" y="' + (cy + 104) + '" class="lbl hot" text-anchor="middle" style="font-size:20px">সূর্য</text>' + rays +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="url(#s3oc)"/>' +
      '<g clip-path="url(#s3cl)"><g id="s3rot" transform="translate(' + cx + ',' + cy + ')">' + land +
      '<g transform="translate(' + (R * 0.88) + ',0)"><circle class="d-pulse" r="9" fill="#ff5d5d"/><circle r="8" fill="#ff5d5d" stroke="#fff" stroke-width="2.5"/></g></g>' +
      '<path d="M' + cx + ',' + (cy - R) + ' A' + R + ',' + R + ' 0 0 1 ' + cx + ',' + (cy + R) + ' Z" fill="#050818" opacity=".66"/></g>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="#9fd0ff" stroke-opacity=".6" stroke-width="2"/>' +
      '<line x1="' + cx + '" y1="' + (cy - R - 10) + '" x2="' + cx + '" y2="' + (cy + R + 10) + '" stroke="#fff" stroke-opacity=".35" stroke-dasharray="5 6"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="4" fill="#fff"/>' +
      '<path d="M' + (cx + Rr * Math.cos(a1)) + ',' + (cy - Rr * Math.sin(a1)) + ' A' + Rr + ',' + Rr + ' 0 0 0 ' + (cx + Rr * Math.cos(a2)) + ',' + (cy - Rr * Math.sin(a2)) + '" fill="none" stroke="#ffd166" stroke-width="3" marker-end="url(#s3ar)"/>' +
      '<text x="' + cx + '" y="' + (cy - Rr - 10) + '" class="lbl hot" text-anchor="middle">ঘূর্ণন: পশ্চিম → পূর্ব</text>' +
      '<text x="' + (cx - R * 0.5) + '" y="' + (cy + R + 66) + '" class="lbl" text-anchor="middle">দিনের অংশ</text>' +
      '<text x="' + (cx + R * 0.5) + '" y="' + (cy + R + 66) + '" class="lbl" text-anchor="middle">রাতের অংশ</text>' +
      '<text id="s3pl" class="lbl hot" text-anchor="middle" style="font-size:18px">বাংলাদেশ</text>';
    var rot = $('#s3rot'), pl = $('#s3pl'), rng = $('#s3rng'), out = $('#s3out'), btn = $('#s3play');
    var h = 6, playing = !reduce;
    btn.textContent = playing ? 'থামাও' : 'ঘোরাও';
    function draw() {
      var phi = Math.PI + (h - 12) / 24 * 2 * Math.PI;
      rot.setAttribute('transform', 'translate(' + cx + ',' + cy + ') rotate(' + (-phi * 180 / Math.PI) + ')');
      var px = cx + (R + 36) * Math.cos(phi), py = cy - (R + 36) * Math.sin(phi);
      pl.setAttribute('x', px); pl.setAttribute('y', py + 6);
      var day = Math.cos(phi) < 0;
      out.innerHTML = clock(h) + ' &nbsp;<span class="pill ' + (day ? 'day' : 'night') + '">' + (day ? 'দিন' : 'রাত') + '</span>';
      rng.value = h;
    }
    rng.addEventListener('input', function () { h = parseFloat(rng.value); playing = false; btn.textContent = 'ঘোরাও'; draw(); });
    btn.addEventListener('click', function () { playing = !playing; btn.textContent = playing ? 'থামাও' : 'ঘোরাও'; });
    tasks.push(function (dt) { if (playing && slideOn('#sl3')) { h = (h + dt * 2.4) % 24; draw(); } });
    draw();
  })();

  /* ---------- কক্ষপথের দৃশ্য (স্লাইড ৪ ও ৬) ---------- */
  function orbitScene(svg, p, withSeason) {
    var cx = 390, cy = 215, rx = 240, ry = 125, TILT = 23.5 * Math.PI / 180, L = 44;
    var ST = [
      { d: 79, t: '২১ মার্চ', s: 'উত্তরে বসন্ত', x: 390, y: 388, y2: 408, a: 'middle' },
      { d: 171, t: '২১ জুন', s: 'উত্তরে গ্রীষ্ম', x: 672, y: 212, y2: 233, a: 'start' },
      { d: 265, t: '২৩ সেপ্টেম্বর', s: 'উত্তরে শরৎ', x: 390, y: 32, y2: 52, a: 'middle' },
      { d: 355, t: '২২ ডিসেম্বর', s: 'উত্তরে শীত', x: 8, y: 208, y2: 229, a: 'start' }
    ];
    var labels = ST.map(function (s, i) {
      return '<text id="' + p + 'l' + i + '" class="lbl" x="' + s.x + '" y="' + s.y + '" text-anchor="' + s.a + '">' + s.t + '</text>' +
        (withSeason ? '<text id="' + p + 'm' + i + '" class="lbl sub" x="' + s.x + '" y="' + s.y2 + '" text-anchor="' + s.a + '">' + s.s + '</text>' : '');
    }).join('');
    var ticks = ST.map(function (s) {
      var t = Math.PI / 2 - 2 * Math.PI * (s.d - 79) / 365.25;
      return '<circle cx="' + (cx + rx * Math.cos(t)) + '" cy="' + (cy + ry * Math.sin(t)) + '" r="4" fill="#7c8cff" opacity=".8"/>';
    }).join('');
    svg.setAttribute('viewBox', '0 0 780 430'); svg.setAttribute('class', 'orbit');
    svg.innerHTML =
      '<defs><radialGradient id="' + p + 'sun"><stop offset="0" stop-color="#fff3c4"/><stop offset=".4" stop-color="#ffc94d"/><stop offset="1" stop-color="#ff9a1f" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="' + p + 'oc" cx="35%" cy="35%" r="80%"><stop offset="0" stop-color="#7cc0ff"/><stop offset="1" stop-color="#1c4fa3"/></radialGradient>' +
      '<clipPath id="' + p + 'cl"><circle r="26"/></clipPath></defs>' +
      '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="none" stroke="#7c8cff" stroke-opacity=".55" stroke-width="2" stroke-dasharray="6 7"/>' + ticks + labels +
      '<circle cx="' + cx + '" cy="' + cy + '" r="78" fill="url(#' + p + 'sun)"/><circle cx="' + cx + '" cy="' + cy + '" r="30" fill="#ffc94d"/>' +
      '<text x="' + cx + '" y="' + (cy + 62) + '" class="lbl hot" text-anchor="middle">সূর্য</text>' +
      '<g id="' + p + 'e"><circle r="26" fill="url(#' + p + 'oc)"/>' +
      '<g clip-path="url(#' + p + 'cl)"><ellipse cx="-8" cy="-8" rx="12" ry="8" fill="#4fb36d"/><ellipse cx="10" cy="9" rx="9" ry="12" fill="#4fb36d"/>' +
      '<g id="' + p + 'dk"><path d="M0,-26 A26,26 0 0 0 0,26 Z" fill="#050818" opacity=".7"/></g></g>' +
      '<circle r="26" fill="none" stroke="#9fd0ff" stroke-opacity=".7" stroke-width="1.5"/>' +
      '<line x1="' + (L * Math.sin(TILT)) + '" y1="' + (L * Math.cos(TILT)) + '" x2="' + (-L * Math.sin(TILT)) + '" y2="' + (-L * Math.cos(TILT)) + '" stroke="#ffd166" stroke-width="2.4"/>' +
      '<circle cx="' + (-L * Math.sin(TILT)) + '" cy="' + (-L * Math.cos(TILT)) + '" r="4" fill="#ffd166"/>' +
      '<text x="' + (-L * Math.sin(TILT) - 4) + '" y="' + (-L * Math.cos(TILT) - 8) + '" class="lbl hot" text-anchor="middle" style="font-size:18px">উ</text></g>';
    var eg = svg.querySelector('#' + p + 'e'), dk = svg.querySelector('#' + p + 'dk');
    function circ(a, b) { var d = Math.abs(a - b) % 365.25; return Math.min(d, 365.25 - d); }
    return {
      set: function (d) {
        d = ((d % 365.25) + 365.25) % 365.25;
        var t = Math.PI / 2 - 2 * Math.PI * (d - 79) / 365.25;
        var ex = cx + rx * Math.cos(t), ey = cy + ry * Math.sin(t);
        eg.setAttribute('transform', 'translate(' + ex + ',' + ey + ')');
        dk.setAttribute('transform', 'rotate(' + (Math.atan2(cy - ey, cx - ex) * 180 / Math.PI) + ')');
        ST.forEach(function (s, i) {
          var hot = circ(d, s.d) < 9;
          var a = svg.querySelector('#' + p + 'l' + i); a.setAttribute('class', 'lbl' + (hot ? ' hot' : ''));
          var b = svg.querySelector('#' + p + 'm' + i); if (b) b.setAttribute('class', 'lbl sub' + (hot ? ' hot' : ''));
        });
        return d;
      }
    };
  }

  /* ---------- স্লাইড ৪ ---------- */
  (function () {
    var sc = orbitScene($('#s4svg'), 'a', false);
    var rng = $('#s4rng'), out = $('#s4out'), btn = $('#s4play');
    var d = 79, playing = !reduce;
    btn.textContent = playing ? 'থামাও' : 'ঘোরাও';
    function draw() { d = sc.set(d); out.textContent = dateOf(d); rng.value = Math.round(d); }
    rng.addEventListener('input', function () { d = parseFloat(rng.value); playing = false; btn.textContent = 'ঘোরাও'; draw(); });
    btn.addEventListener('click', function () { playing = !playing; btn.textContent = playing ? 'থামাও' : 'ঘোরাও'; });
    tasks.push(function (dt) { if (playing && slideOn('#sl4')) { d += dt * 42; draw(); } });
    draw();
  })();

  /* ---------- স্লাইড ৫: অক্ষের হেলানো (পাশ থেকে দেখা) ---------- */
  (function () {
    var svg = $('#s5svg'), cx = 450, cy = 205, R = 125;
    var tilt = 23.5, sgn = 1;
    var rng = $('#s5rng'), tOut = $('#s5tilt'), txt = $('#s5txt');
    var bj = $('#s5jun'), bd = $('#s5dec'), bz = $('#s5zero');
    function f1(x) { return bn((Math.round(x * 10) / 10).toString()); }
    function draw() {
      var t = tilt * Math.PI / 180, ax = -sgn * Math.sin(t), ay = -Math.cos(t), ex = Math.cos(t), ey = -sgn * Math.sin(t);
      var rays = '';
      for (var y = -R - 60; y <= R + 60; y += 30) {
        var x2 = Math.abs(y) < R ? cx - Math.sqrt(R * R - y * y) - 4 : 720;
        rays += '<line class="d-ray" x1="110" y1="' + (cy + y) + '" x2="' + x2 + '" y2="' + (cy + y) + '" opacity="' + (Math.abs(y) < R ? 1 : .35) + '"/>';
      }
      function lat(deg, w, col, dash) {
        var l = deg * Math.PI / 180, ox = cx + ax * R * Math.sin(l), oy = cy + ay * R * Math.sin(l), hl = R * Math.cos(l);
        return '<line x1="' + (ox - ex * hl) + '" y1="' + (oy - ey * hl) + '" x2="' + (ox + ex * hl) + '" y2="' + (oy + ey * hl) + '" stroke="' + col + '" stroke-width="' + w + '"' + (dash ? ' stroke-dasharray="6 5"' : '') + '/>';
      }
      var lines = lat(0, 2.4, '#fff', false) + (tilt > 0.4 ? lat(tilt, 1.6, '#ffd166', true) + lat(-tilt, 1.6, '#9fd0ff', true) : '');
      var nx = cx + ax * (R + 46), ny = cy + ay * (R + 46), sx = cx - ax * (R + 46), sy = cy - ay * (R + 46);
      svg.innerHTML =
        '<defs><radialGradient id="s5sun"><stop offset="0" stop-color="#fff3c4"/><stop offset=".45" stop-color="#ffc94d"/><stop offset="1" stop-color="#ff9a1f" stop-opacity="0"/></radialGradient>' +
        '<radialGradient id="s5oc" cx="35%" cy="35%" r="80%"><stop offset="0" stop-color="#6fb7ff"/><stop offset="1" stop-color="#1c4fa3"/></radialGradient>' +
        '<clipPath id="s5cl"><circle cx="' + cx + '" cy="' + cy + '" r="' + R + '"/></clipPath></defs>' +
        '<circle cx="20" cy="' + cy + '" r="130" fill="url(#s5sun)"/><circle cx="20" cy="' + cy + '" r="56" fill="#ffc94d"/>' + rays +
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="url(#s5oc)"/>' +
        '<g clip-path="url(#s5cl)"><rect x="' + cx + '" y="' + (cy - R) + '" width="' + R + '" height="' + (2 * R) + '" fill="#050818" opacity=".66"/>' + lines + '</g>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="#9fd0ff" stroke-opacity=".6" stroke-width="2"/>' +
        '<line x1="' + sx + '" y1="' + sy + '" x2="' + nx + '" y2="' + ny + '" stroke="#ffd166" stroke-width="3"/>' +
        '<circle cx="' + nx + '" cy="' + ny + '" r="5" fill="#ffd166"/>' +
        '<text x="' + (nx + (ax < 0 ? -12 : 12)) + '" y="' + (ny - 6) + '" class="lbl hot" text-anchor="' + (ax < 0 ? 'end' : 'start') + '">উত্তর মেরু</text>' +
        '<text x="' + (sx + (ax < 0 ? 12 : -12)) + '" y="' + (sy + 18) + '" class="lbl" text-anchor="' + (ax < 0 ? 'start' : 'end') + '">দক্ষিণ মেরু</text>' +
        '<circle class="d-pulse" cx="' + (cx - R) + '" cy="' + cy + '" r="9" fill="#ffd166"/><circle cx="' + (cx - R) + '" cy="' + cy + '" r="6" fill="#fff"/>' +
        '<text x="' + (cx + R + 16) + '" y="' + (cy + 6) + '" class="lbl" style="font-size:15px">রাত</text>' +
        '<text x="' + (cx - R - 18) + '" y="' + (cy - 20) + '" class="lbl hot" text-anchor="end" style="font-size:15px">লম্ব আলো</text>';
      var lt = sgn * tilt;
      tOut.textContent = f1(tilt) + '°';
      if (tilt < 0.5) {
        txt.innerHTML = 'অক্ষ সোজা থাকলে সূর্যের আলো সারা বছর <b>বিষুবরেখায়</b> লম্বভাবে পড়ত। <span class="hl">কোথাও ঋতু বদলাত না!</span>';
      } else {
        txt.innerHTML = 'সূর্যের আলো লম্বভাবে পড়ছে <b>' + f1(Math.abs(lt)) + '° ' + (lt > 0 ? 'উত্তর' : 'দক্ষিণ') + '</b> অক্ষাংশে। ' +
          (lt > 0 ? 'উত্তর গোলার্ধে <span class="hl">গ্রীষ্ম</span>, দক্ষিণ গোলার্ধে শীত।' : 'দক্ষিণ গোলার্ধে <span class="hl">গ্রীষ্ম</span>, উত্তর গোলার্ধে শীত।');
      }
      bj.className = 'btn ' + (sgn > 0 ? 'sel' : 'ghost'); bd.className = 'btn ' + (sgn < 0 ? 'sel' : 'ghost');
    }
    rng.addEventListener('input', function () { tilt = parseFloat(rng.value); draw(); });
    bj.addEventListener('click', function () { sgn = 1; draw(); });
    bd.addEventListener('click', function () { sgn = -1; draw(); });
    bz.addEventListener('click', function () { tilt = tilt > 0.4 ? 0 : 23.5; rng.value = tilt; bz.textContent = tilt > 0.4 ? 'হেলানো না থাকলে?' : 'আসল ২৩.৫° ফিরিয়ে আনো'; draw(); });
    draw();
  })();

  /* ---------- স্লাইড ৬: ঋতু ---------- */
  (function () {
    var sc = orbitScene($('#s6svg'), 'b', true);
    var d = 171, target = 171, moving = false;
    var INFO = {
      171: { n: ['গ্রীষ্ম', 's-sum', 'দিন বড়', 'day'], s: ['শীত', 's-win', 'দিন ছোট', 'night'], at: 'সূর্য মাথার ওপর <b>কর্কটক্রান্তি (২৩.৫° উত্তর)</b>। উত্তর গোলার্ধে বছরের <b>সবচেয়ে বড় দিন</b>।' },
      355: { n: ['শীত', 's-win', 'দিন ছোট', 'night'], s: ['গ্রীষ্ম', 's-sum', 'দিন বড়', 'day'], at: 'সূর্য মাথার ওপর <b>মকরক্রান্তি (২৩.৫° দক্ষিণ)</b>। উত্তর গোলার্ধে বছরের <b>সবচেয়ে ছোট দিন</b>।' },
      79: { n: ['বসন্ত', 's-spr', 'দিন-রাত সমান', 'eq'], s: ['শরৎ', 's-aut', 'দিন-রাত সমান', 'eq'], at: 'সূর্য মাথার ওপর <b>বিষুবরেখা</b>। সারা পৃথিবীতে <b>দিন ও রাত সমান</b>।' },
      265: { n: ['শরৎ', 's-aut', 'দিন-রাত সমান', 'eq'], s: ['বসন্ত', 's-spr', 'দিন-রাত সমান', 'eq'], at: 'সূর্য মাথার ওপর <b>বিষুবরেখা</b>। সারা পৃথিবীতে <b>দিন ও রাত সমান</b>।' }
    };
    var btns = deck.querySelectorAll('#s6st .btn');
    function show(key) {
      var i = INFO[key];
      $('#nS').textContent = i.n[0]; $('#nS').className = 'season ' + i.n[1];
      $('#nP').textContent = i.n[2]; $('#nP').className = 'pill ' + i.n[3];
      $('#sS').textContent = i.s[0]; $('#sS').className = 'season ' + i.s[1];
      $('#sP').textContent = i.s[2]; $('#sP').className = 'pill ' + i.s[3];
      $('#s6at').innerHTML = i.at;
    }
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        target = parseInt(b.dataset.d, 10);
        while (target <= d) target += 365.25;
        moving = true;
        btns.forEach(function (x) { x.className = 'btn ' + (x === b ? 'sel' : 'ghost'); });
        show(b.dataset.d);
      });
    });
    tasks.push(function (dt) {
      if (!moving) return;
      var step = Math.max(10, (target - d) * 2.2) * dt * (reduce ? 20 : 1);
      d = Math.min(target, d + step);
      sc.set(d);
      if (d >= target) { moving = false; d = d % 365.25; target = d; }
    });
    sc.set(d); show('171');
  })();

  /* ---------- স্লাইড ৭: কুইজ ---------- */
  (function () {
    var box = $('#qbox');
    var Q = [
      { q: 'পৃথিবীর আহ্নিক গতির ফলে কী হয়?', o: ['ঋতু পরিবর্তন হয়', 'দিন ও রাত হয়', 'বছর তৈরি হয়', 'চন্দ্রগ্রহণ হয়'], a: 1, e: 'ঠিক! নিজ অক্ষে ঘোরার ফলে পালা করে দিন ও রাত হয়।' },
      { q: 'পৃথিবী সূর্যকে একবার প্রদক্ষিণ করতে কত সময় নেয়?', o: ['২৪ ঘণ্টা', '৩০ দিন', '৩৬৫ দিন ৬ ঘণ্টা', '৬ মাস'], a: 2, e: 'ঠিক! এই সময়টাই এক বছর।' },
      { q: 'ঋতু পরিবর্তনের মূল কারণ কোনটি?', o: ['অক্ষ হেলানো থাকা ও সূর্যকে প্রদক্ষিণ করা', 'সূর্য থেকে দূরত্ব কমা-বাড়া', 'চাঁদের আকর্ষণ', 'নিজ অক্ষে ঘোরা'], a: 0, e: 'ঠিক! দূরত্ব নয়, অক্ষের হেলানোই আসল কারণ।' }
    ];
    var i = 0, score = 0, tried = false;
    function render() {
      if (i >= Q.length) {
        box.innerHTML = '<div class="qn">ফলাফল</div><div class="qt" style="font-size:clamp(1.6rem,3vw,2.4rem)">তোমার স্কোর: <span class="hl">' + bn(score) + '/' + bn(Q.length) + '</span></div>' +
          '<p class="lead" style="margin:0 0 12px">সবাইকে ধন্যবাদ!</p><button class="btn ghost" id="qre">আবার চেষ্টা করো</button>';
        box.querySelector('#qre').addEventListener('click', function () { i = 0; score = 0; render(); });
        return;
      }
      var q = Q[i]; tried = false;
      box.innerHTML = '<div class="qn">প্রশ্ন ' + bn(i + 1) + ' / ' + bn(Q.length) + '</div><div class="qt">' + q.q + '</div>' +
        '<div class="quiz">' + q.o.map(function (t) { return '<button class="opt">' + t + '</button>'; }).join('') + '</div>' +
        '<div class="exp"></div><button class="btn" id="qnx" style="display:none;margin-top:8px">' + (i === Q.length - 1 ? 'ফলাফল দেখো' : 'পরের প্রশ্ন') + '</button>';
      var opts = box.querySelectorAll('.opt'), exp = box.querySelector('.exp'), nx = box.querySelector('#qnx');
      opts.forEach(function (o, k) {
        o.addEventListener('click', function () {
          if (k === q.a) {
            o.classList.add('right'); exp.style.color = 'var(--good)'; exp.textContent = q.e;
            opts.forEach(function (x) { x.disabled = true; });
            if (!tried) score++;
            nx.style.display = 'inline-block';
          } else {
            tried = true; o.classList.remove('wrong'); void o.offsetWidth; o.classList.add('wrong');
            exp.style.color = 'var(--bad)'; exp.textContent = 'আরেকবার ভেবে দেখো।';
          }
        });
      });
      nx.addEventListener('click', function () { i++; render(); });
    }
    render();
  })();

  return function () { running = false; };
};
