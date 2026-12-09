/* ===== Magic FX pack: full-screen SVG effects + synthesized sound ===== */
(function () {
  var uid = 0, cur = null, AC = null, REG = {}, doneL = [];
  try { doneL = JSON.parse(localStorage.getItem('hc-mgdone') || '[]'); } catch (e) {}
  var rnd = function (a, b) { return a + Math.random() * (b - a); };
  var pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  var el = function (t, c, h) { var e = document.createElement(t); if (c) e.style.cssText = c; if (h != null) e.innerHTML = h; return e; };
  var esc = function (s) { var d = document.createElement('div'); d.textContent = s; return d.innerHTML; };
  var W = function () { return window.innerWidth; }, H = function () { return window.innerHeight; };
  var G = function (id, a, b) { return '<linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient>'; };
  var RG = function (id, a, b) { return '<radialGradient id="' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></radialGradient>'; };
  var S = function (vb, body, par) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + vb + '" width="100%" height="100%"' + (par ? ' preserveAspectRatio="' + par + '"' : '') + ' style="display:block;overflow:visible">' + body + '</svg>'; };
  var A = {};
  var HAND = "<path d=\"M94 196C72 180 44 190 26 216C18 230 30 244 46 240C68 236 88 252 108 268Z\"/><rect x=\"78\" y=\"76\" width=\"34\" height=\"150\" rx=\"17\"/><rect x=\"116\" y=\"48\" width=\"36\" height=\"180\" rx=\"18\"/><rect x=\"156\" y=\"58\" width=\"34\" height=\"170\" rx=\"17\"/><rect x=\"194\" y=\"96\" width=\"20\" height=\"132\" rx=\"10\"/><path d=\"M80 150h134v70c0 36-22 58-48 62h-34c-30-4-52-26-52-62z\"/>";
  A.hand = function () { var i = 'g' + (++uid); return S('10 30 220 380', "<defs><linearGradient id=\"%i%a\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#ffe2c4\"/><stop offset=\".45\" stop-color=\"#f7c99f\"/><stop offset=\"1\" stop-color=\"#e3a373\"/></linearGradient><radialGradient id=\"%i%b\" cx=\".35\" cy=\".3\" r=\".9\"><stop offset=\"0\" stop-color=\"#ffe6cc\"/><stop offset=\".6\" stop-color=\"#f6c79c\"/><stop offset=\"1\" stop-color=\"#dd9d6d\"/></radialGradient><linearGradient id=\"%i%p\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#b265fa\"/><stop offset=\".5\" stop-color=\"#7a2bdc\"/><stop offset=\"1\" stop-color=\"#4d0fa8\"/></linearGradient><filter id=\"%i%f\"><feGaussianBlur stdDeviation=\"2.2\"/></filter></defs><path d=\"M104 262h82v34h-82z\" fill=\"url(#%i%a)\"/><path d=\"M84 150h132v70c0 36-22 58-48 62h-34c-30-4-50-26-50-62z\" fill=\"url(#%i%b)\"/><rect x=\"76\" y=\"76\" width=\"40\" height=\"150\" rx=\"20\" fill=\"url(#%i%a)\"/><rect x=\"110\" y=\"48\" width=\"42\" height=\"180\" rx=\"21\" fill=\"url(#%i%a)\"/><rect x=\"146\" y=\"58\" width=\"40\" height=\"170\" rx=\"20\" fill=\"url(#%i%a)\"/><rect x=\"180\" y=\"96\" width=\"34\" height=\"132\" rx=\"17\" fill=\"url(#%i%a)\"/><path d=\"M94 196C72 180 44 190 26 216C18 230 30 244 46 240C68 236 88 252 108 268Z\" fill=\"url(#%i%b)\"/><g fill=\"none\" stroke=\"#c98558\" stroke-opacity=\".55\" stroke-width=\"3\" stroke-linecap=\"round\" filter=\"url(#%i%f)\"><path d=\"M113 92V150\"/><path d=\"M148 70V150\"/><path d=\"M182 104V150\"/></g><g fill=\"#fff\" opacity=\".55\"><rect x=\"86\" y=\"88\" width=\"7\" height=\"58\" rx=\"3.5\"/><rect x=\"122\" y=\"62\" width=\"7\" height=\"70\" rx=\"3.5\"/><rect x=\"156\" y=\"72\" width=\"7\" height=\"62\" rx=\"3.5\"/><rect x=\"190\" y=\"108\" width=\"6\" height=\"44\" rx=\"3\"/><ellipse cx=\"50\" cy=\"218\" rx=\"14\" ry=\"4\" transform=\"rotate(-28 50 218)\"/><ellipse cx=\"116\" cy=\"200\" rx=\"14\" ry=\"22\" opacity=\".5\"/></g><rect x=\"88\" y=\"288\" width=\"116\" height=\"22\" rx=\"11\" fill=\"#fff\"/><rect x=\"88\" y=\"288\" width=\"116\" height=\"9\" rx=\"4.5\" fill=\"#eadcff\"/><path d=\"M84 306h124c4 0 6 3 6 6l-4 62c0 8-8 12-16 12H98c-8 0-16-4-16-12l-4-62c0-3 2-6 6-6z\" fill=\"url(#%i%p)\"/><rect x=\"92\" y=\"316\" width=\"10\" height=\"48\" rx=\"5\" fill=\"#fff\" opacity=\".28\"/>".replace(/%i%/g, i)); };
  A.print = function () { var i = 'pg' + (++uid); return S('14 40 206 250', "<defs><radialGradient id=\"%i%\" cx=\".5\" cy=\".6\" r=\".7\"><stop offset=\"0\" stop-color=\"#e0212f\"/><stop offset=\".7\" stop-color=\"#bd0f1f\"/><stop offset=\"1\" stop-color=\"#8e0a16\"/></radialGradient><filter id=\"%i%f\" x=\"-10%\" y=\"-10%\" width=\"120%\" height=\"120%\"><feTurbulence type=\"fractalNoise\" baseFrequency=\".9\" numOctaves=\"2\" seed=\"3\" result=\"n\"/><feDisplacementMap in=\"SourceGraphic\" in2=\"n\" scale=\"2.2\"/><feGaussianBlur stdDeviation=\".6\"/></filter></defs><g fill=\"url(#%i%)\" filter=\"url(#%i%f)\" opacity=\".92\"><path d=\"M94 196C72 180 44 190 26 216C18 230 30 244 46 240C68 236 88 252 108 268Z\"/><rect x=\"78\" y=\"76\" width=\"34\" height=\"150\" rx=\"17\"/><rect x=\"116\" y=\"48\" width=\"36\" height=\"180\" rx=\"18\"/><rect x=\"156\" y=\"58\" width=\"34\" height=\"170\" rx=\"17\"/><rect x=\"194\" y=\"96\" width=\"20\" height=\"132\" rx=\"10\"/><path d=\"M80 150h134v70c0 36-22 58-48 62h-34c-30-4-52-26-52-62z\"/></g><g stroke=\"#ffd9d9\" stroke-width=\"2\" opacity=\".35\" fill=\"none\" stroke-linecap=\"round\"><path d=\"M100 236Q140 256 190 232\"/><path d=\"M96 214Q130 260 160 276\"/></g><g fill=\"#ffb3b3\" opacity=\".3\"><ellipse cx=\"95\" cy=\"82\" rx=\"8\" ry=\"5\"/><ellipse cx=\"134\" cy=\"54\" rx=\"8\" ry=\"5\"/><ellipse cx=\"173\" cy=\"64\" rx=\"8\" ry=\"5\"/><ellipse cx=\"204\" cy=\"102\" rx=\"6\" ry=\"4\"/></g>".replace(/%i%/g, i)); };
  A.heart = function (a, b) { var i = 'g' + (++uid); return S('0 0 32 29', '<defs>' + G(i, a || '#ff6b8b', b || '#d90429') + '</defs><path d="M16 28C4 18 0 12 0 8a8 8 0 0 1 16-2 8 8 0 0 1 16 2c0 4-4 10-16 20z" fill="url(#' + i + ')"/><ellipse cx="9" cy="8" rx="3.2" ry="2" fill="#fff" opacity=".45" transform="rotate(-30 9 8)"/>'); };
  A.lips = function () { var i = 'g' + (++uid); return S('0 0 120 80', '<defs>' + G(i, '#ff5d7d', '#b5103a') + '</defs><path d="M6 40Q30 4 60 20Q90 4 114 40Q60 54 6 40z" fill="url(#' + i + ')"/><path d="M6 40Q60 54 114 40Q98 80 60 80Q22 80 6 40z" fill="url(#' + i + ')"/><path d="M6 40Q60 54 114 40" fill="none" stroke="#7a0a26" stroke-width="2.5"/><ellipse cx="42" cy="62" rx="14" ry="5" fill="#fff" opacity=".35"/>'); };
  A.rose = function () { var i = 'g' + (++uid); return S('0 0 60 100', '<defs>' + RG(i, '#ff6f91', '#a0103a') + '</defs><path d="M30 46C30 70 28 84 30 98" stroke="#2e7d32" stroke-width="4" fill="none"/><path d="M30 78c-12-2-18-10-18-16 10 0 18 6 18 16zM30 70c10-2 16-8 16-14-9 0-16 5-16 14z" fill="#43a047"/><circle cx="30" cy="30" r="24" fill="url(#' + i + ')"/><path d="M30 12c-12 4-16 16-6 24 7 5 16 0 14-8-2-6-9-6-10-1" fill="none" stroke="#ffb3c6" stroke-width="3" stroke-linecap="round"/>'); };
  A.pillow = function () { var i = 'g' + (++uid); return S('0 0 140 90', '<defs>' + G(i, '#ffffff', '#ffc4d6') + '</defs><rect x="4" y="8" width="132" height="74" rx="30" fill="url(#' + i + ')" stroke="#e79ab3" stroke-width="2"/><path d="M14 22Q70 40 126 22M14 68Q70 50 126 68" stroke="#e79ab3" stroke-width="2" fill="none"/>'); };
  A.tomato = function () { var i = 'g' + (++uid); return S('0 0 80 80', '<defs>' + RG(i, '#ff7a66', '#b3140c') + '</defs><circle cx="40" cy="44" r="32" fill="url(#' + i + ')"/><path d="M40 18l6 8 10-2-4 9 9 5-10 3 1 9-8-6-8 6 1-9-10-3 9-5-4-9 10 2z" fill="#2e9d3a"/><ellipse cx="28" cy="34" rx="7" ry="4" fill="#fff" opacity=".4" transform="rotate(-30 28 34)"/>'); };
  A.balloon = function () { var i = 'g' + (++uid); return S('0 0 70 100', '<defs>' + RG(i, '#bfe8ff', '#1976d2') + '</defs><path d="M35 88l-5 10h10z" fill="#1565c0"/><ellipse cx="35" cy="44" rx="30" ry="40" fill="url(#' + i + ')"/><ellipse cx="24" cy="26" rx="6" ry="11" fill="#fff" opacity=".5" transform="rotate(20 24 26)"/>'); };
  A.finger = function () { var i = 'g' + (++uid); return S('0 0 50 140', '<defs>' + G(i, '#ffe3c8', '#e29a68') + '</defs><rect x="6" y="2" width="38" height="160" rx="19" fill="url(#' + i + ')" stroke="#b9703f" stroke-width="2"/><rect x="14" y="10" width="22" height="26" rx="10" fill="#fff" opacity=".55"/>'); };
  A.feather = function () { return S('0 0 40 120', '<path d="M20 2C40 30 40 80 20 118C0 80 0 30 20 2z" fill="#f8bbd0" stroke="#e57399" stroke-width="2"/><path d="M20 6V118" stroke="#e57399" stroke-width="2"/>'); };
  A.gift = function () { return S('0 0 100 100', '<rect x="10" y="40" width="80" height="54" rx="6" fill="#e53935"/><rect x="44" y="40" width="12" height="54" fill="#ffd54f"/><rect x="6" y="28" width="88" height="18" rx="5" fill="#ef5350"/><rect x="44" y="28" width="12" height="18" fill="#ffd54f"/><path d="M50 28C30 8 14 20 34 28M50 28C70 8 86 20 66 28" fill="none" stroke="#ffd54f" stroke-width="6" stroke-linecap="round"/>'); };
  A.ghost = function () { var i = 'g' + (++uid); return S('0 0 80 100', '<defs>' + G(i, '#ffffff', '#c5d3e8') + '</defs><path d="M8 96V38C8 14 24 2 40 2s32 12 32 36v58l-10-9-11 9-11-9-11 9-11-9z" fill="url(#' + i + ')"/><ellipse cx="29" cy="40" rx="6" ry="9" fill="#111"/><ellipse cx="51" cy="40" rx="6" ry="9" fill="#111"/><ellipse cx="40" cy="62" rx="8" ry="11" fill="#111"/>'); };
  A.bomb = function () { var i = 'g' + (++uid); return S('0 0 100 110', '<defs>' + RG(i, '#6b7a86', '#0b0f13') + '</defs><circle cx="46" cy="66" r="34" fill="url(#' + i + ')"/><rect x="38" y="26" width="16" height="12" rx="3" fill="#455a64"/><path d="M46 26Q50 12 66 10" stroke="#a1887f" stroke-width="4" fill="none"/><ellipse cx="34" cy="52" rx="8" ry="5" fill="#fff" opacity=".3" transform="rotate(-35 34 52)"/>'); };
  A.snow = function () { var l = ''; for (var k = 0; k < 3; k++) l += '<path d="M30 4V56" stroke="#e3f2fd" stroke-width="4" stroke-linecap="round" transform="rotate(' + k * 60 + ' 30 30)"/>'; return S('0 0 60 60', l + '<circle cx="30" cy="30" r="5" fill="#fff"/>'); };
  A.bolt = function () { return S('0 0 60 100', '<path d="M36 2L8 56h18l-6 42 32-60H32z" fill="#ffe94d" stroke="#f9a825" stroke-width="2"/>'); };
  A.crack = function () { return S('0 0 60 60', '<rect x="4" y="4" width="52" height="52" rx="8" fill="#37474f"/><path d="M30 30L8 10M30 30L52 14M30 30L50 52M30 30L10 50M30 30V4" stroke="#fff" stroke-width="2.2" fill="none"/>'); };
  A.confetti = function () { return S('0 0 60 60', '<rect x="8" y="10" width="12" height="6" fill="#ef5350" transform="rotate(30 14 13)"/><rect x="34" y="6" width="12" height="6" fill="#42a5f5" transform="rotate(-20 40 9)"/><rect x="14" y="34" width="12" height="6" fill="#ffee58" transform="rotate(-40 20 37)"/><rect x="38" y="36" width="12" height="6" fill="#66bb6a" transform="rotate(50 44 39)"/><circle cx="30" cy="26" r="4" fill="#ab47bc"/>'); };
  A.fire = function () { var l = ''; for (var k = 0; k < 10; k++) l += '<path d="M30 30L30 6" stroke="' + ['#ffd54f', '#ff7043', '#4fc3f7', '#f06292', '#aed581'][k % 5] + '" stroke-width="3" stroke-linecap="round" transform="rotate(' + k * 36 + ' 30 30)"/>'; return S('0 0 60 60', l); };
  A.envelope = function () { return S('0 0 120 90', '<rect x="4" y="14" width="112" height="74" rx="8" fill="#ffe082"/><path d="M4 22L60 62L116 22" fill="none" stroke="#f9a825" stroke-width="3"/><path d="M4 88L50 50M116 88L70 50" stroke="#f9a825" stroke-width="2"/>'); };
  A.hug = function () { return '<div style="display:flex;height:100%;align-items:center;justify-content:center;gap:0"><div style="width:46%;transform:rotate(90deg)">' + A.hand() + '</div><div style="width:46%;transform:rotate(-90deg) scaleX(-1)">' + A.hand() + '</div></div>'; };
  A.poke = A.finger;

  /* ---- sound (WebAudio, synthesized) ---- */
  var ac = function () { try { if (!AC) { var C = window.AudioContext || window.webkitAudioContext; if (!C) return null; AC = new C(); } if (AC.state === 'suspended') AC.resume(); return AC; } catch (e) { return null; } };
  var nbuf = function (a) { if (a.__nb) return a.__nb; var b = a.createBuffer(1, a.sampleRate * 2, a.sampleRate), d = b.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; a.__nb = b; return b; };
  var noise = function (at, dur, type, f, g, q) { try { var a = ac(); if (!a) return; var s = a.createBufferSource(); s.buffer = nbuf(a); var fl = a.createBiquadFilter(); fl.type = type; fl.frequency.value = f; if (q) fl.Q.value = q; var gn = a.createGain(), t = a.currentTime + at; gn.gain.setValueAtTime(0.0001, t); gn.gain.exponentialRampToValueAtTime(g, t + 0.006); gn.gain.exponentialRampToValueAtTime(0.0001, t + dur); s.connect(fl); fl.connect(gn); gn.connect(a.destination); s.start(t); s.stop(t + dur + 0.05); } catch (e) {} };
  var tone = function (at, dur, type, f1, f2, g) { try { var a = ac(); if (!a) return; var o = a.createOscillator(), gn = a.createGain(), t = a.currentTime + at; o.type = type; o.frequency.setValueAtTime(f1, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur); gn.gain.setValueAtTime(0.0001, t); gn.gain.exponentialRampToValueAtTime(g, t + 0.012); gn.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.connect(gn); gn.connect(a.destination); o.start(t); o.stop(t + dur + 0.05); } catch (e) {} };
  var SND = {
    slap: function () { noise(0, 0.05, 'highpass', 1800, 0.95); noise(0, 0.13, 'bandpass', 900, 0.9, 1.1); tone(0, 0.16, 'sine', 190, 48, 0.9); noise(0.03, 0.28, 'lowpass', 420, 0.35); },
    kiss: function () { tone(0, 0.07, 'sine', 500, 1100, 0.5); noise(0.05, 0.05, 'lowpass', 3200, 0.5); tone(0.09, 0.05, 'sine', 900, 1500, 0.35); },
    beat: function () { tone(0, 0.12, 'sine', 70, 40, 0.9); tone(0.17, 0.12, 'sine', 62, 38, 0.7); },
    swell: function () { noise(0, 0.9, 'lowpass', 420, 0.4); tone(0, 0.8, 'sine', 220, 330, 0.18); },
    chime: function () { tone(0, 0.7, 'sine', 880, 0, 0.25); tone(0.12, 0.7, 'sine', 1175, 0, 0.2); tone(0.24, 0.9, 'sine', 1568, 0, 0.18); },
    rustle: function () { for (var i = 0; i < 6; i++) noise(i * 0.05, 0.08, 'highpass', 3500, 0.25); },
    thud: function () { noise(0, 0.14, 'lowpass', 500, 0.9); tone(0, 0.18, 'sine', 120, 45, 0.9); },
    splat: function () { noise(0, 0.32, 'lowpass', 1300, 0.9); tone(0, 0.22, 'sine', 240, 60, 0.8); noise(0.12, 0.25, 'bandpass', 600, 0.5, 2); },
    pop: function () { noise(0, 0.06, 'highpass', 1200, 0.9); tone(0, 0.08, 'sine', 300, 90, 0.8); },
    water: function () { noise(0, 0.6, 'bandpass', 1600, 0.4, 1.5); noise(0.1, 0.5, 'lowpass', 900, 0.4); },
    boop: function () { tone(0, 0.14, 'sine', 520, 300, 0.7); },
    giggle: function () { for (var i = 0; i < 5; i++) tone(i * 0.11, 0.08, 'triangle', 760 + (i % 2) * 140, 0, 0.35); },
    glass: function () { noise(0, 0.1, 'highpass', 5000, 0.9); for (var i = 0; i < 9; i++) tone(0.03 + i * 0.045, 0.12, 'sine', rnd(2800, 6200), 0, 0.12); noise(0.05, 0.4, 'highpass', 4000, 0.25); },
    whistle: function () { tone(0, 0.55, 'sine', 500, 1700, 0.22); },
    boom: function () { noise(0, 0.9, 'lowpass', 260, 1, 0.7); tone(0, 0.7, 'sine', 110, 30, 0.95); },
    thunder: function () { noise(0, 1.4, 'lowpass', 220, 0.9); tone(0, 1, 'sine', 70, 28, 0.7); noise(0, 0.12, 'highpass', 2500, 0.8); },
    scream: function () { tone(0, 0.9, 'sawtooth', 900, 380, 0.4); tone(0, 0.9, 'square', 1330, 520, 0.2); noise(0, 0.9, 'bandpass', 1800, 0.25, 1); },
    tick: function () { noise(0, 0.03, 'bandpass', 2200, 0.7, 3); tone(0, 0.05, 'square', 1500, 0, 0.18); },
    wind: function () { noise(0, 2.2, 'bandpass', 700, 0.12, 0.8); }
  };
  var snd = function (n, at) { if (at) { var o = cur; if (o) o.__t.push(setTimeout(function () { SND[n](); }, at)); } else SND[n](); };
  var vib = function (p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) {} };
  /* ---- stage ---- */
  var close = function () { if (!cur) return; cur.__t.forEach(clearTimeout); var c = cur; cur = null; try { c.remove(); } catch (e) {} };
  var stage = function () { close(); var o = el('div', 'position:fixed;left:0;top:0;width:100vw;height:100vh;height:100dvh;z-index:100400;overflow:hidden;perspective:900px;touch-action:none;background:transparent'); var w = el('div', 'position:absolute;left:0;top:0;width:100%;height:100%;transform-style:preserve-3d'); o.appendChild(w); o.__t = []; o.__w = w; o.__close = close; document.body.appendChild(o); cur = o; return o; };
  var at = function (ms, f) { var o = cur; if (!o) return; o.__t.push(setTimeout(function () { if (cur === o) f(); }, ms)); };
  var an = function (e, k, d, x) { try { return e.animate(k, Object.assign({ duration: d, fill: 'forwards', easing: 'ease-out' }, x || {})); } catch (er) { return null; } };
  var add = function (c, h, par) { var e = el('div', c, h); (par || cur.__w).appendChild(e); return e; };
  var shake = function (mag, ms) { if (!cur) return; an(cur.__w, [{ transform: 'translate(0,0)' }, { transform: 'translate(' + mag + 'px,' + (-mag) + 'px) rotate(1deg)' }, { transform: 'translate(' + (-mag) + 'px,' + mag + 'px) rotate(-1deg)' }, { transform: 'translate(' + (mag / 2) + 'px,0)' }, { transform: 'translate(0,0)' }], ms || 380, { easing: 'linear' }); };
  var flash = function (col, ms) { var f = add('position:absolute;inset:0;background:' + col + ';opacity:0;pointer-events:none'); an(f, [{ opacity: 0.95 }, { opacity: 0 }], ms || 240); };
  var tint = function (col, inMs, outAt, outMs) { var f = add('position:absolute;inset:0;background:' + col + ';opacity:0;pointer-events:none'); an(f, [{ opacity: 0 }, { opacity: 1 }], inMs); at(outAt, function () { an(f, [{ opacity: 1 }, { opacity: 0 }], outMs); }); return f; };
  var fadeOut = function (e, atMs, ms) { at(atMs, function () { an(e, [{ opacity: 1 }, { opacity: 0 }], ms || 600); }); };

  /* ---- effects ---- */
  var E = {};
  var heartsUp = function (n, x0, x1, top, base) { for (var i = 0; i < n; i++) { var s = rnd(22, 52), hh = add('position:absolute;left:' + rnd(x0, x1) + '%;top:' + top + '%;width:' + s + 'px;height:' + s * 0.9 + 'px', A.heart()); an(hh, [{ transform: 'translateY(0) scale(.4)', opacity: 1 }, { transform: 'translateY(-' + rnd(260, 580) + 'px) scale(1)', opacity: 0 }], rnd(1500, 2600), { delay: (base || 0) + rnd(0, 700) }); } };
  E.slap = function () {
    var w = W(), h = H(), hh = Math.min(h * 1.0, w * 1.9), hw = hh * 0.6;
    var hand = add('position:absolute;left:50%;top:50%;width:' + hw + 'px;height:' + hh + 'px;margin:' + (-hh / 2) + 'px 0 0 ' + (-hw / 2) + 'px;filter:drop-shadow(0 24px 20px rgba(0,0,0,.45));transform-origin:50% 85%;z-index:5', A.hand());
    var arcs = add('position:absolute;inset:0;pointer-events:none;opacity:0', S('0 0 100 100', '<g fill="none" stroke="#fff" stroke-linecap="round" stroke-width="2.2"><path d="M78 18Q92 40 80 66"/><path d="M68 12Q88 40 72 74" opacity=".6"/></g>', 'none'));
    an(hand, [{ transform: 'translate(70%,15%) rotate(60deg) scale(.95)', opacity: 1, offset: 0 }, { transform: 'translate(0%,0%) rotate(-6deg) scale(1.12)', opacity: 1, offset: 1 }], 500, { easing: 'cubic-bezier(.45,0,.9,.5)' });
    var vig = add('position:absolute;inset:0;pointer-events:none;opacity:0;background:radial-gradient(ellipse at center,rgba(255,40,40,0) 30%,rgba(190,0,0,.6) 100%)');
    var ph = Math.min(h * 1.1, w * 1.6), pw = ph * 108 / 130, wash = add('position:absolute;inset:0;pointer-events:none;opacity:0;background:rgba(220,20,30,.26)');
    var pr = add('position:absolute;left:50%;top:50%;width:' + pw + 'px;height:' + ph + 'px;margin:' + (-ph / 2) + 'px 0 0 ' + (-pw / 2) + 'px;pointer-events:none;opacity:0;transform:rotate(-10deg)', A.print());
    at(500, function () { snd('slap'); shake(26, 420); flash('#fff', 180); vib([40, 25, 70]); an(pr, [{ opacity: 0 }, { opacity: 0.93 }], 70); an(wash, [{ opacity: 0 }, { opacity: 1 }], 120); an(vig, [{ opacity: 0 }, { opacity: 1 }], 120); an(arcs, [{ opacity: 1 }, { opacity: 0 }], 420); });
    at(850, function () { an(hand, [{ transform: 'translate(0%,0%) rotate(-6deg) scale(1.12)', opacity: 1 }, { transform: 'translate(-100%,10%) rotate(-40deg) scale(.9)', opacity: 0 }], 420, { easing: 'ease-in' }); });
    at(4000, function () { an(pr, [{ opacity: 0.93 }, { opacity: 0 }], 900); an(wash, [{ opacity: 1 }, { opacity: 0 }], 900); an(vig, [{ opacity: 1 }, { opacity: 0 }], 900); });
    return 5000;
  };
  E.kiss = function () {
    var w = W(), lw = Math.min(w * 0.85, 380), lh = lw * 0.67;
    var L = add('position:absolute;left:50%;top:50%;width:' + lw + 'px;height:' + lh + 'px;margin:' + (-lh / 2) + 'px 0 0 ' + (-lw / 2) + 'px;filter:drop-shadow(0 12px 10px rgba(0,0,0,.35))', A.lips());
    an(L, [{ transform: 'translate(-60%,-80%) scale(.1) rotate(-40deg)', opacity: 0 }, { transform: 'scale(1.25) rotate(-10deg)', opacity: 1, offset: 0.7 }, { transform: 'scale(1) rotate(-8deg)', opacity: 1 }], 520);
    tint('rgba(255,105,150,.22)', 300, 2900, 600);
    at(420, function () {
      snd('kiss'); vib(60);
      for (var i = 0; i < 9; i++) { var s = rnd(70, 190), p = add('position:absolute;left:' + rnd(0, 88) + '%;top:' + rnd(0, 85) + '%;width:' + s + 'px;height:' + s * 0.67 + 'px;opacity:0;transform:rotate(' + rnd(-50, 50) + 'deg)', A.lips()); an(p, [{ opacity: 0 }, { opacity: 0.78 }], 220, { delay: i * 70 }); }
      heartsUp(14, 10, 90, 60, 0);
    });
    at(2900, function () { cur.__w.childNodes.forEach(function (n) { an(n, [{ opacity: 1 }, { opacity: 0 }], 600); }); });
    return 3700;
  };
  E.heart = function () {
    tint('rgba(255,120,160,.2)', 400, 4500, 700);
    var big = add('position:absolute;left:50%;top:50%;width:46vmin;height:42vmin;margin:-21vmin 0 0 -23vmin;opacity:.95;filter:drop-shadow(0 10px 10px rgba(0,0,0,.3))', A.heart());
    an(big, [{ transform: 'scale(.1)' }, { transform: 'scale(1)', offset: 0.25 }, { transform: 'scale(.88)', offset: 0.4 }, { transform: 'scale(1)', offset: 0.55 }, { transform: 'scale(.88)', offset: 0.7 }, { transform: 'scale(1.05)', offset: 0.85 }, { transform: 'scale(0)', opacity: 0 }], 3000);
    [0, 900, 1800, 2700].forEach(function (t) { snd('beat', t); });
    for (var i = 0; i < 48; i++) { var s = rnd(22, 72), c = pick([['#ff8fab', '#e5174a'], ['#ff6b8b', '#d90429'], ['#ffc2d1', '#ff4d6d']]), e = add('position:absolute;left:' + rnd(-4, 98) + '%;top:-14%;width:' + s + 'px;height:' + s * 0.9 + 'px;filter:drop-shadow(0 4px 3px rgba(0,0,0,.25))', A.heart(c[0], c[1])), sw = rnd(-50, 50); an(e, [{ transform: 'translate(0,0) rotate(' + rnd(-25, 25) + 'deg)' }, { transform: 'translate(' + sw + 'px,' + H() * 0.6 + 'px) rotate(' + rnd(-45, 45) + 'deg)', offset: 0.5 }, { transform: 'translate(' + (-sw) + 'px,' + H() * 1.25 + 'px) rotate(' + rnd(-70, 70) + 'deg)' }], rnd(2600, 4200), { delay: rnd(0, 1500), easing: 'ease-in' }); }
    vib([30, 80, 30]);
    return 5600;
  };
  E.hug = function () {
    var w = W(), h = H(), sz = Math.min(w * 0.62, h * 0.7);
    var mk = function (side) { return add('position:absolute;top:50%;' + side + ':0;width:' + sz + 'px;height:' + sz * 1.2 + 'px;margin-top:' + (-sz * 0.6) + 'px;filter:drop-shadow(0 14px 12px rgba(0,0,0,.4))', A.hand()); };
    var l = mk('left'), r = mk('right'), rotL = 'rotate(90deg)', rotR = 'rotate(-90deg) scaleX(-1)';
    an(l, [{ transform: 'translateX(-110%) ' + rotL }, { transform: 'translateX(' + w * 0.18 + 'px) ' + rotL }], 700, { easing: 'ease-in-out' });
    an(r, [{ transform: 'translateX(110%) ' + rotR }, { transform: 'translateX(' + (-w * 0.18) + 'px) ' + rotR }], 700, { easing: 'ease-in-out' });
    tint('rgba(255,150,170,.25)', 500, 2700, 600);
    at(650, function () { snd('swell'); vib([60, 40, 60]); an(cur.__w, [{ transform: 'scale(1)' }, { transform: 'scale(.94)' }, { transform: 'scale(1)' }, { transform: 'scale(.95)' }, { transform: 'scale(1)' }], 1300, { easing: 'ease-in-out' }); heartsUp(16, 20, 80, 55, 0); });
    at(2300, function () { an(l, [{ transform: 'translateX(' + w * 0.18 + 'px) ' + rotL }, { transform: 'translateX(-110%) ' + rotL }], 600); an(r, [{ transform: 'translateX(' + (-w * 0.18) + 'px) ' + rotR }, { transform: 'translateX(110%) ' + rotR }], 600); });
    return 3300;
  };
  E.rose = function () {
    var w = W(), h = H(), rw = Math.min(w * 0.5, 230), rh = rw * 1.66;
    tint('rgba(255,170,190,.2)', 400, 3300, 700);
    var r = add('position:absolute;left:50%;top:0;width:' + rw + 'px;height:' + rh + 'px;margin-left:' + (-rw / 2) + 'px;filter:drop-shadow(0 12px 10px rgba(0,0,0,.35))', A.rose());
    an(r, [{ transform: 'translateY(-' + rh + 'px) rotate(-60deg) scale(.6)' }, { transform: 'translateY(' + h * 0.32 + 'px) rotate(10deg) scale(1)', offset: 0.8 }, { transform: 'translateY(' + h * 0.28 + 'px) rotate(0deg) scale(1)' }], 1100, { easing: 'ease-in' });
    at(1050, function () {
      snd('chime'); vib(40);
      for (var i = 0; i < 46; i++) { var s = rnd(14, 34), p = add('position:absolute;left:50%;top:' + h * 0.4 + 'px;width:' + s + 'px;height:' + s * 1.3 + 'px;background:radial-gradient(ellipse at 30% 30%,#ff8fab,#c9184a);border-radius:60% 40% 60% 40%;box-shadow:0 2px 3px rgba(0,0,0,.25)'), a = rnd(0, 6.283), d = rnd(80, Math.max(w, h) * 0.5); an(p, [{ transform: 'translate(0,0) scale(.3)', opacity: 1 }, { transform: 'translate(' + Math.cos(a) * d + 'px,' + Math.sin(a) * d * 0.7 + 'px) rotate(' + rnd(-180, 180) + 'deg) scale(1)', offset: 0.35, opacity: 1 }, { transform: 'translate(' + Math.cos(a) * d * 1.2 + 'px,' + (h * 0.7 + rnd(0, 120)) + 'px) rotate(' + rnd(-360, 360) + 'deg) scale(.9)', opacity: 0 }], rnd(2200, 3600)); }
    });
    return 4600;
  };
  E.letter = function () {
    var w = W(), h = H(), ew = Math.min(w * 0.82, 380), eh = ew * 0.75;
    tint('rgba(255,224,130,.22)', 400, 3100, 600);
    var box = add('position:absolute;left:50%;top:50%;width:' + ew + 'px;height:' + eh + 'px;margin:' + (-eh / 2 + 40) + 'px 0 0 ' + (-ew / 2) + 'px;filter:drop-shadow(0 14px 12px rgba(0,0,0,.35))');
    var paper = add('position:absolute;left:8%;top:14%;width:84%;height:70%;background:#fff;border-radius:6px;box-shadow:inset 0 0 0 2px #f3d9a4;background-image:repeating-linear-gradient(#fff 0 18px,#f1e3c4 18px 20px)', '', box);
    add('position:absolute;inset:0', A.envelope(), box);
    var flap = add('position:absolute;left:0;top:0;width:100%;height:55%;transform-origin:50% 0;backface-visibility:hidden', S('0 0 120 50', '<path d="M2 4L60 48L118 4z" fill="#f9c846" stroke="#e0a21a" stroke-width="2"/>'), box);
    an(box, [{ transform: 'translateY(-' + h + 'px) scale(.5)', opacity: 0 }, { transform: 'translateY(0) scale(1)', opacity: 1 }], 650, { easing: 'cubic-bezier(.2,.9,.3,1.2)' });
    at(800, function () { snd('rustle'); an(flap, [{ transform: 'rotateX(0deg)' }, { transform: 'rotateX(180deg)' }], 500); });
    at(1200, function () { snd('chime'); an(paper, [{ transform: 'translateY(0)' }, { transform: 'translateY(-' + eh * 0.9 + 'px) scale(1.1)' }], 800); heartsUp(18, 15, 85, 50, 0); });
    return 3900;
  };
  E.pillow = function () {
    var w = W(), h = H(), pw = Math.max(w * 1.25, h * 0.9), ph = pw * 0.65;
    var p = add('position:absolute;left:50%;top:50%;width:' + pw + 'px;height:' + ph + 'px;margin:' + (-ph / 2) + 'px 0 0 ' + (-pw / 2) + 'px;filter:drop-shadow(0 20px 18px rgba(0,0,0,.4))', A.pillow());
    an(p, [{ transform: 'translateX(-120%) rotate(-35deg) scale(.7)' }, { transform: 'translateX(0) rotate(4deg) scale(1)' }], 300, { easing: 'cubic-bezier(.55,0,.95,.5)' });
    at(290, function () {
      snd('thud'); shake(24, 420); vib([50, 30, 50]); flash('rgba(255,255,255,.7)', 200);
      for (var i = 0; i < 80; i++) { var s = rnd(14, 34), f = add('position:absolute;left:' + rnd(10, 90) + '%;top:' + rnd(20, 80) + '%;width:' + s * 0.45 + 'px;height:' + s + 'px;background:' + pick(['#fff', '#fff7f2', '#ffe8ef']) + ';border-radius:50%;box-shadow:0 1px 2px rgba(0,0,0,.18)'), dx = rnd(-160, 160); an(f, [{ transform: 'translate(0,0) rotate(0deg) scale(.4)', opacity: 1 }, { transform: 'translate(' + dx * 0.5 + 'px,-' + rnd(40, 160) + 'px) rotate(' + rnd(-200, 200) + 'deg) scale(1)', offset: 0.3, opacity: 1 }, { transform: 'translate(' + dx + 'px,' + (h * 0.7 + rnd(0, 160)) + 'px) rotate(' + rnd(-540, 540) + 'deg) scale(1)', opacity: 0 }], rnd(2200, 3600), { easing: 'ease-in-out' }); }
    });
    at(520, function () { an(p, [{ transform: 'translateX(0) rotate(4deg) scale(1)', opacity: 1 }, { transform: 'translateX(120%) rotate(30deg) scale(.8)', opacity: 0 }], 380, { easing: 'ease-in' }); });
    return 4000;
  };
  var drips = function (par, n, hMin, hMax, cols) { for (var j = 0; j < n; j++) { var wd = rnd(14, 40), dr = add('position:absolute;left:' + rnd(0, 97) + '%;top:' + rnd(-4, 30) + '%;width:' + wd + 'px;height:' + rnd(H() * hMin, H() * hMax) + 'px;background:' + cols + ';border-radius:0 0 ' + wd + 'px ' + wd + 'px;transform-origin:top', '', par); an(dr, [{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }], rnd(1800, 3200), { delay: 250, easing: 'ease-in' }); } };
  var blobs = function (par, n, bg) { for (var i = 0; i < n; i++) { var r = rnd(30, 120), c = add('position:absolute;left:' + rnd(-5, 100) + '%;top:' + rnd(-5, 100) + '%;width:' + r + 'px;height:' + r * rnd(0.8, 1.2) + 'px;margin:' + (-r / 2) + 'px;border-radius:' + rnd(40, 50) + '% ' + rnd(40, 55) + '% ' + rnd(40, 50) + '% ' + rnd(40, 55) + '%;background:' + bg, '', par); an(c, [{ transform: 'scale(0)' }, { transform: 'scale(1.2)', offset: 0.7 }, { transform: 'scale(1)' }], 180, { delay: rnd(0, 140) }); } };
  E.tomato = function () {
    var w = W(), h = H(), ts = Math.min(w * 0.55, 240);
    var t = add('position:absolute;left:50%;bottom:0;width:' + ts + 'px;height:' + ts + 'px;margin-left:' + (-ts / 2) + 'px;filter:drop-shadow(0 12px 10px rgba(0,0,0,.35))', A.tomato());
    an(t, [{ transform: 'translateY(60%) scale(.15) rotate(0deg)', opacity: 1 }, { transform: 'translateY(-' + h * 0.4 + 'px) scale(1.6) rotate(240deg)', opacity: 1, offset: 0.85 }, { transform: 'translateY(-' + h * 0.42 + 'px) scale(4) rotate(300deg)', opacity: 0 }], 520, { easing: 'ease-in' });
    var sp = add('position:absolute;inset:0;pointer-events:none;opacity:0');
    at(500, function () { snd('splat'); shake(20, 360); vib([60, 40, 80]); sp.style.opacity = 1; blobs(sp, 34, 'radial-gradient(circle at 35% 30%,#ff6a55,#c62820 60%,#8c1410);opacity:.9'); drips(sp, 16, 0.15, 0.6, 'linear-gradient(90deg,#b71c1c,#e53935,#b71c1c)'); });
    at(3500, function () { an(sp, [{ opacity: 1 }, { opacity: 0 }], 900); });
    return 4500;
  };
  E.balloon = function () {
    var w = W(), h = H(), bs = Math.min(w * 0.45, 200);
    var b = add('position:absolute;left:50%;bottom:0;width:' + bs * 0.7 + 'px;height:' + bs + 'px;margin-left:' + (-bs * 0.35) + 'px;filter:drop-shadow(0 12px 10px rgba(0,0,0,.3))', A.balloon());
    an(b, [{ transform: 'translateY(60%) scale(.2)' }, { transform: 'translateY(-' + h * 0.45 + 'px) scale(1.8)' }], 600, { easing: 'ease-in' });
    var sp = add('position:absolute;inset:0;pointer-events:none;opacity:0');
    at(590, function () { b.style.display = 'none'; snd('pop'); snd('water', 40); shake(16, 360); vib([40, 30, 40]); sp.style.opacity = 1; var wash = add('position:absolute;inset:0;background:rgba(90,170,255,.28)', '', sp); an(wash, [{ opacity: 0 }, { opacity: 1 }], 200); blobs(sp, 40, 'radial-gradient(circle at 35% 30%,rgba(255,255,255,.75),rgba(110,190,255,.45) 55%,rgba(40,130,230,.35));box-shadow:inset 0 -3px 6px rgba(255,255,255,.4)'); drips(sp, 22, 0.2, 0.7, 'linear-gradient(90deg,rgba(120,190,255,.4),rgba(255,255,255,.55),rgba(120,190,255,.4))'); });
    at(3300, function () { an(sp, [{ opacity: 1 }, { opacity: 0 }], 900); });
    return 4300;
  };

  E.poke = function () {
    var w = W(), h = H(), fw = Math.min(w * 0.2, 90);
    var f = add('position:absolute;left:50%;bottom:0;width:' + fw + 'px;height:' + fw * 2.8 + 'px;margin-left:' + (-fw / 2) + 'px;filter:drop-shadow(0 12px 10px rgba(0,0,0,.35))', A.finger());
    var spots = [[0.5, 0.45], [0.33, 0.55], [0.64, 0.4]];
    spots.forEach(function (s, i) {
      var t0 = 300 + i * 950, tx = (s[0] - 0.5) * w, ty = -(h * (1 - s[1])) + fw * 0.5;
      at(t0, function () { an(f, [{ transform: 'translate(' + (i ? spots[i - 1][0] * w - w / 2 : tx) + 'px,40px) scale(1)' }, { transform: 'translate(' + tx + 'px,' + ty + 'px) scale(1.5)' }], 260, { easing: 'ease-in' }); });
      at(t0 + 255, function () {
        snd('boop'); vib(35); an(cur.__w, [{ transform: 'scale(1)' }, { transform: 'scale(.965)' }, { transform: 'scale(1)' }], 300);
        for (var k = 0; k < 3; k++) { var r = add('position:absolute;left:' + s[0] * 100 + '%;top:' + s[1] * 100 + '%;width:40px;height:40px;margin:-20px;border-radius:50%;border:4px solid rgba(255,255,255,.85);box-shadow:0 0 14px rgba(120,200,255,.8);opacity:0'); an(r, [{ transform: 'scale(.3)', opacity: 0.95 }, { transform: 'scale(' + (7 + k * 3) + ')', opacity: 0 }], 900, { delay: k * 140 }); }
      });
      at(t0 + 560, function () { an(f, [{ transform: 'translate(' + tx + 'px,' + ty + 'px) scale(1.5)' }, { transform: 'translate(' + tx + 'px,40px) scale(1)' }], 260); });
    });
    at(3200, function () { an(f, [{ opacity: 1 }, { opacity: 0 }], 300); });
    return 3700;
  };
  E.tickle = function () {
    var w = W(), h = H(), fw = Math.min(w * 0.26, 120);
    var f = add('position:absolute;left:0;top:0;width:' + fw + 'px;height:' + fw * 3 + 'px;filter:drop-shadow(0 10px 8px rgba(0,0,0,.3));transform-origin:50% 90%', A.feather());
    var kf = []; for (var i = 0; i < 9; i++) kf.push({ transform: 'translate(' + (i % 2 ? w * 0.7 : w * 0.05) + 'px,' + (h * 0.1 + i * h * 0.09) + 'px) rotate(' + (i % 2 ? 30 : -30) + 'deg)', offset: i / 8 });
    an(f, kf, 2600, { easing: 'ease-in-out' });
    an(cur.__w, [{ transform: 'rotate(-.8deg) translateX(-3px)' }, { transform: 'rotate(.8deg) translateX(3px)' }], 90, { iterations: 30, direction: 'alternate', easing: 'linear' });
    for (var j = 0; j < 5; j++) snd('giggle', j * 520);
    vib([30, 40, 30, 40, 30, 40, 30, 40, 30]);
    for (var k = 0; k < 24; k++) { var sp = add('position:absolute;left:' + rnd(0, 96) + '%;top:' + rnd(0, 90) + '%;width:' + rnd(10, 26) + 'px;height:' + rnd(10, 26) + 'px;background:radial-gradient(circle,#fff,#ffe082 60%,transparent 70%);border-radius:50%;opacity:0'); an(sp, [{ opacity: 0, transform: 'scale(.2)' }, { opacity: 1, transform: 'scale(1)', offset: 0.5 }, { opacity: 0, transform: 'scale(.3)' }], rnd(600, 1200), { delay: rnd(0, 2200) }); }
    return 3200;
  };
  E.crack = function () {
    var w = W(), h = H(), cx = w * rnd(0.35, 0.65), cy = h * rnd(0.35, 0.6), diag = Math.hypot(w, h), paths = '';
    for (var i = 0; i < 13; i++) { var a = i * 0.483 + rnd(-0.15, 0.15), x = cx, y = cy, d = 'M' + x.toFixed(1) + ' ' + y.toFixed(1), len = 0, tgt = rnd(diag * 0.35, diag * 0.9); while (len < tgt) { var st = rnd(40, 110); a += rnd(-0.28, 0.28); x += Math.cos(a) * st; y += Math.sin(a) * st; d += 'L' + x.toFixed(1) + ' ' + y.toFixed(1); len += st; } paths += '<path d="' + d + '" stroke-width="' + rnd(1.2, 3).toFixed(1) + '"/>'; }
    for (var r = 1; r < 5; r++) { var rr = r * Math.min(w, h) * 0.12, d2 = '', n = 10; for (var k = 0; k <= n; k++) { var ang = (k / n) * 6.283 + rnd(-0.1, 0.1), rad = rr * rnd(0.85, 1.15); d2 += (k ? 'L' : 'M') + (cx + Math.cos(ang) * rad).toFixed(1) + ' ' + (cy + Math.sin(ang) * rad).toFixed(1); } paths += '<path d="' + d2 + '" stroke-width="1.2" opacity=".75"/>'; }
    var sv = '<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 ' + w + ' ' + h + '" style="display:block"><defs><filter id="cks"><feDropShadow dx="1.5" dy="1.5" stdDeviation="1" flood-color="#000" flood-opacity=".7"/></filter></defs><g fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round" filter="url(#cks)">' + paths + '</g></svg>';
    var holder = add('position:absolute;inset:0;pointer-events:none;opacity:0', sv);
    var glass = add('position:absolute;inset:0;pointer-events:none;opacity:0;background:radial-gradient(circle at ' + cx + 'px ' + cy + 'px,rgba(255,255,255,.18),rgba(255,255,255,.04) 60%)');
    at(120, function () {
      snd('glass'); shake(18, 360); flash('rgba(255,255,255,.8)', 120); vib([30, 20, 60]); holder.style.opacity = 1; an(glass, [{ opacity: 0 }, { opacity: 1 }], 200);
      holder.querySelectorAll('path').forEach(function (p, idx) { var L = p.getTotalLength ? p.getTotalLength() : 600; p.style.strokeDasharray = L; an(p, [{ strokeDashoffset: L }, { strokeDashoffset: 0 }], 380 + idx * 15, { easing: 'ease-out' }); });
    });
    at(3500, function () { an(holder, [{ opacity: 1 }, { opacity: 0 }], 800); an(glass, [{ opacity: 1 }, { opacity: 0 }], 800); });
    return 4400;
  };
  E.confetti = function () {
    var w = W(), h = H(), cols = ['#ef5350', '#42a5f5', '#ffee58', '#66bb6a', '#ab47bc', '#ff9800', '#26c6da', '#f06292'];
    snd('pop'); snd('pop', 260); snd('chime', 400); vib([40, 60, 40]);
    for (var i = 0; i < 170; i++) {
      var left = i % 2 === 0, sx = left ? 0 : w, ex = rnd(0, 1) * w, mx = left ? rnd(0.1, 0.8) * w : rnd(0.2, 0.9) * w, my = h * rnd(0.12, 0.6), wd = rnd(8, 16), rot = rnd(-720, 720);
      var p = add('position:absolute;left:0;top:0;width:' + wd + 'px;height:' + wd * rnd(0.4, 1) + 'px;background:' + pick(cols) + ';border-radius:' + (Math.random() < 0.3 ? '50%' : '2px'));
      an(p, [{ transform: 'translate(' + sx + 'px,' + h + 'px) rotate(0deg)', opacity: 1 }, { transform: 'translate(' + mx + 'px,' + my + 'px) rotate(' + rot / 2 + 'deg)', offset: 0.35, opacity: 1 }, { transform: 'translate(' + ex + 'px,' + (h + 40) + 'px) rotate(' + rot + 'deg)', opacity: 1 }], rnd(2400, 3800), { delay: rnd(0, 400), easing: 'cubic-bezier(.2,.7,.4,1)' });
    }
    return 4500;
  };
  E.fireworks = function () {
    var w = W(), h = H(), cols = ['#ffd54f', '#ff7043', '#4fc3f7', '#f06292', '#aed581', '#ba68c8', '#fff176'];
    tint('rgba(2,6,30,.74)', 500, 4100, 600);
    [300, 1000, 1700, 2400, 3100].forEach(function (t0) {
      var x = rnd(0.15, 0.85) * w, y = rnd(0.15, 0.5) * h, c = pick(cols);
      at(t0, function () { snd('whistle'); var rk = add('position:absolute;left:' + x + 'px;top:' + h + 'px;width:6px;height:26px;background:linear-gradient(#fff,transparent);border-radius:3px'); an(rk, [{ transform: 'translateY(0)' }, { transform: 'translateY(-' + (h - y) + 'px)' }], 520, { easing: 'ease-out' }); });
      at(t0 + 540, function () {
        snd('boom'); vib(40); flash('rgba(255,255,255,.25)', 160);
        for (var i = 0; i < 36; i++) { var a = (i / 36) * 6.283, d = rnd(90, 230) * (w < 500 ? 0.8 : 1.3), s = rnd(5, 10), p = add('position:absolute;left:' + x + 'px;top:' + y + 'px;width:' + s + 'px;height:' + s + 'px;margin:' + (-s / 2) + 'px;border-radius:50%;background:' + (Math.random() < 0.3 ? '#fff' : c) + ';box-shadow:0 0 10px ' + c); an(p, [{ transform: 'translate(0,0)', opacity: 1 }, { transform: 'translate(' + Math.cos(a) * d + 'px,' + Math.sin(a) * d + 'px)', opacity: 1, offset: 0.55 }, { transform: 'translate(' + Math.cos(a) * d * 1.05 + 'px,' + (Math.sin(a) * d + 90) + 'px)', opacity: 0 }], rnd(1300, 1900)); }
      });
    });
    return 5200;
  };

  E.gift = function () {
    var w = W(), h = H(), gs = Math.min(w * 0.6, 280);
    tint('rgba(30,10,60,.55)', 400, 3500, 500);
    var box = add('position:absolute;left:50%;top:50%;width:' + gs + 'px;height:' + gs + 'px;margin:' + (-gs / 2) + 'px 0 0 ' + (-gs / 2) + 'px;filter:drop-shadow(0 16px 14px rgba(0,0,0,.45))', A.gift());
    an(box, [{ transform: 'scale(0) rotate(-20deg)' }, { transform: 'scale(1) rotate(0deg)' }], 450, { easing: 'cubic-bezier(.2,.9,.3,1.3)' });
    at(550, function () { an(box, [{ transform: 'rotate(0)' }, { transform: 'rotate(-7deg)' }, { transform: 'rotate(7deg)' }, { transform: 'rotate(-7deg)' }, { transform: 'rotate(7deg)' }, { transform: 'rotate(0)' }], 1000, { easing: 'linear' }); for (var i = 0; i < 5; i++) snd('tick', i * 200); vib([30, 60, 30, 60, 30]); });
    at(1650, function () {
      snd('pop'); snd('chime', 120); shake(14, 300); flash('rgba(255,255,255,.7)', 220); vib(80);
      an(box, [{ transform: 'scale(1)' }, { transform: 'scale(1.18)' }, { transform: 'scale(1)' }], 350);
      for (var i = 0; i < 46; i++) { var a = rnd(0, 6.283), d = rnd(120, Math.max(w, h) * 0.55), s = rnd(10, 26), p = add('position:absolute;left:50%;top:48%;width:' + s + 'px;height:' + s + 'px;margin:' + (-s / 2) + 'px;background:' + pick(['#ffd54f', '#ff8a65', '#4fc3f7', '#f06292', '#aed581', '#fff']) + ';clip-path:' + (i % 2 ? 'polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%)' : 'circle(50%)')); an(p, [{ transform: 'translate(0,0) scale(.3) rotate(0)', opacity: 1 }, { transform: 'translate(' + Math.cos(a) * d + 'px,' + Math.sin(a) * d + 'px) scale(1) rotate(' + rnd(-300, 300) + 'deg)', opacity: 1, offset: 0.6 }, { transform: 'translate(' + Math.cos(a) * d + 'px,' + (Math.sin(a) * d + 160) + 'px) scale(.8) rotate(' + rnd(-500, 500) + 'deg)', opacity: 0 }], rnd(1500, 2600)); }
    });
    return 4200;
  };
  E.lightning = function () {
    var w = W(), h = H();
    tint('rgba(5,8,25,.78)', 300, 3200, 600);
    var bolt = function () {
      var x = rnd(0.2, 0.8) * w, y = 0, d = 'M' + x.toFixed(0) + ' 0', br = '';
      while (y < h) { x += rnd(-60, 60); y += rnd(50, 110); d += 'L' + x.toFixed(0) + ' ' + y.toFixed(0); if (Math.random() < 0.35) { var bx = x, by = y, bd = 'M' + bx.toFixed(0) + ' ' + by.toFixed(0); for (var k = 0; k < 3; k++) { bx += rnd(-70, 70); by += rnd(40, 80); bd += 'L' + bx.toFixed(0) + ' ' + by.toFixed(0); } br += '<path d="' + bd + '" stroke-width="2"/>'; } }
      var e = add('position:absolute;inset:0;pointer-events:none;opacity:0;filter:drop-shadow(0 0 10px #9fd3ff) drop-shadow(0 0 22px #5aa9ff)', '<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 ' + w + ' ' + h + '" style="display:block"><g fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round"><path d="' + d + '" stroke-width="5"/>' + br + '</g></svg>');
      an(e, [{ opacity: 1 }, { opacity: 0.2, offset: 0.3 }, { opacity: 1, offset: 0.45 }, { opacity: 0 }], 520, { easing: 'linear' }); flash('rgba(230,240,255,.8)', 280); shake(16, 330); snd('thunder'); vib([60, 30, 90]);
    };
    [350, 1100, 1700, 2250].forEach(function (t) { at(t, bolt); });
    return 3800;
  };
  E.ghost = function () {
    var w = W(), h = H(), gh = Math.min(h * 0.8, w * 1.3), gw = gh * 0.8;
    var bg = add('position:absolute;inset:0;background:#000;opacity:0'); an(bg, [{ opacity: 0 }, { opacity: 0.95 }], 500); at(3100, function () { an(bg, [{ opacity: 0.95 }, { opacity: 0 }], 500); });
    var g = add('position:absolute;left:50%;top:50%;width:' + gw + 'px;height:' + gh + 'px;margin:' + (-gh / 2) + 'px 0 0 ' + (-gw / 2) + 'px;opacity:0;filter:drop-shadow(0 0 30px rgba(190,220,255,.8))', A.ghost());
    at(900, function () { snd('scream'); vib([100, 40, 150, 40, 200]); flash('#fff', 140); an(g, [{ transform: 'scale(.05) translateY(40%)', opacity: 0 }, { transform: 'scale(.6) rotate(-4deg)', opacity: 1, offset: 0.4 }, { transform: 'scale(1.05) rotate(3deg)', opacity: 1 }], 900, { easing: 'cubic-bezier(.5,0,.9,.4)' }); shake(18, 600); });
    at(1900, function () { flash('#fff', 120); an(g, [{ transform: 'scale(1.05) rotate(3deg)', opacity: 1 }, { transform: 'scale(1.08) rotate(-3deg)', opacity: 1 }, { transform: 'scale(1.05) rotate(3deg)', opacity: 1 }], 600, { iterations: 2 }); });
    at(2900, function () { an(g, [{ opacity: 1 }, { opacity: 0 }], 400); });
    return 3800;
  };
  E.bomb = function () {
    var w = W(), h = H(), bs = Math.min(w * 0.55, 260);
    var b = add('position:absolute;left:50%;top:50%;width:' + bs + 'px;height:' + bs * 1.1 + 'px;margin:' + (-bs * 0.55) + 'px 0 0 ' + (-bs / 2) + 'px;filter:drop-shadow(0 16px 12px rgba(0,0,0,.45))', A.bomb());
    an(b, [{ transform: 'scale(0) translateY(-60%)' }, { transform: 'scale(1) translateY(0)' }], 400, { easing: 'cubic-bezier(.2,.9,.3,1.3)' });
    var spark = add('position:absolute;left:calc(50% + ' + (bs * 0.16 - 9) + 'px);top:calc(50% + ' + (-bs * 0.45 - 9) + 'px);width:18px;height:18px;border-radius:50%;background:radial-gradient(circle,#fff,#ffeb3b 40%,#ff6d00);box-shadow:0 0 14px #ff9100');
    an(spark, [{ transform: 'scale(1)' }, { transform: 'scale(1.5)' }, { transform: 'scale(.8)' }, { transform: 'scale(1.4)' }], 180, { iterations: 14 });
    [500, 1000, 1500].forEach(function (t) { snd('tick', t); });
    at(2000, function () {
      b.style.display = 'none'; spark.style.display = 'none'; snd('boom'); vib([200, 60, 120]); shake(44, 700); flash('#fff', 260);
      var fb = add('position:absolute;left:50%;top:50%;width:60vmax;height:60vmax;margin:-30vmax 0 0 -30vmax;border-radius:50%;background:radial-gradient(circle,#fff 0,#ffe082 12%,#ff9800 35%,#e53935 58%,rgba(120,20,0,.7) 75%,transparent 80%)'); an(fb, [{ transform: 'scale(0)', opacity: 1 }, { transform: 'scale(1.1)', opacity: 1, offset: 0.35 }, { transform: 'scale(1.4)', opacity: 0 }], 1300);
      var ring = add('position:absolute;left:50%;top:50%;width:40vmax;height:40vmax;margin:-20vmax 0 0 -20vmax;border-radius:50%;border:10px solid rgba(255,255,255,.8)'); an(ring, [{ transform: 'scale(0)', opacity: 1 }, { transform: 'scale(2.4)', opacity: 0 }], 900);
      var sm = add('position:absolute;inset:0;background:radial-gradient(circle at 50% 55%,rgba(40,30,30,.85),rgba(10,10,10,.92));opacity:0'); an(sm, [{ opacity: 0 }, { opacity: 1, offset: 0.35 }, { opacity: 0 }], 2200, { delay: 250 });
      for (var i = 0; i < 40; i++) { var a = rnd(0, 6.283), d = rnd(150, Math.max(w, h) * 0.8), s = rnd(6, 14), p = add('position:absolute;left:50%;top:50%;width:' + s + 'px;height:' + s + 'px;border-radius:50%;background:' + pick(['#ffeb3b', '#ff9800', '#ff5722']) + ';box-shadow:0 0 8px #ff9800'); an(p, [{ transform: 'translate(0,0)', opacity: 1 }, { transform: 'translate(' + Math.cos(a) * d + 'px,' + Math.sin(a) * d + 'px)', opacity: 0 }], rnd(800, 1500)); }
    });
    return 4800;
  };
  E.snow = function () {
    var h = H();
    tint('rgba(170,205,255,.22)', 600, 4500, 800);
    var fr = add('position:absolute;inset:0;pointer-events:none;opacity:0;background:radial-gradient(ellipse at center,rgba(255,255,255,0) 45%,rgba(220,240,255,.75) 100%)'); an(fr, [{ opacity: 0 }, { opacity: 1 }], 1500); at(4500, function () { an(fr, [{ opacity: 1 }, { opacity: 0 }], 800); });
    snd('wind'); vib(30);
    for (var i = 0; i < 95; i++) { var s = rnd(8, 30), p = add('position:absolute;left:' + rnd(-3, 100) + '%;top:-8%;width:' + s + 'px;height:' + s + 'px;opacity:' + rnd(0.6, 1) + ';filter:drop-shadow(0 1px 2px rgba(80,120,170,.5))', Math.random() < 0.55 ? A.snow() : '<div style="width:100%;height:100%;border-radius:50%;background:#fff"></div>'), sw = rnd(30, 90); an(p, [{ transform: 'translate(0,0) rotate(0deg)' }, { transform: 'translate(' + sw + 'px,' + h * 0.35 + 'px) rotate(120deg)', offset: 0.33 }, { transform: 'translate(' + (-sw) + 'px,' + h * 0.7 + 'px) rotate(240deg)', offset: 0.66 }, { transform: 'translate(' + sw * 0.5 + 'px,' + h * 1.15 + 'px) rotate(360deg)' }], rnd(3200, 5200), { delay: rnd(0, 1800), easing: 'linear' }); }
    return 6200;
  };
  /* ---- registry + hooks ---- */
  var LIST = [
['mlaugh', 'Laugh Rain', 'Laughing emojis everywhere', 'linear-gradient(160deg,#ffd54f,#ff8f00)', 'laugh'],
    ['mslap', 'Slap', 'Hit their screen', 'linear-gradient(160deg,#ff7a59,#c62828)', 'hand'],
    ['mkiss', 'Kiss', 'Leave a lipstick mark', 'linear-gradient(160deg,#ff6f91,#c2185b)', 'lips'],
    ['mheart', 'Heart Rain', 'Hearts all over', 'linear-gradient(160deg,#ff8fab,#e91e63)', 'heart'],
    ['mhug', 'Hug', 'A big warm hug', 'linear-gradient(160deg,#ffb74d,#ef6c00)', 'hug'],
    ['mrose', 'Rose', 'A rose for you', 'linear-gradient(160deg,#f06292,#880e4f)', 'rose'],
    ['mletter', 'Love Letter', 'Open the envelope', 'linear-gradient(160deg,#ffd54f,#ff8f00)', 'envelope'],
    ['mpillow', 'Pillow Fight', 'Feathers everywhere', 'linear-gradient(160deg,#ba68c8,#6a1b9a)', 'pillow'],
    ['mtomato', 'Tomato Splat', 'Splat on screen', 'linear-gradient(160deg,#ef5350,#b71c1c)', 'tomato'],
    ['mballoon', 'Water Balloon', 'Splash!', 'linear-gradient(160deg,#4fc3f7,#0277bd)', 'balloon'],
    ['mpoke', 'Poke', 'Poke poke poke', 'linear-gradient(160deg,#4db6ac,#00695c)', 'finger'],
    ['mtickle', 'Tickle', 'Feather tickle', 'linear-gradient(160deg,#f48fb1,#ad1457)', 'feather'],
    ['mcrack', 'Cracked Screen', 'Glass breaks', 'linear-gradient(160deg,#78909c,#263238)', 'crack'],
    ['mconfetti', 'Confetti Pop', 'Party popper', 'linear-gradient(160deg,#ffca28,#ab47bc)', 'confetti'],
    ['mfireworks', 'Fireworks', 'Night sky show', 'linear-gradient(160deg,#5c6bc0,#1a237e)', 'fire'],
    ['mgift', 'Gift Box', 'Open a surprise', 'linear-gradient(160deg,#ef5350,#6a1b9a)', 'gift'],
    ['mlightning', 'Lightning', 'Thunder strike', 'linear-gradient(160deg,#5c7cfa,#1b1f4b)', 'bolt'],
    ['mghost', 'Ghost Boo', 'Surprise scare', 'linear-gradient(160deg,#607d8b,#111)', 'ghost'],
    ['mbomb', 'Bomb', 'Tick tick boom', 'linear-gradient(160deg,#ff8a50,#bf360c)', 'bomb'],
    ['msnow', 'Snowfall', 'Winter snow', 'linear-gradient(160deg,#81d4fa,#3f6fb5)', 'snow']
  ];
  A.laugh = function () { return S('0 0 64 64', '<circle cx="32" cy="32" r="28" fill="#ffd54f"/><circle cx="23" cy="26" r="4" fill="#4a2c00"/><circle cx="41" cy="26" r="4" fill="#4a2c00"/><path d="M18 35Q32 58 46 35Z" fill="#4a2c00"/>'); };
E.laugh = function () {
  var layer = document.createElement('div');
  layer.style.cssText = 'position:fixed;inset:0;z-index:100030;pointer-events:none;overflow:hidden';
  document.body.appendChild(layer);
  var faces = [0x1F602, 0x1F923, 0x1F606, 0x1F604].map(function (c) { return String.fromCodePoint(c); });
  for (var i = 0; i < 70; i++) {
    var s = document.createElement('div');
    s.textContent = faces[i % faces.length];
    s.style.cssText = 'position:absolute;top:0;left:' + (Math.random() * 100) + '%;font-size:' + (28 + Math.random() * 26) + 'px';
    layer.appendChild(s);
    var spin = (Math.random() < 0.5 ? -1 : 1) * 360;
    s.animate([{ transform: 'translateY(-12vh) rotate(0deg)' }, { transform: 'translateY(112vh) rotate(' + spin + 'deg)' }], { duration: 2200 + Math.random() * 1400, delay: Math.random() * 2200, easing: 'linear', fill: 'both' });
  }
  try { navigator.vibrate && navigator.vibrate([30, 40, 30]); } catch (e) {}
  setTimeout(function () { layer.remove(); }, 4800);
  return 4800;
};
LIST.forEach(function (r) { REG[r[0]] = { id: r[0], t: r[1], s: r[2], bg: r[3], ic: A[r[4]], run: E[r[0].slice(1)] }; });
  var st = document.createElement('style');
  st.textContent = '.hc-fxc{position:relative;display:block;width:224px;max-width:100%;border-radius:20px;padding:12px 14px;color:#fff;cursor:pointer;box-shadow:0 4px 0 rgba(0,0,0,.2),0 9px 16px rgba(0,0,0,.25);user-select:none;-webkit-user-select:none;overflow:hidden;box-sizing:border-box}.hc-fxc .ic{width:40px;height:40px;float:left;margin-right:10px;filter:drop-shadow(0 3px 2px rgba(0,0,0,.35))}.hc-fxc .tt{font:800 14px Poppins,system-ui,sans-serif;padding-top:2px}.hc-fxc .tp{font:500 12px system-ui,sans-serif;opacity:.95;margin-top:2px}.hc-fxc .x{clear:both;padding-top:8px;font:500 14px system-ui,sans-serif;word-break:break-word;filter:blur(7px);transition:filter .4s}.hc-fxc.done .x,.hc-b.me .hc-fxc .x{filter:none}.hc-fxc.done .tp{display:none}';
  document.head.appendChild(st);
  var _fp = window.fxParse; window.fxParse = function (b) { var r = _fp(b); if (r) return r; var m = /^~fx:(m[a-z]+)~([\s\S]*)$/.exec(String(b || '')); return m && REG[m[1]] ? { id: m[1], text: m[2] } : null; };
  var _pl = window.fxPlain; window.fxPlain = function (b) { var f = window.fxParse(b); return f && REG[f.id] ? 'Magic: ' + REG[f.id].t : _pl(b); };
  var _fh = window.fxHtml; window.fxHtml = function (f, mid, created) { if (f && window.RXC[f.id]) return '<div class="hc-bigrx" data-lot="' + f.id + '">' + window.RXC[f.id] + '</div>';
    var d = REG[f.id]; if (!d) return _fh(f, mid, created);
    var sid = String(mid || '').replace(/[^\w-]/g, '');
    return '<div class="hc-mg hc-fxc' + (doneL.indexOf(sid) >= 0 ? ' done' : '') + '" data-fx="' + f.id + '" data-sid="' + sid + '" style="background:' + d.bg + '"><div class="ic">' + d.ic() + '</div><div class="tt">' + d.t + '</div><div class="tp">Tap to open</div><div class="x">' + esc(f.text) + '</div></div>';
  };
  var markDone = function (sid) { if (!sid) return; if (doneL.indexOf(sid) < 0) { doneL.push(sid); if (doneL.length > 300) doneL.shift(); try { localStorage.setItem('hc-mgdone', JSON.stringify(doneL)); } catch (e) {} } document.querySelectorAll('.hc-fxc[data-sid="' + sid + '"]').forEach(function (n) { n.classList.add('done'); }); };
  var play = function (id, sid) {
    var d = REG[id]; if (!d || !d.run) return;
    var o = stage(); ac(); var t0 = Date.now(), ms = 3000;
    try { ms = d.run() || 3000; } catch (e) { close(); return; }
    var fin = function () { if (cur !== o) return; markDone(sid); an(o, [{ opacity: 1 }, { opacity: 0 }], 320); setTimeout(function () { if (cur === o) close(); }, 340); };
    o.addEventListener('click', function () { if (Date.now() - t0 > 700) fin(); });
    at(ms, fin);
  };
  document.addEventListener('click', function (e) { var b = e.target.closest ? e.target.closest('.hc-fxc') : null; if (!b) return; play(b.getAttribute('data-fx'), b.getAttribute('data-sid')); });
  window.__fxCards = function (card, send, mk) {
    LIST.forEach(function (r) { var d = REG[r[0]], w = mk('div', 'margin-top:8px;height:46px;display:flex;align-items:center'); var ic = mk('div', 'width:46px;height:46px;filter:drop-shadow(0 3px 2px rgba(0,0,0,.35))'); ic.innerHTML = d.ic(); w.appendChild(ic); card(d.t, d.s, d.bg, function () { return send(d.id, function (t) { return t; }); }, w); });
  };
  window.__fxPlay = play;
})();

