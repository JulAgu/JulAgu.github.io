/*
 * Home page strip: knowledge as a regularizer for an underdetermined
 * forecasting problem.
 *
 * A hidden process z(t) (faint dotted line) is only seen through a few noisy
 * observations (dots), up to "now". Fitting them with data alone is
 * underdetermined: a whole family of curves goes through every point, and they
 * disagree between the points and, above all, in the forecast after "now"
 * (grey curves, wandering). Then structured knowledge (physical laws, a
 * mechanistic model...) is added as a regularizer: the family is pulled onto
 * one plausible solution (site colour), and the forecast is then rolled out
 * step by step from "now".
 * The knowledge is imperfect on purpose (its dynamics are slightly off and it
 * does not fully trust the noisy points), so the solution is close to the
 * real process but drifts away from it as the forecast goes further.
 * The story loops, with a new signal each time.
 *
 * Colours come from CSS custom properties set in _sass/_research-signal.scss.
 * With "reduce motion" on, a single still frame is drawn.
 */
(function () {
  "use strict";

  var canvas = document.querySelector("[data-research-signal]");
  if (!canvas || !canvas.getContext) {
    return;
  }

  var ctx = canvas.getContext("2d");
  var reduceMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var W = 0, H = 0;
  var colors = {};
  var running = false;
  var visible = true;
  var last = 0;
  var clock = 0;          // seconds since the start of the current loop

  var T = 10;             // time span shown across the width
  var T0 = 0.6;           // first observation
  var DT = 1.15;          // time between two observations
  var N_OBS = 6;          // number of observations; the last one is "now"
  var N_CAND = 14;        // number of curves that fit the data
  var TRUST = 0.7;        // how much the knowledge-guided fit follows the noisy points
  var FC_STEP = 0.575;    // time between two forecast steps
  var STEP = 3;           // px between two points of a traced curve

  // Timeline of one loop, in seconds
  var T_DOTS = 1.2;       // observations appear
  var T_FAN = 2.2;        // candidate curves fade in
  var T_KNOW = 5.6;       // knowledge switches on...
  var T_FIT = 7.0;        // ...and the family has collapsed
  var T_STEP = 0.4;       // seconds to draw one forecast step
  var T_OUT = 11.8;       // everything fades out
  var T_LOOP = 12.6;

  var seed = 0;
  var cands = [];
  var resid = [];         // observed value minus what the knowledge predicts

  function tLast() { return T0 + (N_OBS - 1) * DT; }
  function tObs(i) { return T0 + i * DT; }

  // The real-world process; seed shifts it so each loop shows a new one.
  function z(t) {
    return 0.45 * Math.sin(0.9 * t + seed) +
      0.25 * Math.sin(2.0 * t + 1.7 * seed) +
      0.07 * Math.sin(4.7 * t + seed);
  }

  // What the knowledge says: the main dynamics, slightly mis-specified,
  // and missing the fast component.
  function zKnown(t) {
    return 0.43 * Math.sin(0.9 * t + seed) +
      0.25 * Math.sin(2.09 * t + 1.7 * seed - 0.12);
  }

  // Smooth interpolation of the residuals between observations. Before the
  // first point it is held; after "now" it fades away, so the forecast falls
  // back on the knowledge alone.
  function residAt(t) {
    if (t <= T0) { return resid[0]; }
    if (t >= tLast()) { return resid[N_OBS - 1] * Math.exp(-(t - tLast()) / 0.8); }
    var u = (t - T0) / DT, i = Math.floor(u), f = u - i;
    var w = (1 - Math.cos(Math.PI * f)) / 2;
    return resid[i] * (1 - w) + resid[i + 1] * w;
  }

  // Goes through every observation.
  function dataFit(t) { return zKnown(t) + residAt(t); }
  // Knowledge-guided solution: trusts the knowledge, follows the points partly.
  function model(t) { return zKnown(t) + TRUST * residAt(t); }

  // Zero at every observation time, so any multiple of it leaves the fit to
  // the data unchanged. Grows after "now": the forecast is the least
  // determined part.
  function freedom(t) {
    var d, sign;
    if (t > tLast()) {
      d = t - tLast();
      sign = (N_OBS - 1) % 2 ? -1 : 1;    // keeps the slope continuous
    } else if (t < T0) {
      d = T0 - t;
      sign = -1;
    } else {
      return Math.sin(Math.PI * (t - T0) / DT);
    }
    return sign * 1.6 * d / (1 + 0.4 * d);
  }

  function reseed() {
    seed = Math.random() * 6.28;
    cands = [];
    for (var k = 0; k < N_CAND; k++) {
      cands.push({
        a: (Math.random() * 2 - 1) * 0.55,
        w: 0.4 + Math.random() * 1.2,
        p: Math.random() * 6.28,
        drift: 0.6 + Math.random() * 0.8
      });
    }
    resid = [];
    for (var i = 0; i < N_OBS; i++) {
      var t = tObs(i);
      resid.push(z(t) + (Math.random() * 2 - 1) * 0.08 - zKnown(t));
    }
  }

  function readColors() {
    var s = getComputedStyle(canvas);
    ["latent", "obs", "cand", "model", "grid", "text"].forEach(function (k) {
      colors[k] = s.getPropertyValue("--rs-" + k).trim();
    });
    colors.font = s.fontFamily || "sans-serif";
  }

  function resize() {
    var rect = canvas.getBoundingClientRect();
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = rect.width;
    H = rect.height;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  var TOP = 26, BOTTOM = 20;
  function xAt(t) { return 8 + (t / T) * (W - 16); }
  function yAt(v) {
    return TOP + (1 - (v + 1.1) / 2.2) * (H - TOP - BOTTOM);
  }

  function nPts() { return Math.ceil((W - 16) / STEP); }

  // Traces fn between times ta and tb (the whole width by default).
  function strokeCurve(fn, ta, tb) {
    ta = ta === undefined ? 0 : ta;
    tb = tb === undefined ? T : tb;
    var n = Math.max(1, Math.ceil(nPts() * (tb - ta) / T));
    ctx.beginPath();
    for (var j = 0; j <= n; j++) {
      var t = ta + (j / n) * (tb - ta);
      if (j === 0) { ctx.moveTo(xAt(t), yAt(fn(t))); } else { ctx.lineTo(xAt(t), yAt(fn(t))); }
    }
    ctx.stroke();
  }

  function dot(t, v, r, fill) {
    ctx.beginPath();
    ctx.arc(xAt(t), yAt(v), r, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function clamp01(v) { return Math.max(0, Math.min(1, v)); }
  function ease(v) { v = clamp01(v); return v * v * (3 - 2 * v); }

  function text(str, x, y, color, align, alpha, size) {
    if (alpha <= 0) { return; }
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.font = "500 " + (size || 12) + "px " + colors.font;
    ctx.textAlign = align;
    ctx.textBaseline = "top";
    ctx.fillText(str, x, y);
    ctx.globalAlpha = 1;
  }

  // s: seconds into the loop. still: the single frame for "reduce motion".
  function draw(s, still) {
    if (!W || !H) { return; }
    ctx.clearRect(0, 0, W, H);
    ctx.lineJoin = "round";
    ctx.lineCap = "round";

    var fadeOut = 1 - ease((s - T_OUT) / (T_LOOP - T_OUT));
    var lambda = still ? 1 : ease((s - T_KNOW) / (T_FIT - T_KNOW));
    var fan = still ? 1 : ease((s - T_DOTS) / (T_FAN - T_DOTS));
    var xNow = xAt(tLast());

    // "now": observed on the left, forecast on the right
    ctx.globalAlpha = fadeOut;
    ctx.strokeStyle = colors.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(Math.round(xNow) + 0.5, TOP - 4);
    ctx.lineTo(Math.round(xNow) + 0.5, H - 2);
    ctx.stroke();
    text("observed", xNow - 6, H - 14, colors.text, "right", fadeOut, 11);
    text("forecast", xNow + 6, H - 14, colors.text, "left", fadeOut, 11);

    // Hidden process
    ctx.globalAlpha = fadeOut;
    ctx.strokeStyle = colors.latent;
    ctx.lineWidth = 1.5;
    ctx.setLineDash([2, 4]);
    strokeCurve(z);
    ctx.setLineDash([]);

    // Curves that all fit the data, pulled towards the knowledge-guided one
    ctx.strokeStyle = colors.cand;
    ctx.lineWidth = 1.2;
    var keep = 1 - lambda;
    cands.forEach(function (c) {
      var ph = c.p + s * c.drift;
      ctx.globalAlpha = fadeOut * fan * 0.55 * (1 - lambda);
      strokeCurve(function (t) {
        var base = dataFit(t) * (1 - lambda) + model(t) * lambda;
        return base + keep * c.a * freedom(t) * (0.6 + 0.4 * Math.sin(c.w * t + ph));
      });
    });

    // Knowledge-guided solution over the observed part...
    if (lambda > 0) {
      ctx.globalAlpha = fadeOut * lambda;
      ctx.strokeStyle = colors.model;
      ctx.lineWidth = 2.6;
      strokeCurve(model, 0, tLast());

      // ...then the forecast, rolled out one step at a time
      var steps = still ? 1e9 : Math.max(0, (s - T_FIT) / T_STEP);
      var done = 0;
      for (var k = 0; done < steps; k++) {
        var ta = tLast() + k * FC_STEP;
        if (ta >= T) { break; }
        var part = Math.min(1, steps - done);
        var tb = Math.min(T, ta + FC_STEP * part);
        ctx.strokeStyle = colors.model;
        strokeCurve(model, ta, tb);
        if (part === 1 && tb < T) { dot(tb, model(tb), 3, colors.model); }
        done += 1;
      }
    }

    // Observations, appearing one by one
    for (var i = 0; i < N_OBS; i++) {
      var appear = still ? 1 : ease((s - i * (T_DOTS / N_OBS)) / 0.3);
      if (appear <= 0) { continue; }
      var t = tObs(i);
      ctx.globalAlpha = fadeOut * appear;
      ctx.fillStyle = colors.obs;
      ctx.beginPath();
      ctx.arc(xAt(t), yAt(zKnown(t) + resid[i]), 3.2 * appear, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // What is going on, in words
    if (still) {
      text("Data + knowledge: a plausible forecast", 8, 2, colors.model, "left", 1);
    } else {
      var inA = ease((s - T_DOTS) / 0.6), outA = 1 - ease((s - T_KNOW) / 0.5);
      text("Data alone: many solutions fit the observations", 8, 2, colors.text, "left", inA * outA);
      var inB = ease((s - T_KNOW - 0.3) / 0.6);
      text("+ knowledge: a plausible forecast", 8, 2, colors.model, "left", inB * fadeOut);
    }
  }

  function frame(ts) {
    if (!running) { return; }
    var dt = last ? Math.min((ts - last) / 1000, 0.1) : 0;
    last = ts;
    clock += dt;
    if (clock >= T_LOOP) { clock = 0; reseed(); }
    draw(clock, false);
    requestAnimationFrame(frame);
  }

  function start() {
    if (running || reduceMotion || !visible || document.hidden) { return; }
    running = true;
    last = 0;
    requestAnimationFrame(frame);
  }

  function stop() { running = false; }

  function redraw() { draw(clock, reduceMotion); }

  reseed();
  readColors();
  resize();
  redraw();
  start();

  window.addEventListener("resize", function () { resize(); redraw(); });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) { stop(); } else { start(); }
  });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      if (visible) { start(); } else { stop(); }
    }).observe(canvas);
  }
})();
