// Injected into the live page by scripts/render-film.mjs.
(function () {
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  const fade4 = (t, a, b, c, d) => smooth(a, b, t) * (1 - smooth(c, d, t));
  const pad2 = (n) => String(n).padStart(2, '0');
  let shots = [], els = {}, lastCaptionShot = -1, lastBadgeShot = -1;

  function init(meta) {
    shots = meta;
    const root = document.createElement('div');
    root.id = 'film-root';
    root.innerHTML = `
      <div id="film-vignette"></div>
      <div id="film-bars">
        <div class="fb-top"></div>
        <div class="fb-bottom">
          <span class="fb-left">Niagara Falls — A real-time Three.js study</span>
          <span class="fb-right" id="fb-count">01 / 07</span>
        </div>
      </div>
      <div id="film-brand">
        <div class="fbr-mark"></div>
        <div>
          <div class="fbr-name">Niagara Falls</div>
          <div class="fbr-sub">A real-time Three.js study</div>
        </div>
      </div>
      <div id="film-badge"><i></i><span id="film-badge-text">Shot 01 / 07 · Extreme Wide</span></div>
      <div id="film-caption">
        <div class="fc-kicker" id="fc-kicker"></div>
        <div class="fc-title" id="fc-title"></div>
        <div class="fc-sub" id="fc-sub"></div>
      </div>
      <div id="film-open">
        <div class="fo-eyebrow">A real-time Three.js film</div>
        <div class="fo-title">Niagara <em>Falls</em></div>
        <div class="fo-rule"></div>
        <div class="fo-sub">WATER &nbsp;·&nbsp; STONE &nbsp;·&nbsp; LIGHT</div>
      </div>
      <div id="film-black"></div>
      <div id="film-end">
        <div class="fe-eyebrow">A real-time procedural world</div>
        <div class="fe-title">Niagara <em>Falls</em></div>
        <div class="fe-rule"></div>
        <div class="fe-sub">HORSESHOE FALLS &nbsp;·&nbsp; AMERICAN FALLS &nbsp;·&nbsp; BRIDAL VEIL FALLS</div>
        <div class="fe-meta">BUILT WITH THREE.JS &nbsp;·&nbsp; 1920 × 1080 &nbsp;·&nbsp; 43.0799° N, 79.0747° W</div>
      </div>
    `;
    document.body.appendChild(root);
    els = {
      root, black: root.querySelector('#film-black'), brand: root.querySelector('#film-brand'),
      badge: root.querySelector('#film-badge'), badgeText: root.querySelector('#film-badge-text'),
      caption: root.querySelector('#film-caption'), kicker: root.querySelector('#fc-kicker'),
      title: root.querySelector('#fc-title'), sub: root.querySelector('#fc-sub'),
      open: root.querySelector('#film-open'), end: root.querySelector('#film-end'),
      count: root.querySelector('#fb-count'),
    };
  }

  function apply(t, black) {
    if (!els.root) return;
    els.black.style.opacity = String(clamp(black));

    let cur = shots[0], curIdx = 0;
    for (let i = 0; i < shots.length; i++) {
      if (t >= shots[i].start) { cur = shots[i]; curIdx = i; }
    }

    // opening title
    const oIn = smooth(0.55, 1.32, t), oOut = 1 - smooth(2.86, 3.5, t);
    const openOp = oIn * oOut;
    els.open.style.opacity = String(openOp);
    els.open.style.transform = 'translateY(' + ((1 - oIn) * 16 - (1 - oOut) * -10).toFixed(2) + 'px)';

    // top-left brand
    const brandOp = smooth(0.9, 1.6, t) * (1 - smooth(24.95, 25.35, t));
    els.brand.style.opacity = String(brandOp);

    // top-right shot badge
    if (lastBadgeShot !== cur.id) {
      lastBadgeShot = cur.id;
      els.badgeText.textContent = 'Shot ' + pad2(cur.id) + ' / ' + pad2(shots.length) + ' · ' + cur.badge;
      els.count.textContent = pad2(cur.id) + ' / ' + pad2(shots.length);
    }
    let bIn, bOut;
    if (cur.id === 1) { bIn = [1.05, 1.65]; bOut = [3.52, 3.9]; }
    else if (cur.id === 7) { bIn = [cur.start + 0.4, cur.start + 0.9]; bOut = [24.95, 25.35]; }
    else { bIn = [cur.start + 0.34, cur.start + 0.86]; bOut = [cur.end - 0.62, cur.end - 0.2]; }
    const bA = smooth(bIn[0], bIn[1], t) * (1 - smooth(bOut[0], bOut[1], t));
    els.badge.style.opacity = String(bA);
    els.badge.style.transform = 'translateY(' + ((1 - smooth(bIn[0], bIn[1], t)) * -8).toFixed(2) + 'px)';

    // lower-third caption
    const capShot = shots.find(s => s.title && t >= s.start && t < s.end + 0.01);
    if (capShot) {
      if (lastCaptionShot !== capShot.id) {
        lastCaptionShot = capShot.id;
        els.kicker.textContent = capShot.kicker;
        els.title.textContent = capShot.title;
        els.sub.textContent = capShot.sub;
      }
      const inA = capShot.capIn ?? (capShot.start + 0.34), inB = inA + 0.62;
      const outA = capShot.capOut ?? (capShot.end - 0.8), outB = outA + 0.5;
      const cIn = smooth(inA, inB, t), cOut = 1 - smooth(outA, outB, t);
      els.caption.style.opacity = String(cIn * cOut);
      els.caption.style.transform = 'translateY(' + ((1 - cIn) * 20).toFixed(2) + 'px)';
      els.caption.style.visibility = 'visible';
    } else {
      els.caption.style.opacity = '0';
    }

    // end card
    const eIn = smooth(26.0, 26.55, t), eOut = 1 - smooth(27.58, 27.96, t);
    els.end.style.opacity = String(eIn * eOut);
    els.end.style.transform = 'scale(' + (1.015 - 0.015 * eIn).toFixed(4) + ')';
  }

  window.__film = { init, apply };
})();