window.__buildMagic = (box, send) => {
  const mk = (tag, css, txt) => { const e = document.createElement(tag); if (css) e.style.cssText = css; if (txt) e.textContent = txt; return e; };
  const hint = mk('div', 'font:600 12px system-ui,sans-serif;color:#6b7c85;padding:0 2px 10px', 'Scratch, Fog & Capsule cards need a message. Others send directly.');
  const grid = mk('div', 'display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px');
  const card = (title, sub, bg, fn, extra) => {
    const b = mk('div', 'border-radius:16px;padding:14px;cursor:pointer;color:#fff;box-shadow:0 4px 0 rgba(0,0,0,.18);background:' + bg);
    b.appendChild(mk('div', 'font:800 15px Poppins,system-ui,sans-serif', title)); b.appendChild(mk('div', 'font:500 12px system-ui,sans-serif;opacity:.92;margin-top:4px', sub)); if (extra) b.appendChild(extra);
    b.onclick = (e) => { if (e.target.tagName === 'INPUT') return; const r = fn(); if (r === 0) { hint.textContent = 'Type a message first!'; hint.style.color = '#d32f2f'; } else if (r === 1) { hint.textContent = 'Sent!'; hint.style.color = '#2e7d32'; } else { hint.style.color = '#d32f2f'; } };
    grid.appendChild(b);
  };
  card('Scratch Card', 'Scratch to reveal the message', 'linear-gradient(160deg,#ffb300,#f57c00)', () => send('mscratch', (t) => t));
  card('Fog Wipe', 'Wipe the fog to read', 'linear-gradient(160deg,#42a5f5,#1565c0)', () => send('mfog', (t) => t));
if (window.__fxCards) window.__fxCards(card, send, mk);
  const pad = (n) => (n < 10 ? '0' : '') + n, fmt = (d) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + 'T' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  const dt = mk('input', 'width:100%;box-sizing:border-box;margin-top:8px;padding:6px;border:0;border-radius:8px;color:#222;font:12px system-ui,sans-serif'); dt.type = 'datetime-local'; dt.min = fmt(new Date()); dt.value = fmt(new Date(Date.now() + 3600000));
  card('Time Capsule', 'Opens at the time you pick', 'linear-gradient(160deg,#5c6bc0,#283593)', () => send('mcap', (t) => { const ms = new Date(dt.value).getTime(); if (!(ms > Date.now() + 60000)) { hint.textContent = 'Pick a future time (at least 1 minute ahead).'; return null; } return Math.floor(ms / 1000) + '|' + t; }), dt);
  box.append(hint, grid);
};

