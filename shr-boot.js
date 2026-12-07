/* Shadowhunters Rebirth - avvio (shrgdr.forumfree.it). Codice di Skylark. Tutti i diritti riservati.
   Si carica per primo dal riquadro "in cima": prepara i dati salvati, il tema e l'ingresso riservato
   (per i Mondani una chiesa sbarrata; con la Vista, il portone dell'Istituto di New York). */
(function () {
  /* I dati salvati nel browser prendono il prefisso "shr:", cosi' non si mescolano con quelli
     di altri forum sulle pagine condivise di msg.forumfree.it */
  try {
    var P = /^(wg|al|olf)[-_]/, S = Storage.prototype;
    ['getItem', 'setItem', 'removeItem'].forEach(function (m) {
      var o = S[m];
      S[m] = function (k) {
        var a = [].slice.call(arguments);
        if (typeof k === 'string' && P.test(k)) a[0] = 'shr:' + k;
        return o.apply(this, a);
      };
    });
  } catch (e) {}
  var H = document.documentElement;
  /* segnale per la base di emergenza in "Colori e stili": la grafica completa e' arrivata */
  H.classList.add('olf-skin', 'shr-skin');
  /* tema: Ombra (predefinito, scuro) o Adamas (chiaro) */
  try { if (localStorage.getItem('wg-theme') === 'light') H.classList.add('wg-light'); } catch (e) {}
  /* ingresso riservato: chi non ha un account vede solo la chiesa sbarrata */
  var b = document.body;
  if (!b || !/(^|\s)guest(\s|$)/.test(b.className)) return;
  if (/[?&]act=(Login|Reg|Lost_?Pass|Activate|Privacy)/i.test(location.search)) return;
  H.classList.add('al-locked');
  var RM = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var css = document.createElement('style');
  css.textContent =
    '#al-gate{display:none}' +
    'html.al-locked body>*:not(#al-gate){display:none!important}' +
    'html.al-locked body{overflow:hidden!important;padding:0!important;background:#060405!important}' +
    'html.al-locked body::before,html.al-locked body::after{content:none!important}' +
    'html.al-locked #al-gate{display:block;position:fixed;inset:0;z-index:9;overflow:hidden;background:#060405;font-family:Spectral,Georgia,serif;color:#f6eee4}' +
    /* la navata buia dietro il portone */
    '#al-gate .sg-nave{position:absolute;inset:-20px;background:url("https://images.unsplash.com/photo-1578171267709-7205168ffcc6?w=1800&q=60&auto=format&fit=crop") center/cover no-repeat;filter:grayscale(1) blur(3px) brightness(.24) contrast(1.2)}' +
    '#al-gate .sg-nave::after{content:"";position:absolute;inset:0;background:radial-gradient(ellipse 45% 60% at 50% 52%,rgba(200,30,58,.22),transparent 70%),radial-gradient(ellipse 120% 90% at 50% 50%,transparent 40%,rgba(0,0,0,.85))}' +
    '#al-gate canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}' +
    /* il portone: un arco gotico */
    '#al-gate .sg-door{position:absolute;left:50%;top:51%;width:min(470px,90vw);height:min(660px,86vh);transform:translate(-50%,-50%);border-radius:999px 999px 4px 4px;overflow:hidden;background:radial-gradient(ellipse 80% 50% at 50% 20%,rgba(227,56,79,.22),transparent 70%),linear-gradient(180deg,#1a1114,#0a0708);box-shadow:0 0 0 1px #000,0 0 0 8px #120c0e,0 0 0 9px rgba(217,192,142,.25),0 40px 90px rgba(0,0,0,.9),0 0 120px rgba(200,30,58,.18)}' +
    '#al-gate .sg-arch{position:absolute;left:50%;top:51%;z-index:3;width:min(470px,90vw);height:min(660px,86vh);transform:translate(-50%,-50%);pointer-events:none;overflow:visible}' +
    '#al-gate .sg-arch path{fill:none;stroke:#e3384f;stroke-width:1.5;stroke-dasharray:1;stroke-dashoffset:1;filter:drop-shadow(0 0 6px #e3384f);transition:stroke-dashoffset 2.2s cubic-bezier(.6,.05,.3,1) .4s}' +
    '#al-gate.is-open .sg-arch path{stroke-dashoffset:0}' +
    '#al-gate .sg-arch .r{stroke:#ffd7a0;stroke-width:2;opacity:0;transition:opacity .8s 1.4s}' +
    '#al-gate.is-open .sg-arch .r{opacity:.9}' +
    /* il glamour: assi inchiodate e un cartello di pericolo */
    '#al-gate .sg-plank{position:absolute;left:-8%;right:-8%;height:13%;z-index:4;background:repeating-linear-gradient(90deg,rgba(0,0,0,.18) 0 2px,transparent 2px 23px),linear-gradient(180deg,#5b4535,#3f2f25 55%,#2b2019);box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 6px 12px rgba(0,0,0,.6);transition:opacity 1s,transform 1.2s cubic-bezier(.6,.05,.3,1),filter 1s}' +
    '#al-gate .sg-plank::before,#al-gate .sg-plank::after{content:"";position:absolute;top:50%;width:7px;height:7px;margin-top:-3.5px;border-radius:50%;background:#8a8a8a;box-shadow:0 0 0 1px #222}' +
    '#al-gate .sg-plank::before{left:16%}#al-gate .sg-plank::after{right:16%}' +
    '#al-gate .sg-sign{position:absolute;left:50%;top:44%;z-index:5;width:72%;transform:translate(-50%,-50%) rotate(-3deg);padding:14px 12px 12px;border:3px solid #111;background:#d8b336;text-align:center;font:700 15px/1.2 "Jost",Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#111;box-shadow:0 8px 18px rgba(0,0,0,.6);transition:opacity .9s,transform 1.2s cubic-bezier(.6,.05,.3,1),filter .9s}' +
    '#al-gate .sg-sign small{display:block;margin-top:6px;font:600 10px/1.3 "Jost",Arial,sans-serif;letter-spacing:.1em}' +
    '#al-gate.is-open .sg-plank{opacity:0;filter:blur(6px) brightness(2) sepia(1) hue-rotate(-30deg);transform:translateY(-12px) scaleX(1.06)}' +
    '#al-gate.is-open .sg-sign{opacity:0;filter:blur(8px) brightness(2);transform:translate(-50%,-60%) rotate(-3deg) scale(1.08)}' +
    /* dietro il glamour: l'Istituto */
    '#al-gate .sg-in{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:70px 34px 38px;text-align:center;opacity:.12;filter:blur(2px);transition:opacity 1.2s .5s,filter 1.2s .5s}' +
    '#al-gate.is-open .sg-in{opacity:1;filter:none}' +
    '#al-gate .sg-k{margin:0 0 16px;font:500 10px/1.4 "Jost",Arial,sans-serif;letter-spacing:.36em;text-transform:uppercase;color:#ee5d71}' +
    '#al-gate .sg-rune{width:78px;height:78px;margin:0 auto 14px;fill:none;stroke:#ffd7a0;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 0 10px #e3384f)}' +
    '#al-gate h1{margin:0;font:600 clamp(32px,7vw,46px)/1 Cinzel,"Trajan Pro",Georgia,serif;letter-spacing:.12em;text-transform:uppercase;background:linear-gradient(180deg,#fffaf1,#f2e3cc 45%,#b9a283 62%,#f6eee4);-webkit-background-clip:text;background-clip:text;color:transparent}' +
    '#al-gate h1 em{display:block;margin-top:8px;font:italic 600 .62em/1 "Cormorant Garamond",Georgia,serif;letter-spacing:.42em;color:#ee5d71;-webkit-text-fill-color:#ee5d71;text-shadow:0 0 18px rgba(227,56,79,.7)}' +
    '#al-gate p.sg-t{margin:20px auto 26px;max-width:340px;font:400 15px/1.65 Spectral,Georgia,serif;color:rgba(246,238,228,.84)}' +
    '#al-gate .sg-act{display:flex;gap:10px;justify-content:center;width:100%}' +
    '#al-gate a.sg-btn{flex:1;max-width:170px;display:inline-block;padding:15px 14px 14px;font:500 11px/1 "Jost",Arial,sans-serif;letter-spacing:.26em;text-transform:uppercase;text-decoration:none;border:1px solid rgba(217,192,142,.5);border-radius:2px;color:#f3e3c8;background:rgba(10,7,9,.5);transition:box-shadow .25s,border-color .25s}' +
    '#al-gate a.sg-btn.is-main{background:linear-gradient(180deg,#f06a7c 0%,#cf2440 42%,#8c0d22 58%,#c81e3a 80%,#e9536a 100%);border-color:#8c0d22;color:#fff3ef;box-shadow:0 10px 24px -10px rgba(227,56,79,.8)}' +
    '#al-gate a.sg-btn:hover{border-color:#f4e2b6;box-shadow:0 0 0 3px rgba(227,56,79,.2),0 0 26px rgba(227,56,79,.5)}' +
    '#al-gate small.sg-f{display:block;margin-top:26px;font:500 9.5px/1.6 "Jost",Arial,sans-serif;letter-spacing:.24em;text-transform:uppercase;color:rgba(246,238,228,.45)}' +
    '#al-gate .sg-tap{position:absolute;z-index:6;left:50%;bottom:3vh;transform:translateX(-50%);font:italic 500 17px/1 "Cormorant Garamond",Georgia,serif;color:rgba(255,215,160,.75);white-space:nowrap;transition:opacity .6s}' +
    '#al-gate.is-open .sg-tap{opacity:0}' +
    '@media (max-width:560px){#al-gate .sg-in{padding:60px 20px 30px}#al-gate .sg-act{flex-direction:column;align-items:center}#al-gate a.sg-btn{width:100%;max-width:240px}#al-gate .sg-tap{white-space:normal;width:90%;text-align:center}}' +
    '@media (prefers-reduced-motion:reduce){#al-gate .sg-plank,#al-gate .sg-sign,#al-gate .sg-in,#al-gate .sg-arch path{transition:none}}';
  document.head.appendChild(css);
  var RUNA = 'M20 35V14M20 14c-6-4-12-2-14 4M20 14c6-4 12-2 14 4M12 26c4-2 12-2 16 0M16 8c2-3 6-3 8 0';
  var small = ['M8 12h24M12 12c0 8 4 12 8 12s8-4 8-12M20 24v10', 'M20 4v32M9 12c7 3 15 3 22 0M9 28c7-3 15-3 22 0', 'M6 14c6-6 22-6 28 0M6 26c6 6 22 6 28 0M20 5v30', 'M10 33 20 6l10 27M13 22c4-2 10-2 14 0', 'M5 19c4-8 10-8 15 0s11 8 15 0M5 28c4-8 10-8 15 0s11 8 15 0', 'M12 5c11 2 15 9 8 15s-2 12 9 15'];
  /* le rune lungo l'arco */
  var marks = '';
  [[8, 62], [12, 34], [26, 12], [50, 4], [74, 12], [88, 34], [92, 62], [8, 86], [92, 86]].forEach(function (p, i) {
    marks += '<g transform="translate(' + (p[0] * 4.7 - 11) + ' ' + (p[1] * 6.6 - 11) + ') scale(.55)"><path class="r" d="' + small[i % small.length] + '"/></g>';
  });
  var g = document.createElement('div');
  g.id = 'al-gate';
  var planks = '';
  [14, 30, 58, 74, 88].forEach(function (t, i) {
    planks += '<span class="sg-plank" style="top:' + t + '%;transform:rotate(' + (i % 2 ? 2.4 : -1.8) + 'deg);transition-delay:' + (i * 0.09) + 's"></span>';
  });
  g.innerHTML = '<div class="sg-nave"></div><canvas></canvas>' +
    '<div class="sg-door">' +
    '<div class="sg-in"><p class="sg-k">Istituto di New York &middot; Santuario</p>' +
    '<svg class="sg-rune" viewBox="0 0 40 40" aria-hidden="true"><path d="' + RUNA + '"/></svg>' +
    '<h1>Shadowhunters<em>Rebirth</em></h1>' +
    '<p class="sg-t">Un anno fa le rune si sono spente per un&rsquo;ora, e New York ha visto tutto. Oltre questa porta il Mondo delle Ombre ricostruisce. Per entrare basta un account ForumFree: accedi, oppure registrati.</p>' +
    '<div class="sg-act"><a class="sg-btn is-main" href="/?act=Login">Accedi</a>' +
    '<a class="sg-btn" href="https://accounts.forumfree.it/?act=Reg&amp;cid=1090160">Registrati</a></div>' +
    '<small class="sg-f">gdr play by forum &middot; Mondo delle Ombre &middot; New York 2027</small></div>' +
    planks +
    '<span class="sg-sign">Pericolo di crollo<small>Edificio inagibile &middot; vietato l&rsquo;accesso</small></span>' +
    '</div>' +
    '<svg class="sg-arch" viewBox="0 0 470 660" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M3 657V235C3 105 107 3 235 3s232 102 232 232v422"/>' + marks + '</svg>' +
    '<p class="sg-tap">se riesci a leggere questa riga, hai la Vista&hellip;</p>';
  b.appendChild(g);
  /* cenere che cade nella navata */
  var cv = g.querySelector('canvas'), ctx = cv.getContext('2d'), W = 0, Hh = 0, A = [];
  function size() { W = cv.width = innerWidth; Hh = cv.height = innerHeight; }
  size();
  addEventListener('resize', size);
  for (var i = 0; i < 60; i++) A.push({ x: Math.random(), y: Math.random(), v: .0004 + Math.random() * .001, s: .5 + Math.random() * 1.6, e: Math.random() < .3 });
  function loop() {
    ctx.clearRect(0, 0, W, Hh);
    A.forEach(function (p) {
      p.y += p.e ? -p.v : p.v;
      if (p.y > 1.05) p.y = -.05;
      if (p.y < -.05) p.y = 1.05;
      ctx.beginPath();
      ctx.fillStyle = p.e ? 'rgba(236,90,80,.55)' : 'rgba(170,160,160,.22)';
      ctx.arc(p.x * W, p.y * Hh, p.s, 0, 6.283);
      ctx.fill();
    });
    if (!RM) requestAnimationFrame(loop);
  }
  loop();
  function open() { g.classList.add('is-open'); }
  if (RM) open(); else setTimeout(open, 1100);
  g.addEventListener('click', open);
})();
