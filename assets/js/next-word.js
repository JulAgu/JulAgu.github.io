/* Next-word prediction explainer.
   Markup: _pages/next-word.md   Styles: _sass/_next-word.scss
   The "model" is a small hand-written table: for a context (the last two
   words, or failing that the last word) it gives the probabilities of the
   next word. Edit MODEL to change the story. */
(function () {
  var root = document.getElementById('nw');
  if (!root) return;

  var PROMPT = ['Le', 'chien', 'a', 'traversé', 'la'];
  var APRES_LIEU = { pour: 30, et: 27, '.': 17, en: 15, sans: 11 };
  var END = { '.': 100 };

  var MODEL = {
    'traversé la': { rue: 34, place: 22, route: 16, cour: 12, prairie: 9, cuisine: 7 },
    rue: APRES_LIEU, place: APRES_LIEU, route: APRES_LIEU,
    cour: APRES_LIEU, prairie: APRES_LIEU, cuisine: APRES_LIEU,

    pour: { attraper: 35, chercher: 26, saluer: 21, retrouver: 18 },
    attraper: { le: 50, la: 30, un: 20 },
    chercher: { son: 45, le: 30, un: 25 },
    saluer: { son: 60, le: 25, les: 15 },
    retrouver: { son: 60, le: 40 },
    'attraper le': { ballon: 44, chat: 25, frisbee: 18, bus: 13 },
    'attraper la': { balle: 50, souris: 30, mouche: 20 },
    'attraper un': { 'écureuil': 45, pigeon: 30, rhume: 25 },
    'chercher son': { os: 40, 'maître': 35, ballon: 25 },
    'chercher le': { journal: 45, 'bâton': 35, ballon: 20 },
    'chercher un': { 'bâton': 45, os: 30, sandwich: 25 },
    'saluer son': { 'maître': 63, ami: 25, voisin: 12 },
    'saluer le': { facteur: 50, voisin: 35, boulanger: 15 },
    'saluer les': { enfants: 60, voisins: 40 },
    'retrouver son': { 'maître': 55, ballon: 25, os: 20 },
    'retrouver le': { chemin: 40, chat: 30, ballon: 30 },

    et: { a: 70, "s'est": 30 },
    'et a': { 'aboyé': 34, 'sauté': 30, disparu: 22, 'glissé': 14 },
    'aboyé': { '.': 45, contre: 35, fort: 20 },
    contre: { le: 60, les: 40 },
    'contre le': { facteur: 45, chat: 30, vent: 25 },
    'contre les': { voisins: 60, pigeons: 40 },
    'sauté': { dans: 52, 'par-dessus': 48 },
    disparu: { '.': 58, dans: 42 },
    'glissé': { dans: 60, '.': 40 },
    dans: { la: 60, le: 25, un: 15 },
    'dans la': { mare: 34, 'rivière': 26, haie: 22, boue: 18 },
    'dans le': { lac: 45, buisson: 35, bassin: 20 },
    'dans un': { trou: 55, buisson: 45 },
    'par-dessus': { la: 55, le: 45 },
    'par-dessus la': { 'barrière': 50, haie: 30, 'clôture': 20 },
    'par-dessus le': { banc: 50, muret: 30, ruisseau: 20 },
    "et s'est": { 'arrêté': 60, enfui: 40 },
    'arrêté': { '.': 64, net: 36 },
    enfui: { '.': 70, dans: 30 },

    en: { courant: 70, aboyant: 30 },
    sans: { regarder: 72, "s'arrêter": 28 }
  };

  /* Meaning space: where each word sits in the 2-D sketch of its vector.
     Words of a group are spread around its centre (x, y in -1..1). */
  var GROUPS = [
    { name: 'lieux', x: -0.6, y: 0.48, w: 'rue route cour place prairie cuisine mare rivière haie boue lac buisson bassin trou barrière clôture banc muret ruisseau chemin' },
    { name: 'animaux et personnes', x: 0.2, y: 0.58, w: 'chien chat souris mouche écureuil pigeon pigeons maître ami voisin voisins facteur boulanger enfants' },
    { name: 'objets', x: 0.7, y: -0.02, w: 'ballon balle frisbee bus rhume os journal bâton sandwich vent' },
    { name: 'actions', x: -0.52, y: -0.52, w: "traversé attraper chercher saluer retrouver aboyé sauté disparu glissé arrêté enfui courant aboyant regarder s'arrêter" },
    { name: 'petits mots', x: 0.12, y: -0.6, w: "le la les un son a s'est et pour en sans dans par-dessus contre" },
    { name: 'fins', x: 0.8, y: -0.74, w: '. fort net' }
  ];

  var STEP_MS = { read: 450, vec: 1100, score: 700, draw: 1100, add: 500 };

  var textEl = document.getElementById('nw-text');
  var barsEl = document.getElementById('nw-bars');
  var nextBtn = document.getElementById('nw-next');
  var playBtn = document.getElementById('nw-play');
  var resetBtn = document.getElementById('nw-reset');
  var tempBtns = root.querySelectorAll('.nw-temp button');
  var steps = root.querySelectorAll('.nw-steps li');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var words, cands, busy = false, playing = false, temp = 1, run = 0;

  var svg = document.getElementById('nw-space');
  var POS = {}, W = 600, H = 340, ctxShown = { x: 0, y: 0 }, tween = 0;

  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

  GROUPS.forEach(function (g) {
    var list = g.w.split(' ');
    g.r = 0.085 * Math.sqrt(list.length);
    list.forEach(function (w, i) {
      var a = i * 2.39996, r = 0.085 * Math.sqrt(i);   // golden-angle spiral
      POS[w] = { x: clamp(g.x + 1.25 * r * Math.cos(a), -0.97, 0.97), y: clamp(g.y + r * Math.sin(a), -0.95, 0.95) };
    });
  });

  function context(ws) {
    var n = ws.length;
    var two = ws[n - 2].toLowerCase() + ' ' + ws[n - 1].toLowerCase();
    return MODEL[two] || MODEL[ws[n - 1].toLowerCase()] || END;
  }

  function candidates() {
    if (words[words.length - 1] === '.') return [];
    var table = context(words), list = [], k, total = 0, totalT = 0;
    for (k in table) total += table[k];
    for (k in table) {
      var p = table[k] / total, q = Math.pow(p, 1 / temp);
      list.push({ w: k, base: p, q: q });
      totalT += q;
    }
    list.forEach(function (c) { c.p = c.q / totalT; });
    return list.sort(function (a, b) { return b.base - a.base; });
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function drawText() {
    var done = words[words.length - 1] === '.';
    textEl.innerHTML = words.map(function (w, i) {
      var cls = i >= PROMPT.length ? 'nw-word--new' : '';
      if (i === words.length - 1 && i >= PROMPT.length) cls += ' nw-word--last';
      var space = (i === 0 || w === '.') ? '' : ' ';
      return space + '<span class="' + cls + '">' + esc(w) + '</span>';
    }).join('') + (done ? '' : '<span class="nw-cursor"></span>');
  }

  function drawBars() {
    cands = candidates();
    if (!cands.length) {
      barsEl.innerHTML = '<p class="nw-done">Le modèle a écrit un point\u00a0: la phrase est terminée. Recommencez pour en obtenir une autre.</p>';
      return;
    }
    barsEl.innerHTML = cands.map(function (c, i) {
      var pct = c.p * 100;
      var label = pct < 1 ? '<1\u202f%' : Math.round(pct) + '\u202f%';
      return '<button type="button" class="nw-bar" data-i="' + i + '"' + (busy ? ' disabled' : '') +
        ' aria-label="' + esc(c.w) + ', ' + label + '">' +
        '<span class="nw-bar__word">' + esc(c.w === '.' ? '. (fin)' : c.w) + '</span>' +
        '<span class="nw-bar__track">' +
        (temp !== 1 ? '<span class="nw-bar__ghost" style="width:' + (c.base * 100).toFixed(1) + '%"></span>' : '') +
        '<span class="nw-bar__fill" style="width:' + pct.toFixed(1) + '%"></span></span>' +
        '<span class="nw-bar__pct">' + label + '</span></button>';
    }).join('');
  }

  /* ---- meaning space ---------------------------------------------------- */
  function sx(x) { return W / 2 + x * (W / 2 - 26); }
  function sy(y) { return H / 2 - y * (H / 2 - 24); }

  /* the context vector: where the model "points" after reading the text.
     Candidate words lying in that direction get the high scores. */
  function ctxPoint() {
    if (!cands.length) return POS['.'];
    var x = 0, y = 0;
    cands.forEach(function (c) { var p = POS[c.w]; x += c.base * p.x; y += c.base * p.y; });
    return { x: x, y: y };
  }

  /* put labels where they don't overlap: try beside, above, below, then left */
  function placeLabels(items) {
    var boxes = [], out = '';
    items.forEach(function (t) {
      var w = t.text.length * (t.bold ? 7.4 : 6.6) + 4, h = 13;
      var tries = [[t.off, 0], [t.off, -13], [t.off, 13], [-t.off - w, 0], [t.off, -26], [t.off, 26], [-t.off - w, -13], [-t.off - w, 13]];
      var pick = tries[0], k, j;
      for (k = 0; k < tries.length; k++) {
        var x = t.x + tries[k][0], y = t.y + tries[k][1] - h / 2, hit = x < 2 || x + w > W - 2 || y < 2 || y + h > H - 2;
        for (j = 0; !hit && j < boxes.length; j++) {
          var b = boxes[j];
          hit = x < b.x + b.w && x + w > b.x && y < b.y + b.h && y + h > b.y;
        }
        if (!hit) { pick = tries[k]; break; }
      }
      boxes.push({ x: t.x + pick[0], y: t.y + pick[1] - h / 2, w: w, h: h });
      out += '<text class="' + t.cls + '" x="' + (t.x + pick[0]).toFixed(1) + '" y="' + (t.y + pick[1] + 4).toFixed(1) + '">' + esc(t.text) + '</text>';
    });
    return out;
  }

  function drawSpace() {
    var read = {}, labels = [], s = '', k;
    words.forEach(function (w) { read[w.toLowerCase()] = true; });
    var cx = sx(ctxShown.x), cy = sy(ctxShown.y), ox = sx(0), oy = sy(0);

    s += '<defs><marker id="nw-head" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">' +
      '<path d="M0 0 L10 5 L0 10 z" class="nw-arrowhead"/></marker></defs>';
    s += '<line class="nw-axis" x1="0" y1="' + oy + '" x2="' + W + '" y2="' + oy + '"/>' +
      '<line class="nw-axis" x1="' + ox + '" y1="0" x2="' + ox + '" y2="' + H + '"/>';
    GROUPS.forEach(function (g) {
      s += '<text class="nw-group" text-anchor="middle" x="' + sx(g.x).toFixed(1) + '" y="' + (sy(g.y + g.r) - 14).toFixed(1) + '">' + g.name + '</text>';
    });
    for (k in POS) {
      if (!read[k]) s += '<circle class="nw-dot" r="2.5" cx="' + sx(POS[k].x).toFixed(1) + '" cy="' + sy(POS[k].y).toFixed(1) + '"><title>' + esc(k) + '</title></circle>';
    }
    cands.forEach(function (c) {
      var p = POS[c.w];
      s += '<line class="nw-link" x1="' + cx + '" y1="' + cy + '" x2="' + sx(p.x) + '" y2="' + sy(p.y) +
        '" style="stroke-width:' + (0.75 + 5 * c.p).toFixed(2) + ';opacity:' + (0.15 + 0.85 * c.p).toFixed(2) + '"/>';
    });
    words.forEach(function (w, i) {
      var key = w.toLowerCase(), p = POS[key];
      if (!p || read[key] !== true) return;
      read[key] = 'drawn';
      s += '<circle class="nw-dot nw-dot--read" r="4.5" style="animation-delay:' + (i * 0.06).toFixed(2) + 's" cx="' + sx(p.x).toFixed(1) + '" cy="' + sy(p.y).toFixed(1) + '"/>';
    });
    cands.forEach(function (c, i) {
      var p = POS[c.w], r = 4 + 16 * Math.sqrt(c.p);
      s += '<circle class="nw-cand" data-i="' + i + '" r="' + r.toFixed(1) + '" cx="' + sx(p.x).toFixed(1) + '" cy="' + sy(p.y).toFixed(1) + '"/>';
      labels.push({ x: sx(p.x), y: sy(p.y), off: r + 3, text: c.w === '.' ? '. (fin)' : c.w, bold: true, cls: 'nw-label nw-label--cand' });
    });
    s += '<line class="nw-arrow" x1="' + ox + '" y1="' + oy + '" x2="' + cx.toFixed(1) + '" y2="' + cy.toFixed(1) + '" marker-end="url(#nw-head)"/>';
    labels.unshift({ x: cx, y: cy, off: 8, text: 'contexte', bold: true, cls: 'nw-label nw-label--ctx' });
    var isCand = {};
    cands.forEach(function (c) { isCand[c.w] = true; });
    Object.keys(read).forEach(function (w) {
      if (POS[w] && !isCand[w]) labels.push({ x: sx(POS[w].x), y: sy(POS[w].y), off: 7, text: w, cls: 'nw-label' });
    });
    s += placeLabels(labels);
    svg.innerHTML = s;
  }

  /* glide the context arrow to where the new text points */
  function moveContext() {
    var from = { x: ctxShown.x, y: ctxShown.y }, to = ctxPoint(), t0 = null, me = ++tween;
    if (reduce) { ctxShown = to; drawSpace(); return; }
    requestAnimationFrame(function frame(t) {
      if (me !== tween) return;
      if (t0 === null) t0 = t;
      var u = Math.min(1, (t - t0) / 650), e = 1 - Math.pow(1 - u, 3);
      ctxShown = { x: from.x + (to.x - from.x) * e, y: from.y + (to.y - from.y) * e };
      drawSpace();
      if (u < 1) requestAnimationFrame(frame);
    });
  }

  function resizeSpace() {
    W = Math.max(280, svg.clientWidth || 600);
    H = W < 480 ? 300 : 340;
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.style.height = H + 'px';
    if (words) drawSpace();
  }

  function mark(i, cls) {
    var bars = barsEl.querySelectorAll('.nw-bar'), rings = svg.querySelectorAll('.nw-cand');
    for (var j = 0; j < bars.length; j++) {
      bars[j].classList.toggle(cls, j === i);
      if (rings[j]) rings[j].classList.toggle(cls, j === i);
    }
  }

  function light(name) {
    for (var i = 0; i < steps.length; i++) {
      steps[i].classList.toggle('is-on', steps[i].getAttribute('data-step') === name);
    }
  }

  function setControls() {
    var done = !cands.length;
    nextBtn.disabled = busy || done;
    playBtn.disabled = (busy && !playing) || done;
    playBtn.textContent = playing ? 'Pause' : 'Écrire jusqu\'au bout';
    var bars = barsEl.querySelectorAll('.nw-bar');
    for (var i = 0; i < bars.length; i++) bars[i].disabled = busy;
  }

  function wait(ms, id) {
    return new Promise(function (ok, no) {
      setTimeout(function () { id === run ? ok() : no('stale'); }, reduce ? Math.min(ms, 80) : ms);
    });
  }

  function sample() {
    var r = Math.random();
    for (var i = 0; i < cands.length; i++) {
      r -= cands[i].p;
      if (r <= 0) return i;
    }
    return cands.length - 1;
  }

  /* the highlight hops from bar to bar, slowing down, and stops on the winner */
  function shuffleTo(target, id) {
    var bars = barsEl.querySelectorAll('.nw-bar');
    var hops = bars.length * 2 + target + 1; // last hop lands on the target
    var i = 0;
    return new Promise(function (ok, no) {
      (function hop() {
        if (id !== run) return no('stale');
        var cur = i % bars.length;
        if (i >= hops - 1 || reduce) {
          mark(-1, 'is-hot');
          mark(target, 'is-picked');
          return ok();
        }
        mark(cur, 'is-hot');
        i++;
        setTimeout(hop, 40 + Math.pow(i / hops, 3) * 260);
      })();
    });
  }

  function step(chosen) {
    if (busy || !cands.length) return Promise.resolve();
    busy = true;
    var id = run;
    setControls();
    light('read');
    return wait(STEP_MS.read, id)
      .then(function () { light('vec'); svg.classList.add('is-vec'); return wait(STEP_MS.vec, id); })
      .then(function () {
        svg.classList.remove('is-vec');
        light('score');
        svg.classList.add('is-score');
        return wait(STEP_MS.score, id);
      })
      .then(function () {
        svg.classList.remove('is-score');
        light('draw');
        var target = chosen == null ? sample() : chosen;
        var pick = cands[target].w;
        return (chosen == null ? shuffleTo(target, id) : Promise.resolve(mark(target, 'is-picked'))).then(function () { return wait(chosen == null ? 350 : 250, id); })
          .then(function () { return pick; });
      })
      .then(function (pick) {
        light('add');
        words.push(pick);
        drawText();
        drawSpace();
        barsEl.classList.add('is-fading');
        return wait(STEP_MS.add, id);
      })
      .then(function () {
        barsEl.classList.remove('is-fading');
        busy = false;
        drawBars();
        moveContext();
        light('');
        setControls();
      })
      .catch(function () { /* a reset happened mid-step */ });
  }

  function play() {
    if (playing) { playing = false; setControls(); return; }
    playing = true;
    setControls();
    (function loop() {
      if (!playing || !cands.length) { playing = false; setControls(); return; }
      var id = run;
      step().then(function () {
        if (id !== run) return;
        setTimeout(loop, reduce ? 0 : 400);
      });
    })();
  }

  function reset() {
    run++;
    busy = false;
    playing = false;
    words = PROMPT.slice();
    tween++;
    barsEl.classList.remove('is-fading');
    svg.classList.remove('is-vec', 'is-score');
    light('');
    drawText();
    drawBars();
    ctxShown = ctxPoint();
    drawSpace();
    setControls();
  }

  nextBtn.addEventListener('click', function () { step(); });
  playBtn.addEventListener('click', play);
  resetBtn.addEventListener('click', reset);
  barsEl.addEventListener('click', function (e) {
    var bar = e.target.closest('.nw-bar');
    if (bar && !busy) step(+bar.getAttribute('data-i'));
  });
  Array.prototype.forEach.call(tempBtns, function (b) {
    b.addEventListener('click', function () {
      temp = parseFloat(b.getAttribute('data-t'));
      Array.prototype.forEach.call(tempBtns, function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
      if (!busy) { drawBars(); drawSpace(); setControls(); }
    });
  });

  if (window.ResizeObserver) new ResizeObserver(resizeSpace).observe(svg);
  else window.addEventListener('resize', resizeSpace);
  resizeSpace();
  reset();
})();