/* Mobile only: sticker / magic / react sender panel. Loaded only on mobile. */
window.HC_MOBILE_FX = function (ctx) {
  const { panel, tabs, body, inp, sendText, flag, fire } = ctx;
const seg = document.createElement('div');
seg.style.cssText = 'display:flex;gap:8px;padding:6px 10px;background:#fff;border-bottom:1px solid #e6edf3;flex:0 0 auto';
const stg = document.createElement('div');
stg.style.cssText = 'display:none;flex:1;min-height:0;overflow-y:auto;padding:12px 10px;gap:14px;flex-wrap:wrap;align-content:flex-start;justify-content:center';
let stBuilt = false;
const toastC = (m) => { const d = document.createElement('div'); d.textContent = m; d.style.cssText = 'position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);background:rgba(0,0,0,.8);color:#fff;padding:10px 20px;border-radius:22px;font:600 14px Poppins,system-ui,sans-serif;z-index:100100;pointer-events:none;transition:opacity .4s'; document.body.appendChild(d); setTimeout(() => { d.style.opacity = '0'; }, 1100); setTimeout(() => d.remove(), 1600); };
const sendStk = (id, txt) => { const keep = inp.value; inp.value = txt; window.__fx = id; sendText(); inp.value = keep; fire(); toastC('Sticker sent'); };
const mkSeg = (label) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = label; b.style.cssText = 'border:0;border-radius:16px;padding:6px 16px;font:600 13px system-ui,sans-serif;cursor:pointer'; seg.appendChild(b); return b; };
const sbE = mkSeg('Emoji'), sbS = mkSeg('Sticker'), sbM = mkSeg('Magic');
const mgp = document.createElement('div');
mgp.style.cssText = 'display:none;flex:1;min-height:0;overflow-y:auto;padding:12px 10px';
let mgBuilt = false;
const rxp = document.createElement('div');
rxp.style.cssText = 'display:none;flex:1;min-height:0;overflow-y:auto;padding:12px 10px';
const rxGrid = document.createElement('div');
rxGrid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(80px,1fr));gap:2px';
window.RX_LIST.forEach(function (r) {
  const c = document.createElement('button');
  c.type = 'button';
  c.style.cssText = 'border:0;border-radius:16px;padding:4px 2px;background:transparent;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px';
  const e = document.createElement('div'); e.className = 'hc-bigrx'; e.setAttribute('data-lot', r[0]); e.setAttribute('data-sz', '60px'); e.textContent = window.RXC[r[0]]; e.style.cssText = 'font-size:40px;line-height:1.1;padding:0;animation:none';
  const t = document.createElement('div'); t.textContent = r[2]; t.style.cssText = 'font:600 11px system-ui,sans-serif;color:#51626d';
  c.appendChild(e); c.appendChild(t);
  c.onclick = function () { sendRx(r[0]); };
  rxGrid.appendChild(c);
});
rxp.appendChild(rxGrid);

const sbR = mkSeg('React');
function hlSeg(b, on) { b.style.background = on ? '#1da1e8' : '#eef3f7'; b.style.color = on ? '#fff' : '#51626d'; }
hlSeg(sbR, false);
function hcSugg() {
  const on = flag('hc-sugg') !== '0';document.getElementById('hc').classList.toggle('sg-off',!on);if(!document.getElementById('sgOffCss')){const st=document.createElement('style');st.id='sgOffCss';st.textContent='#hc.sg-off #hc-fxbar{display:none!important}';document.head.appendChild(st);}
  const inpEl = document.getElementById('hc-input');
  const sendEl = document.getElementById('hc-send');
  if (!inpEl || !sendEl) return;
  const q = inpEl.value.trim().toLowerCase();
  let box = document.getElementById('hc-sugg');
  const fire = /fire/.test(q), rib = /ribbon|gift|bow/.test(q);
  if (!on || q.length < 2 || (!fire && !rib)) { if (box) box.remove(); return; }
  if (!box) {
    box = document.createElement('div'); box.id = 'hc-sugg';
    box.style.cssText = 'display:flex;gap:10px;padding:8px 12px;overflow-x:auto;background:#fff;border-top:1px solid #e5e7eb';
    sendEl.parentElement.parentElement.insertBefore(box, sendEl.parentElement);
  }
  box.textContent = '';
  const chip = (label, mid) => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = label;
    b.style.cssText = 'flex:0 0 auto;border:0;border-radius:20px;padding:8px 14px;background:#1ca7e8;color:#fff;font-weight:600;cursor:pointer';
    b.onclick = () => { box.remove(); sendMg(mid, 'm'); };
    return b;
  };
  if (fire) box.append(chip('Fire', 'mfireworks'));
  if (rib) box.append(chip('Ribbon', 'mgift'));
}

function sendRx(id) { const keep = inp.value; inp.value = window.RXC[id]; window.__fx = id; sendText(); inp.value = keep; fire(); toastC('Reaction sent'); }
sbR.onclick = function () { [sbE, sbS, sbM].forEach(function (x) { hlSeg(x, false); }); hlSeg(sbR, true); tabs.style.display = 'none'; body.style.display = 'none'; stg.style.display = 'none'; mgp.style.display = 'none'; rxp.style.display = 'block'; };
[sbE, sbS, sbM].forEach(function (x) { x.addEventListener('click', function () { rxp.style.display = 'none'; hlSeg(sbR, false); }); });

const askMg = (id, mk) => { const o = document.createElement('div'); o.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:100060;display:flex;align-items:center;justify-content:center;padding:20px'; const c = document.createElement('div'); c.style.cssText = 'background:#fff;border-radius:16px;padding:16px;width:100%;max-width:340px;box-shadow:0 14px 40px rgba(0,0,0,.3);font-family:Poppins,system-ui,sans-serif;color:#111'; const h = document.createElement('div'); h.textContent = 'Type your message'; h.style.cssText = 'font-weight:700;font-size:16px;margin-bottom:10px'; const ta = document.createElement('textarea'); ta.rows = 4; ta.placeholder = 'Message...'; ta.style.cssText = 'width:100%;box-sizing:border-box;border:1px solid #cfd8dc;border-radius:10px;padding:10px;font:14px Poppins,system-ui,sans-serif;resize:none;outline:none'; const r = document.createElement('div'); r.style.cssText = 'display:flex;gap:10px;justify-content:flex-end;margin-top:12px'; const bt = (t, bg, col, fn) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.style.cssText = 'border:0;border-radius:18px;padding:8px 20px;font:600 14px Poppins,system-ui,sans-serif;cursor:pointer;background:' + bg + ';color:' + col; b.onclick = fn; r.appendChild(b); }; bt('Cancel', '#eceff1', '#37474f', () => o.remove()); bt('Send', '#1ca7e8', '#fff', () => { const v = ta.value.trim(); if (!v) { ta.focus(); return; } if (dtp) { if (!dtp.value) { toastC('Set  Time  First!!! '); return; } cardDt.value = dtp.value; } o.remove(); inp.value = v; sendMg(id, mk); }); const cardDt = document.querySelector('#hc-emo input[type=datetime-local]'); let dtp = null; if (id === 'mcap' && cardDt) { const l = document.createElement('div'); l.textContent = 'Opens at'; l.style.cssText = 'font-weight:600;font-size:13px;margin:10px 0 4px'; dtp = document.createElement('input'); dtp.type = 'datetime-local'; dtp.min = cardDt.min; dtp.style.cssText = 'width:100%;box-sizing:border-box;border:1px solid #cfd8dc;border-radius:10px;padding:8px;font:14px system-ui,sans-serif'; c.append(h, ta, l, dtp, r); } else c.append(h, ta, r); o.appendChild(c); o.onclick = (e) => { if (e.target === o) o.remove(); }; document.body.appendChild(o); setTimeout(() => ta.focus(), 50); };
const sendMg = (id, mk) => { let t = inp.value.trim(); if (!t) { if (['mscratch', 'mfog', 'mcap'].indexOf(id) >= 0) { askMg(id, mk); return 3; } t = '\u200B'; } const b = mk(t); if (b == null) { toastC('Pick a future time (at least 1 minute ahead)'); return 2; } inp.value = b; window.__fx = id; sendText(); toastC('Magic sent'); return 1; };
const setMode = (m) => {
  const s = m === 's';
  tabs.style.display = m === 'e' ? 'flex' : 'none'; body.style.display = m === 'e' ? '' : 'none'; stg.style.display = s ? 'flex' : 'none'; mgp.style.display = m === 'm' ? 'block' : 'none';
  [[sbE, 'e'], [sbS, 's'], [sbM, 'm']].forEach((x) => { const on = x[1] === m; x[0].style.background = on ? '#1da1e8' : '#eef3f7'; x[0].style.color = on ? '#fff' : '#51626d'; });
  if (m === 'm' && !mgBuilt) { mgBuilt = true; window.__buildMagic(mgp, sendMg); }
  if (s && !stBuilt) {
    stBuilt = true;
    (window.__stkList || []).forEach((x) => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', x[1]); b.style.cssText = 'border:0;background:transparent;padding:0;cursor:pointer;width:' + (x[0].length < 3 ? 170 : 104) + 'px'; b.innerHTML = window.fxHtml({ id: x[0], text: x[1] }, 'stk-' + x[0], null); b.onclick = () => sendStk(x[0], x[1]); stg.appendChild(b); });
  }
};
sbE.onclick = () => setMode('e'); sbS.onclick = () => setMode('s'); sbM.onclick = () => setMode('m');
  window.hcSugg = hcSugg;
  panel.insertBefore(seg, tabs); panel.appendChild(stg); panel.appendChild(mgp); panel.appendChild(rxp); setMode('e');
};
if (window.__hcPanelCtx) window.HC_MOBILE_FX(window.__hcPanelCtx);
