"use strict";
(() => {
    'use strict';
    const $ = id => document.getElementById(id);
    const STRIPS = 'tour/strips/', SCREENS = 'tour/screens/', UI = 'tour/ui/', REC = 'tour/rec/';
    const S = [['Meet Next Up', 9 * 60 + 41], ['Search', 11 * 60 + 20], ['Your shows', 14 * 60 + 30], ['Now Playing', 19 * 60 + 40], ['Set the alarm', 21 * 60 + 30],
        ['Sleep', 22 * 60 + 30], ['Look Around', 1440 + 75], ['Wake up', 1440 + 7 * 60 + 15], ['Free', 1440 + 7 * 60 + 40], ['Download', 1440 + 18 * 60 + 45]], N = S.length;
    const CHS = [['Next Up', [0], '#BED2AA'], ['Podcasts', [1, 2, 3], '#F9A99B'], ['Alarms', [4], '#C9D4F2'], ['Sleep', [5], '#C9B5F4'],
        ['Look Around', [6], '#BED2AA'], ['Wake Up', [7], '#FFD5A9'], ['Download', [8, 9], '#F9A99B']];
    const chOf = i => CHS.findIndex(c => c[1].includes(i));
    const SW = 8442, SH = 2622;
    const R3N = ["l0115", "tue-0941", "tue-1030", "tue-1120", "tue-1230", "tue-1430", "tue-1530", "tue-1630", "tue-1730", "tue-1830", "tue-1905", "tue-1920", "tue-1940", "tue-1955", "tue-2015", "tue-2045", "tue-2130", "tue-2200", "tue-2230", "tue-2250", "wed-0015", "wed-0215", "wed-0315", "wed-0415", "wed-0515", "wed-0600", "wed-0620", "wed-0640", "wed-0650", "wed-0700", "wed-0715", "wed-0740", "wed-0745", "wed-0830", "wed-0930", "wed-1030", "wed-1130", "wed-1230", "wed-1330", "wed-1630", "wed-1730", "wed-1815", "wed-1845"];
    const tmin = n => (n.startsWith('wed') ? 1440 : 0) + (+n.slice(4, 6)) * 60 + (+n.slice(6, 8));
    const SKY7 = 'l0115';
    const STRIP = ['tue-0941', 'tue-1120', 'tue-1430', 'tue-1940', 'tue-2130', 'tue-2230', SKY7, 'wed-0715', 'wed-0740', 'wed-1845'];
    const R3L = R3N.includes(SKY7) ? R3N : R3N.concat([SKY7]), r3url = n => `${STRIPS}${n}.webp`;
    const R3SKIP = new Set(['tue-1330', 'wed-1430', 'wed-1530']);
    const SUNRISE = ['wed-0640', 'wed-0650', 'wed-0700', 'wed-0715'];
    function r3keys(a7) {
        const ks = [], T = S.map(x => x[1]), lo = a7 ? 0 : 7, hi = a7 ? 7 : N - 1;
        for (let i = lo; i <= hi; i++) {
            ks.push([i, a7 && i === 7 ? 'wed-0640' : STRIP[i], 1]);
            if (i === hi)
                break;
            const a = T[i], b = a7 && i + 1 === 7 ? 1440 + 400 : T[i + 1];
            R3N.filter(n => { const t = tmin(n); return t > a && t < b && n !== 'tue-2315' && !R3SKIP.has(n); }).sort((x, y) => tmin(x) - tmin(y)).forEach(n => ks.push([i + (tmin(n) - a) / (b - a), n, 0]));
        }
        return ks;
    }
    const R3A = r3keys(true), R3B = r3keys(false), r3ready = new Set();
    const gentle = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let still = false;
    try {
        still = localStorage.getItem('swipe.still') === '1';
    }
    catch { }
    let parked = false;
    const quiet = () => still || parked;
    const q = new URLSearchParams(location.search);
    let cur = Math.max(0, Math.min(N - 1, (+q.get('stop') || 1) - 1)), G = null;
    const clock = (m, long) => { const d = m >= 1440 ? (long ? 'Wednesday' : 'Wed') : (long ? 'Tuesday' : 'Tue'); let h = Math.floor(m % 1440 / 60), mi = m % 60, ap = h < 12 ? 'AM' : 'PM'; h = h % 12 || 12; const t = `${h}:${String(mi).padStart(2, '0')} ${ap}`; return long ? [t, d] : `${d} ${t}`; };
    const PR = [0, 0, 260, 544.13], SR = [9, 9, 242, 526.13], PIC = 603;
    $('band').innerHTML = '<svg class="wsc" id="wsH" aria-hidden="true"><defs><linearGradient id="fT" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#0d0f12"/><stop offset="1" stop-color="#0d0f12" stop-opacity="0"/></linearGradient><linearGradient id="fB" x1="0" x2="0" y1="1" y2="0"><stop offset="0" stop-color="#0d0f12"/><stop offset="1" stop-color="#0d0f12" stop-opacity="0"/></linearGradient></defs><path class="w" fill="rgba(8,11,18,.25)" fill-rule="evenodd"/><path class="t" fill="url(#fT)" fill-rule="evenodd"/><path class="b" fill="url(#fB)" fill-rule="evenodd"/></svg><b class="wsc" id="wsL"></b><b class="wsc" id="wsR"></b><b id="star"></b><div id="still">' + R3L.map(t => `<i data-t="${t}"></i>`).join('') + '</div>';
    function needR3(i) {
        const want = new Set();
        for (let j = Math.max(0, i - 2); j <= Math.min(N - 1, i + 2); j++)
            want.add(STRIP[j]);
        if (Math.abs(i - 7) <= 2)
            SUNRISE.forEach(n => want.add(n));
        R3A.concat(R3B).forEach(k => { if (Math.abs(k[0] - i) <= 1.05)
            want.add(k[1]); });
        want.forEach(n => {
            const el = $('still').querySelector(`[data-t="${n}"]`);
            if (!el || el._ld)
                return;
            el._ld = 1;
            const im = new Image();
            im.onload = () => { if (!el._ld)
                return; el.style.backgroundImage = `url(${r3url(n)})`; r3ready.add(n); mixK = ''; slideTo(); };
            im.src = r3url(n);
        });
        const keep = new Set();
        for (let j = Math.max(0, i - 3); j <= Math.min(N - 1, i + 3); j++)
            keep.add(STRIP[j]);
        if (Math.abs(i - 7) <= 3)
            SUNRISE.forEach(n => keep.add(n));
        R3A.concat(R3B).forEach(k => { if (Math.abs(k[0] - i) <= 2.05)
            keep.add(k[1]); });
        $('still').querySelectorAll('i').forEach(el => {
            const n = el.dataset.t;
            if (!el._ld || keep.has(n) || el.style.visibility === 'visible')
                return;
            el._ld = 0;
            el.style.backgroundImage = '';
            r3ready.delete(n);
        });
        if (Math.abs(i - 6) <= 2) {
            const im = document.querySelector('#turn img');
            if (im && im.dataset.src && !im.getAttribute('src'))
                im.src = im.dataset.src;
        }
    }
    let mixK = '', s8m = null;
    const S8SEG = [[0, 1000, 'wed-0640', 'wed-0650'], [1000, 2000, 'wed-0650', 'wed-0700'], [2000, 5000, 'wed-0700', 'wed-0715']];
    function s8go() {
        const my = seq, t0 = performance.now() + 80;
        s8m = ['wed-0640', '', 0];
        if (quiet()) {
            s8m = ['wed-0715', '', 0];
            slideTo();
            return;
        }
        const step = () => {
            if (my !== seq || arrivedAt !== 7)
                return;
            const e = performance.now() - t0;
            if (e >= 5000 || quiet()) {
                s8m = ['wed-0715', '', 0];
                slideTo();
                return;
            }
            const g = S8SEG.find(x => e < x[1]) || S8SEG[0];
            s8m = [g[2], g[3], Math.max(0, (e - g[0]) / (g[1] - g[0]))];
            slideTo();
            requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    }
    const MID = 6, Xof = p => -G.rt + 2 * G.rt * p / (N - 1), pOfX = x => (x + G.rt) * (N - 1) / (2 * G.rt);
    function bmix(a, b, f, ease) {
        const key = a + '|' + b + '|' + f.toFixed(3) + '|' + ease;
        if (key === mixK)
            return;
        mixK = key;
        $('still').querySelectorAll('i').forEach(el => {
            const t = el.dataset.t, s = el.style, on = t === a || (t === b && f > 0);
            s.transition = ease ? (on ? 'opacity .9s ease' : 'opacity 0s linear .9s,visibility 0s linear .9s') : 'none';
            s.visibility = on ? 'visible' : 'hidden';
            if (t === b && f > 0) {
                s.zIndex = 2;
                s.opacity = f;
            }
            else if (t === a) {
                s.zIndex = 1;
                s.opacity = 1;
            }
            else {
                s.zIndex = 0;
                s.opacity = 0;
            }
        });
    }
    function slideTo() {
        if (!G || G.rt == null)
            return;
        const X = Xof(pos), xp = G.rt ? X * Math.min(1, G.rp / G.rt) : 0, xc = X - xp, lim = Math.max(0, (G.W - G.tw) / 2 - 16);
        G.dxp = xp;
        const tx = `translateX(${xp.toFixed(2)}px)`;
        $('ph').style.transform = tx;
        $('dl').style.transform = tx;
        $('still').style.transform = `translateX(${(-xc).toFixed(2)}px)`;
        washAt();
        $('words').style.transform = G.lm === 'stack' ? `translateX(${Math.max(-lim, Math.min(lim, xp)).toFixed(2)}px)` : 'none';
        {
            const mv = $('wmv').style;
            if (G.lm === 'track') {
                const wi = shownI != null ? shownI : cur, d = Math.abs(pos - wi);
                G.wdx = xp - (pxAt(wi) - G.W / 2);
                mv.transform = `translateX(${G.wdx.toFixed(2)}px)`;
                mv.opacity = Math.max(0, 1 - Math.pow(d / .42, 2)).toFixed(3);
            }
            else {
                G.wdx = 0;
                mv.transform = '';
                mv.opacity = '';
            }
        }
        if (arrivedAt === 7 && s8m) {
            bmix(s8m[0], s8m[1], s8m[2], false);
            return;
        }
        const K = (pos <= 7 ? R3A : R3B).filter(k => k[2] || r3ready.has(k[1]));
        let k = 0;
        while (k < K.length - 2 && pos > K[k + 1][0])
            k++;
        const f = Math.max(0, Math.min(1, (pos - K[k][0]) / (K[k + 1][0] - K[k][0])));
        bmix(K[k][1], K[k + 1][1], f, false);
    }
    let Fl = null, held = false;
    const segBounds = () => CHS.map((c, k) => { const f = j => j / (N - 1), a = k ? (f(CHS[k - 1][1].slice(-1)[0]) + f(c[1][0])) / 2 : 0, b = k < CHS.length - 1 ? (f(c[1].slice(-1)[0]) + f(CHS[k + 1][1][0])) / 2 : 1; return [a, b, c[2]]; });
    function drawBar() {
        const box = $('barbox');
        box.innerHTML = `<div id="flat" role="slider" tabindex="0" aria-label="Through the day" aria-valuemin="1" aria-valuemax="${N}">${segBounds().map(([a, b, c]) => `<i class="cseg" data-a="${a}" data-b="${b}" style="left:calc(${(a * 100).toFixed(3)}% + ${a ? 3 : 0}px);width:calc(${((b - a) * 100).toFixed(3)}% - ${(a ? 3 : 0) + (b < 1 ? 3 : 0)}px);--c:${c}"><i></i></i>`).join('')}${S.map((s, i) => `<b class="tick" aria-hidden="true" style="left:${(i / (N - 1) * 100).toFixed(3)}%;--c:${CHS[chOf(i)][2]}"><svg viewBox="-7 -7 14 14"><circle class="cd" r="4.4"/></svg></b>`).join('')}<span id="fknob"><svg viewBox="-18 -18 36 36" aria-hidden="true"><circle class="fr" r="14.5"/><circle class="halo" r="10.5"/><circle id="fdot" r="6.2"/></svg><em id="ftag" aria-hidden="true"></em></span></div>`;
        Fl = $('flat');
        flatAt(pos);
        markBar();
        const pOf = e => { const r = Fl.getBoundingClientRect(); return Math.max(0, Math.min(N - 1, (e.clientX - r.left) / r.width * (N - 1))); };
        Fl.addEventListener('pointerdown', e => { held = true; Fl.classList.add('held'); Fl.setPointerCapture(e.pointerId); halt(); setPos(pOf(e)); e.preventDefault(); });
        Fl.addEventListener('pointermove', e => { if (held)
            setPos(pOf(e)); });
        const up = () => { if (!held)
            return; held = false; Fl.classList.remove('held'); go(Math.round(pos)); };
        Fl.addEventListener('pointerup', up);
        Fl.addEventListener('pointercancel', up);
        Fl.addEventListener('keydown', e => { const k = { ArrowRight: cur + 1, ArrowUp: cur + 1, ArrowLeft: cur - 1, ArrowDown: cur - 1, Home: 0, End: N - 1, PageUp: cur + 1, PageDown: cur - 1 }[e.key]; if (k == null)
            return; e.preventDefault(); e.stopPropagation(); go(k); });
    }
    function flatAt(p) {
        if (!Fl)
            return;
        const pf = p / (N - 1);
        $('fknob').style.left = (pf * 100).toFixed(3) + '%';
        Fl.querySelectorAll('.cseg').forEach(e => { const a = +e.dataset.a, b = +e.dataset.b; e.firstChild.style.width = (Math.max(0, Math.min(1, (pf - a) / (b - a))) * 100) + '%'; });
        Fl.querySelectorAll('.tick').forEach((t, i) => t.classList.toggle('past', i <= p + .02));
        $('fdot').style.fill = CHS[chOf(Math.max(0, Math.min(N - 1, Math.round(p))))][2];
        $('ftag').textContent = clock(Math.round(tOf(Math.max(0, Math.min(N - 1, p)))), true)[0];
    }
    function drawChaps() {
        const c = $('chaps'), sb = segBounds();
        c.innerHTML = CHS.map((h, j) => `<button type="button" data-i="${h[1][0]}" style="left:${(sb[j][0] * 100).toFixed(3)}%;width:${((sb[j][1] - sb[j][0]) * 100).toFixed(3)}%"><span class="lg">${h[0]}</span></button>`).join('');
        c.addEventListener('click', e => { const b = e.target.closest('button[data-i]'); if (b)
            go(+b.dataset.i); });
    }
    function markChaps() { const k = chOf(cur); $('chaps').querySelectorAll('button').forEach((b, j) => { b.classList.toggle('on', j === k); j === k ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); }); }
    function markBar() { markChaps(); if (Fl) {
        Fl.setAttribute('aria-valuenow', cur + 1);
        Fl.setAttribute('aria-valuetext', `Stop ${cur + 1}: ${S[cur][0]}, ${clock(S[cur][1])}`);
    } }
    const HEAD = [[400, 24], [820, 26], [1e9, 34]];
    const layoutMode = () => innerWidth >= 1000 && innerHeight >= 560 ? 'track' : 'stack';
    function geom() {
        const W = innerWidth, H = $('stage').clientHeight || innerHeight, narrow = W <= 820, lm = layoutMode();
        const tp = $('top').style, ns = narrow ? (H < 700 ? 19 : W < 400 ? 21 : 23) : Math.round(Math.max(28, Math.min(38, W / 45)));
        tp.setProperty('--ns', ns + 'px');
        tp.setProperty('--ic', Math.round(ns * (narrow && H < 700 ? 1.3 : 1.42)) + 'px');
        const HB = $('top').getBoundingClientRect().bottom - $('stage').getBoundingClientRect().top;
        const barH = $('barbox').offsetHeight + 18 + 20, avail = H - barH, CHH = HB + (narrow ? 20 : 16);
        $('top').classList.toggle('rule', narrow);
        const hs = lm === 'stack' ? HEAD.find(r => W < r[0])[1] : Math.round(Math.max(34, Math.min(44, W / 30.5))), ls = lm === 'stack' ? (W < 400 ? 15 : W < 820 ? 15.5 : 17) : Math.round(Math.max(19, Math.min(25, W / 58)));
        const wh = $('wh').style, wl = $('wl').style;
        wh.fontSize = hs + 'px';
        wl.fontSize = ls + 'px';
        $('wh').dataset.fs = hs;
        let ph, top, tw0 = 0;
        const cx = W / 2;
        if (lm === 'stack') {
            const tw = narrow ? W - 32 : Math.min(W - 32, 600);
            tw0 = tw;
            const R = measure(tw, hs, ls), headR = R[0] + Math.round(hs * .36) + 12, lineR = R[1] + 10;
            ph = Math.max(200, Math.min(avail - CHH - headR - lineR - 12, narrow ? 660 : 680));
            top = CHH + Math.max(headR + 8, (avail - CHH - ph - headR - lineR) / 2 + headR);
            wh.left = wl.left = (cx - tw / 2) + 'px';
            wh.width = wl.width = tw + 'px';
            wh.textAlign = wl.textAlign = 'center';
            wh.top = 'auto';
            wh.bottom = (H - top + 14) + 'px';
            wl.top = (top + ph + 12) + 'px';
            wl.bottom = 'auto';
        }
        else {
            ph = Math.min(avail - CHH - 20, 760);
            top = CHH + Math.max(6, (avail - CHH - ph) / 2);
        }
        const k = ph / PR[3];
        G = { W, H, k, ph, top, cx, lm, tw: tw0, pw: PR[2] * k, sx: cx - PR[2] * k / 2 + (SR[0] - PR[0]) * k, sy: top + (SR[1] - PR[1]) * k, sw: SR[2] * k, sh: SR[3] * k, narrow };
        const b = $('band').style;
        b.top = G.sy + 'px';
        b.height = G.sh + 'px';
        {
            const sc = G.sh / SH, bw = SW * sc;
            G.sc = sc;
            const inset = lm === 'track' ? Math.max(28, W * .025) : 0;
            G.bl = inset;
            G.br = W - inset;
            $('band').classList.toggle('shaded', lm === 'track');
            $('band').classList.toggle('edged', lm === 'track');
            b.left = inset + 'px';
            b.right = inset + 'px';
            G.rp = Math.max(0, lm === 'track' ? (W - 2 * inset) * .38 - G.sw / 2 - 6 : W / 2 - G.pw / 2 - 70);
            G.rt = 402 * (N - 1) / 2 * sc;
            G.off = Xof(MID);
            $('still').querySelectorAll('i').forEach(el => { const s = el.style; s.left = (W / 2 - bw / 2 - inset + G.off) + 'px'; s.width = bw + 'px'; s.top = '0'; s.height = SH * sc + 'px'; });
            G.seg = G.rt > 0 ? 2 * G.rt / (N - 1) : W * .5;
            G.sgn = G.rp >= G.rt * .5 ? 1 : -1;
        }
        const u = G.sw / PIC, rad = (36 * k) + 'px';
        ['turn', 'glimpse', 'tbar', 'scr'].forEach(id => { const g = $(id).style; g.left = G.sx + 'px'; g.top = G.sy + 'px'; g.width = G.sw + 'px'; g.height = G.sh + 'px'; g.borderRadius = rad; });
        $('scr').style.setProperty('--u', u + 'px');
        {
            const d = $('dl').style;
            d.setProperty('--u', u + 'px');
            d.left = G.sx + 'px';
            d.width = G.sw + 'px';
            d.top = (G.sy + 160 * u) + 'px';
        }
        tbar();
        ['prev', 'next'].forEach(id => $(id).style.top = (G.sy + G.sh / 2 - 48) + 'px');
        const bo = $('body').style;
        bo.left = (cx - PR[2] * k / 2) + 'px';
        bo.top = top + 'px';
        bo.width = PR[2] * k + 'px';
        bo.height = ph + 'px';
        bo.borderRadius = (44 * k) + 'px';
        bo.borderWidth = ((SR[0] - PR[0]) * k + 1) + 'px';
        G.sr = Math.max(0, 44 * k - (SR[0] - PR[0]) * k);
        {
            const is = $('isl').style, v = G.sw / 402;
            is.width = 126 * v + 'px';
            is.height = 37.33 * v + 'px';
            is.left = (G.sx + G.sw / 2 - 63 * v) + 'px';
            is.top = (G.sy + 11 * v) + 'px';
        }
        flow();
        shades();
        slideTo();
        markChaps();
        placePlay();
    }
    const pxAt = j => { const X = Xof(j); return G.W / 2 + (G.rt ? X * Math.min(1, G.rp / G.rt) : 0); };
    function trackWords(i) {
        const c = CHS[chOf(i)][1], a = pxAt(c[0]) - G.pw / 2, z = pxAt(c[c.length - 1]) + G.pw / 2, g = 56, e = 48;
        const L = a - g - (G.bl + e), Rr = (G.br - e) - (z + g), right = Rr >= L, room = right ? Rr : L, w = Math.min(680, room);
        const x = right ? pxAt(i) + G.pw / 2 + g : pxAt(i) - G.pw / 2 - g - w, wh = $('wh').style, wl = $('wl').style;
        wh.left = wl.left = x + 'px';
        wh.width = w + 'px';
        wl.width = Math.min(w, Math.round(27 * (parseFloat(wl.fontSize) || 22))) + 'px';
        wh.textAlign = wl.textAlign = 'left';
        wh.top = (G.sy + G.sh * .07) + 'px';
        wh.bottom = 'auto';
        wl.top = 'auto';
        wl.bottom = (G.H - (G.sy + G.sh * .93)) + 'px';
        $('words').classList.add('trk');
        $('wsR').classList.toggle('on', right);
        $('wsL').classList.toggle('on', !right);
        $('wsH').classList.add('lit');
        washAt();
    }
    function washAt() {
        const sL = $('wsL'), sR = $('wsR');
        if (!G || G.lm !== 'track')
            return;
        const a = G.sx + (G.dxp || 0) - G.bl, b = a + G.sw, bw = G.br - G.bl;
        sL.style.left = '0';
        sL.style.width = Math.max(0, a + 1) + 'px';
        sR.style.left = (b - 1) + 'px';
        sR.style.width = Math.max(0, bw - b + 1) + 'px';
        const H = G.sh, r = Math.min(G.sr || 0, G.sw / 2), x0 = a, x1 = a + G.sw, big = bw + 40, fe = Math.round(Math.max(14, G.sh * .035));
        const hole = `M${x0 + r} 0H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${r}V${H - r}A${r} ${r} 0 0 1 ${x1 - r} ${H}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${H - r}V${r}A${r} ${r} 0 0 1 ${x0 + r} 0Z`;
        const P = $('wsH');
        P.querySelector('.w').setAttribute('d', `M-20 0H${big}V${H}H-20Z ` + hole);
        P.querySelector('.t').setAttribute('d', `M-20 0H${big}V${fe}H-20Z ` + hole);
        P.querySelector('.b').setAttribute('d', `M-20 ${H - fe}H${big}V${H}H-20Z ` + hole);
        const fT = P.querySelector('#fT'), fB = P.querySelector('#fB');
        fT.setAttribute('gradientUnits', 'userSpaceOnUse');
        fT.setAttribute('y2', fe);
        fB.setAttribute('gradientUnits', 'userSpaceOnUse');
        fB.setAttribute('y1', H);
        fB.setAttribute('y2', H - fe);
    }
    const fitFs = {};
    function flow() {
        if (!G)
            return;
        const wh = $('wh');
        if (G.lm !== 'track') {
            ['wsL', 'wsR'].forEach(id => $(id).classList.remove('on'));
            $('wsH').classList.remove('lit');
            $('words').classList.remove('trk');
        }
        else
            trackWords(Math.max(0, Math.min(N - 1, shownI == null ? cur : shownI)));
        const base = +wh.dataset.fs || 0;
        if (base && G.lm !== 'stack') {
            const si = shownI == null ? cur : shownI, fk = si + '|' + G.W + '|' + base, f0 = fitFs[fk] || base;
            wh.style.fontSize = f0 + 'px';
            const want = (wh.innerHTML.match(/<br/gi) || []).length + 1, n = () => Math.round(wh.offsetHeight / (parseFloat(getComputedStyle(wh).lineHeight) || base * 1.1));
            let f = f0;
            while (f > base * .8 && n() > want) {
                f--;
                wh.style.fontSize = f + 'px';
            }
            if (TURNS.includes(si))
                fitFs[fk] = f;
        }
    }
    let measK = '', measR = null;
    function measure(w, hs, ls) {
        const k = `${w}|${hs}|${ls}`;
        if (k === measK)
            return measR;
        const mh = $('mh'), ml = $('ml');
        mh.style.cssText = `width:${w}px;font-size:${hs}px;text-align:center;margin:0;font-weight:600;line-height:1.12;letter-spacing:-.01em;text-wrap:balance`;
        ml.style.cssText = `width:${w}px;font-size:${ls}px;text-align:center;margin:0;line-height:1.42;text-wrap:balance`;
        let a = 0, b = 0;
        WD.forEach((d, i) => { allTurns(i).forEach(t => { mh.innerHTML = headHTML(i, t); a = Math.max(a, mh.offsetHeight); }); ml.textContent = d.l; b = Math.max(b, ml.offsetHeight); });
        measK = k;
        measR = [a, b];
        return measR;
    }
    function shades() {
        [['sh1', 'wh'], ['sh2', 'wl']].forEach(([s, w]) => {
            const e = $(w), sh = $(s).style;
            if (!G || G.lm === 'stack' || !e.textContent.trim()) {
                sh.opacity = 0;
                return;
            }
            const r = e.getBoundingClientRect(), o = $('stage').getBoundingClientRect(), ox = G.wdx || 0;
            sh.setProperty('--sa', G.lm === 'track' ? (s === 'sh2' ? .45 : .32) : .42);
            sh.left = (r.left - o.left - ox - r.width * .35) + 'px';
            sh.top = (r.top - o.top - r.height * .6) + 'px';
            sh.width = (r.width * 1.7) + 'px';
            sh.height = (r.height * 2.2) + 'px';
            sh.opacity = 1;
        });
    }
    const WD = [
        { h: 'Meet Next Up,<br><span class="h2">your new daily podcast player.</span>', l: 'A podcast player with a built-in alarm clock, sleep timer, and white noise, under a sky that follows your day.' },
        { h: 'Find your daily dose of<br>{cy}', l: 'Search any podcast by name or topic, or import your shows from Apple Podcasts and other podcast apps.' },
        { h: '{cy}', l: 'Get new episodes as they come out, download them, and save your favorites.' },
        { h: 'Control what’s playing,<br>see what’s next.', l: 'Change the speed, skip ahead, set a sleep timer, and choose what plays next.' },
        { h: 'Set an alarm<br>that plays a podcast.', l: 'Pick a show, pick a time, and repeat on the days new episodes come out. The newest ones download while you sleep.' },
        { h: 'Drift off to<br>{cy}', l: 'Fall asleep to a podcast, rain, white noise, or other comforting sounds. Set a timer, or play to the end of the episode.' },
        { h: 'See the night sky<br>where you are.', l: 'The sun, moon, stars, and seasons move as they do outside your window. Turn on Constellations to see their shapes.' },
        { h: 'Wake up to<br>{cy}', l: 'Choose a podcast or a classic alarm sound. With Next Up on screen or a sleep sound playing, your podcast starts on its own. Otherwise, the alarm sound rings first, and one tap starts it.' },
        { h: 'Always free to<br>{cy}', l: 'Wake up to a podcast seven times for free. After that, a one-time purchase unlocks unlimited podcast wake-ups.' },
        { h: 'Your new daily podcast player<br>is ready to download.', l: 'Free on the App Store. No account, no subscription, no ads from Next Up, no data collected.' }
    ];
    const TURNS = [1, 2, 5, 7, 8];
    const headHTML = (i, w) => WD[i].h.replace('{cy}', `<span class="cy${i === 2 ? '' : ' tn'}">${w}</span>`);
    const R2 = [[10, 357, 583, 74], [10, 436, 583, 74], [10, 515, 583, 74], [10, 592, 583, 74], [10, 668, 583, 74], [10, 748, 583, 74], [10, 826, 583, 74], [10, 902, 583, 74]];
    const R3 = { q: [12, 198, 579, 70], l: [12, 271, 579, 70], d: [12, 343, 579, 70], f: [12, 415, 579, 70], grid: [14, 806, 575, 292, 1] };
    const SC = [
        { pic: 's1-home.ui', rec: 's1', after: 'hold' },
        { pic: 's2-search', w: 'good news.', hl: R2[1], lead: 1, c0: 1980, P: 21110, cyc: [
                [0, { w: 'sports updates.', hl: R2[2] }], [1900, { w: 'cozy mysteries.', hl: R2[3] }], [3800, { w: 'standup comedy.', hl: R2[4] }], [5700, { w: 'affirmations.', hl: R2[5] }],
                [7600, { w: 'spanish lessons.', hl: R2[6] }], [9500, { w: 'campfire stories.', hl: R2[7] }], [11400, { w: 'science.', hl: R2[0] }],
                [14120, { pic: 's2-results', hl: null }], [18620, { pic: 's2-search', hl: R2[0] }], [19130, { w: 'good news.', hl: R2[1] }]
            ] },
        { pic: 's3-library', rec: 's3', after: 'stills', w: '<span class="tn">Subscribe</span> to<br>the shows you love.', hl: R3.grid, c0: 2610, P: 13050, cyc: [
                [0, { w: 'Line up what plays next<br>in your <span class="tn">Queue</span>.', hl: R3.q }], [2610, { w: 'See <span class="tn">what’s new</span><br>from every show.', hl: R3.l }],
                [5220, { w: '<span class="tn">Download</span> episodes<br>to play offline.', hl: R3.d }], [7830, { w: 'Save your<br><span class="tn">favorite</span> episodes.', hl: R3.f }],
                [10440, { w: '<span class="tn">Subscribe</span> to<br>the shows you love.', hl: R3.grid }]
            ] },
        { pic: 's4-now-playing.ui' },
        { pic: 's5-editor' },
        { pic: 's6-a', rec: 's6', after: 'turn', w: 'a bedtime story.', c0: 2805, P: 16830, cyc: [
                [0, { w: 'white noise.', pic: 's6-b' }], [2805, { w: 'your favorite podcast.', pic: 's6-f' }], [5610, { w: 'the sound of rain.', pic: 's6-d' }],
                [8415, { w: 'something boring.', pic: 's6-c' }], [11220, { w: 'a sleepy meditation.', pic: 's6-e' }], [14025, { w: 'a bedtime story.', pic: 's6-a' }]
            ] },
        {},
        { pic: '', w: 'your morning podcast.', rest: 's8-playing.ui', pre: [[6030, { pic: 's8-playing.ui' }]], c0: 10250, P: 13800, cyc: [
                [0, { w: 'a classic alarm sound.', pic: 's8-ringing.ui' }], [4600, { w: 'a sound, then your podcast.', pic: 's8-alert' }], [9200, { w: 'your morning podcast.', pic: 's8-playing.ui' }]
            ] },
        { pic: 's9-a.ui', w: 'listen to podcasts.', c0: 3260, P: 9600, cyc: [
                [0, { w: 'wake up to an alarm sound.', pic: 's9-b.ui' }], [3200, { w: 'drift off to sleep sounds.', pic: 's9-c.ui' }], [6400, { w: 'listen to podcasts.', pic: 's9-a.ui' }]
            ] },
        { pic: 's10-home.ui', rec: 's10', after: 'hold', dl: 1 }
    ];
    const allTurns = i => { const sc = SC[i]; if (!sc.w)
        return ['']; return [sc.w].concat((sc.cyc || []).filter(e => e[1].w).map(e => e[1].w)); };
    const picsOf = i => { const sc = SC[i], s = new Set(); if (sc.pic)
        s.add(sc.pic); (sc.pre || []).concat(sc.cyc || []).forEach(e => { if (e[1].pic)
        s.add(e[1].pic); }); return [...s]; };
    const picURL = n => `${SCREENS}${n}.webp`;
    let shownI = null, wordsFor = null, wtim = 0, wdir = 1;
    function tintW(i) { const W = $('words'); W.classList.toggle('tint', TURNS.includes(i)); W.style.setProperty('--tint', CHS[chOf(i)][2]); }
    function setW(i, fade) {
        const W = $('words'), put = () => {
            shownI = i;
            $('wh').innerHTML = headHTML(i, SC[i].w || '');
            $('wl').textContent = WD[i].l;
            tintW(i);
            flow();
            shades();
            W.classList.add('nt');
            W.style.setProperty('--wx', (wdir * 18) + 'px');
            void W.offsetWidth;
            W.classList.remove('nt');
        };
        if (fade && !gentle && (wordsFor !== i || W.classList.contains('out'))) {
            wordsFor = i;
            W.style.setProperty('--wx', (-wdir * 18) + 'px');
            W.classList.add('out');
            [$('sh1'), $('sh2')].forEach(s => s.style.opacity = 0);
            clearTimeout(wtim);
            wtim = setTimeout(() => { if (wordsFor === i) {
                put();
                requestAnimationFrame(() => W.classList.remove('out'));
            } }, 230);
        }
        else {
            clearTimeout(wtim);
            wordsFor = i;
            put();
            W.classList.remove('out');
        }
    }
    const AX = [
        ['Meet Next Up, your new daily podcast player.', 'On the phone: Next Up’s home screen at 9:41 AM, under a morning sky over Mt. Hood and the lake. A card shows tomorrow’s 7:15 AM alarm with History Daily, and Hidden Brain plays in the mini player.'],
        ['Find your daily dose of good news, sports updates, cozy mysteries, standup comedy, affirmations, spanish lessons, campfire stories, or science.', 'On the phone: Search, with those eight recent searches. Then “science” is searched, and Apple’s podcast results for it appear.'],
        ['Subscribe to the shows you love. Line up what plays next in your Queue. See what’s new from every show. Download episodes to play offline. Save your favorite episodes.', 'On the phone: the Podcasts tab, with rows for the Queue, new episodes, downloads and favorites, and a grid of podcast covers.'],
        ['Control what’s playing, see what’s next.', 'On the phone: Now Playing at 7:40 PM, with LeVar Burton Reads playing, playback controls, and the next episode listed below.'],
        ['Set an alarm that plays a podcast.', 'On the phone: Edit Alarm, set for 7:15 AM on weekdays, to play the newest History Daily episode, with Early Bird as the alarm sound.'],
        ['Drift off to a bedtime story, white noise, your favorite podcast, the sound of rain, something boring, or a sleepy meditation.', 'On the phone: the Sleep tab at 10:30 PM, under the moon over Mt. Hood. A sleep timer plays each choice in turn: a podcast to the end of its episode, a sound until the 7:15 AM alarm, or a 30-minute timer.'],
        ['See the night sky where you are.', 'On the phone: Look Around at 1:15 AM, stars over Mt. Hood and the lake. Beside it, the constellation lines of Lyra and the Northern Cross, and now and then a shooting star, reflected in the lake.'],
        ['Wake up to your morning podcast, a classic alarm sound, or a sound, then your podcast.', 'On the phone: the sky brightens to sunrise over Mt. Hood. Then the 7:15 AM alarm plays History Daily, then rings with an alarm sound, then the iPhone’s alarm screen shows a Next Up button that starts the podcast.'],
        ['Always free to listen to podcasts, wake up to an alarm sound, and drift off to sleep sounds.', 'On the phone: the home screen at 7:40 AM, the sun just over the ridge, adding one free part at a time: a podcast in the mini player, an alarm card, and White Noise on a one-hour timer.'],
        ['Your new daily podcast player is ready to download.', 'On the phone: the Next Up app icon and Apple’s Download on the App Store badge, over the home screen at 6:45 PM golden hour.']
    ];
    const scr = $('scr'), lay = [...scr.querySelectorAll('img')], hlEl = scr.querySelector('.lit');
    let front = 0, shownPic = null, vid = null, run = null;
    function showPic(name, instant) {
        if (shownPic === name)
            return;
        shownPic = name;
        const next = lay[1 - front], prev = lay[front];
        front = 1 - front;
        if (!name) {
            [next, prev].forEach(im => { im.style.transition = instant ? 'none' : ''; im.style.opacity = 0; });
            return;
        }
        const d = instant || gentle ? 0 : 450;
        next.style.zIndex = 2;
        prev.style.zIndex = 1;
        if (instant) {
            prev.style.transition = 'none';
            prev.style.opacity = 0;
        }
        next.style.transition = 'none';
        next.style.opacity = 0;
        const go = () => {
            if (shownPic !== name)
                return;
            void next.offsetWidth;
            next.style.transition = d ? '' : 'none';
            next.style.opacity = 1;
            setTimeout(() => { if (shownPic !== name)
                return; prev.style.transition = 'none'; prev.style.opacity = 0; }, d);
        };
        next.src = picURL(name);
        (next.decode ? next.decode() : Promise.resolve()).then(go, go);
    }
    function setHl(r) {
        if (!r || (vid && !vid._gone)) {
            hlEl.style.opacity = 0;
            return;
        }
        const u = 100 / PIC, v = 100 / 1311, s = hlEl.style;
        s.left = r[0] * u + '%';
        s.top = r[1] * v + '%';
        s.width = r[2] * u + '%';
        s.height = r[3] * v + '%';
        hlEl.classList.toggle('ring', !!r[4]);
        s.opacity = 1;
    }
    function recOut() { const v = vid; if (!v || v._gone)
        return; v._gone = 1; v.classList.add('out'); v.style.opacity = 0; setTimeout(() => v.remove(), 800); if (run)
        setHl(run.hl); }
    function recStart(name, after) {
        if (gentle)
            return;
        const v = document.createElement('video');
        vid = v;
        v.muted = true;
        v.defaultMuted = true;
        v.playsInline = true;
        v.setAttribute('playsinline', '');
        v.setAttribute('muted', '');
        v.preload = 'auto';
        v.setAttribute('aria-hidden', 'true');
        v.addEventListener('playing', () => { v.style.opacity = 1; }, { once: true });
        v.addEventListener('ended', () => { if (after === 'stills')
            recOut(); });
        v.src = REC + name + (v.canPlayType('video/mp4; codecs="avc1.42E01E"') ? '.mp4' : '.webm');
        scr.appendChild(v);
        if (!quiet())
            v.play().catch(() => { recOut(); });
    }
    function evAt(r, n) { if (n < r.pre.length)
        return r.pre[n]; if (!r.cyc.length)
        return null; const j = n - r.pre.length, m = r.cyc.length, k = Math.floor(j / m), e = r.cyc[j % m]; return [r.c0 + k * r.P + e[0], e[1]]; }
    const elapsed = r => (r.hAt != null ? r.hAt : performance.now()) - r.t0 - r.held;
    function sched() {
        const r = run;
        if (!r)
            return;
        clearTimeout(r.tm);
        if (r.hAt != null)
            return;
        const e = evAt(r, r.n);
        if (!e)
            return;
        r.tm = setTimeout(() => { if (run !== r)
            return; r.n++; act(e[1]); sched(); }, Math.max(0, e[0] - elapsed(r)));
    }
    function compile(list, lead, f) {
        const out = [];
        list.forEach(([t, a]) => {
            t *= f;
            if (a.w) {
                out.push([t, { out: 1, ...(lead && 'hl' in a ? { hl: a.hl } : {}) }]);
                const b = { w: a.w };
                if (a.pic != null)
                    b.pic = a.pic;
                if (!lead && 'hl' in a)
                    b.hl = a.hl;
                out.push([t + 600 * f, b]);
            }
            else
                out.push([t, a]);
        });
        return out.sort((x, y) => x[0] - y[0]);
    }
    function act(a) {
        const cy = shownI === run.i ? $('wh').querySelector('.cy') : null;
        if (a.out && cy)
            cy.style.opacity = 0;
        if ('hl' in a) {
            run.hl = a.hl;
            setHl(a.hl);
        }
        if (a.w != null && cy) {
            cy.innerHTML = a.w;
            cy.style.opacity = 1;
            flow();
            shades();
        }
        if (a.pic != null) {
            if (vid && !vid._gone && run.after === 'turn')
                recOut();
            showPic(a.pic);
        }
    }
    function runStart(i) {
        runStop();
        const sc = SC[i], f = gentle ? 1.5 : 1;
        run = { i, t0: performance.now(), held: 0, hAt: null, n: 0, tm: 0, hl: sc.hl || null, after: sc.after, heldStart: quiet() && !!sc.rest,
            pre: compile(sc.pre || [], !!sc.lead, f), cyc: compile(sc.cyc || [], !!sc.lead, f), c0: (sc.c0 || 0) * f, P: (sc.P || 0) * f };
        showPic(run.heldStart ? sc.rest : (sc.pic || ''), true);
        const cy = $('wh').querySelector('.cy');
        if (cy && shownI === i && sc.w) {
            cy.innerHTML = sc.w;
            cy.style.opacity = 1;
        }
        if (sc.rec)
            recStart(sc.rec, sc.after);
        setHl(run.hl);
        picsOf(i).forEach(n => { const im = new Image(); im.src = picURL(n); });
        scr.classList.add('on');
        $('dl').classList.toggle('on', !!sc.dl);
        if (quiet())
            run.hAt = performance.now();
        else
            sched();
    }
    function runStop() { if (run) {
        clearTimeout(run.tm);
        run = null;
    } if (vid) {
        vid.remove();
        vid = null;
    } hlEl.style.opacity = 0; scr.classList.remove('on'); $('dl').classList.remove('on'); }
    function runHold() { if (!run || run.hAt != null)
        return; run.hAt = performance.now(); clearTimeout(run.tm); if (vid && !vid._gone)
        vid.pause(); }
    function runGo() {
        if (!run || run.hAt == null)
            return;
        if (run.heldStart) {
            const i = run.i;
            runStart(i);
            if (i === 7)
                s8go();
            return;
        }
        run.held += performance.now() - run.hAt;
        run.hAt = null;
        sched();
        if (vid && !vid._gone && !vid.ended)
            vid.play().catch(() => recOut());
    }
    let quietT = 0, hushT = 0;
    const HUSH1 = 3500, HUSH = 5500, PHGO = 8500;
    function turnGo() {
        clearTimeout(quietT);
        clearTimeout(hushT);
        $('turn').classList.remove('quiet');
        $('turn').classList.add('on');
        quietT = setTimeout(() => $('turn').classList.add('quiet'), 1500);
        hushT = setTimeout(() => { if (quiet())
            return; document.body.classList.add('hush1'); hushT = setTimeout(() => { if (!quiet())
            document.body.classList.add('hush'); }, HUSH - HUSH1); }, HUSH1);
    }
    function turnStop() { clearTimeout(quietT); clearTimeout(hushT); clearTimeout(starT); phBack(); ripStop(); $('turn').classList.remove('on', 'quiet'); document.body.classList.remove('hush', 'hush1', 'hush2'); }
    function paint() {
        needR3(cur);
        $('prev').disabled = cur === 0;
        {
            const nx = $('next'), end = cur === N - 1;
            nx.classList.toggle('again', end);
            nx.setAttribute('aria-label', end ? 'Start over from the first stop' : 'Next stop');
        }
        $('live').textContent = `Stop ${cur + 1} of ${N}, ${clock(S[cur][1])}: ${AX[cur][0]}`;
        $('whs').textContent = AX[cur][0];
        $('scrd').textContent = AX[cur][1];
        markBar();
    }
    let pos = cur, arrivedAt = null, lastSettled = cur, gl = 0, stT = 0, wq = 0, seq = 0;
    const tOf = p => { const a = Math.min(N - 2, Math.floor(p)), b = a + 1; return S[a][1] + (S[b][1] - S[a][1]) * (p - a); };
    function setPos(p) { pos = Math.max(0, Math.min(N - 1, p)); render(); }
    const GL = ['s1-home.ui', 's2-search', 's3-library', 's4-now-playing.ui', 's5-editor', 's6-a', '', '', 's9-a.ui', 's10-home.ui'].map(n => n ? picURL(n) : '');
    GL[6] = UI + 's7-buttons.webp';
    let glLive = -1, glT = 0;
    const TB = ['moss-nu', 'coral-pod', 'coral-pod', 'coral-nu4', 'moon-nu', 'lav-sleep', '', '', 'coral-nu', 'coral-nu'], TBV = [...new Set(TB.filter(Boolean))];
    function tbar() {
        if (!G)
            return;
        const box = $('tbar');
        if (!box.children.length)
            box.innerHTML = `<img class="veil" src="${UI}tb-veil.webp" alt=""><div class="tbi">` + TBV.map(v => `<img data-v="${v}" src="${UI}tb-${v}.webp" alt="">`).join('') + '</div>';
        const a = Math.max(0, Math.min(N - 2, Math.floor(pos))), f = Math.max(0, Math.min(1, pos - a)), w = {};
        if (glLive >= 0)
            box.classList.add('live');
        if (!(glLive >= 0 && Math.abs(pos - glLive) < .004))
            [[TB[a], 1 - f], [TB[a + 1], f]].forEach(([v, x]) => { if (v)
                w[v] = (w[v] || 0) + x; });
        box.querySelector('.veil').style.opacity = Object.values(w).reduce((p, x) => p + x, 0).toFixed(3);
        box.querySelectorAll('.tbi img').forEach(im => im.style.opacity = (w[im.dataset.v] || 0).toFixed(3));
    }
    function glimpse() {
        const box = $('glimpse');
        if (!box.children.length)
            box.innerHTML = GL.map(() => '<img alt="">').join('');
        const im = box.children;
        for (let i = 0; i < N; i++) {
            const d = Math.abs(pos - i), o = d < .42 ? 1 - Math.pow(d / .42, 2) : 0;
            if (d < 1.3 && GL[i] && !im[i].src)
                im[i].src = GL[i];
            im[i].style.opacity = (i === glLive || !GL[i] ? 0 : o).toFixed(3);
        }
    }
    let lastPos = -1, mvT = 0;
    function render() {
        slideTo();
        const near = Math.round(pos), settled = Math.abs(pos - near) < .004;
        if (Math.abs(pos - lastPos) > 1e-4) {
            wdir = pos > lastPos ? 1 : -1;
            lastPos = pos;
        }
        if (Fl) {
            clearTimeout(mvT);
            if (settled)
                mvT = setTimeout(() => Fl && Fl.classList.remove('moving'), 700);
            else
                Fl.classList.add('moving');
        }
        if (near !== cur) {
            cur = near;
            paint();
            setW(near, true);
        }
        if (Fl)
            flatAt(pos);
        if (arrivedAt != null && (!settled || arrivedAt !== near))
            leave();
        if (settled && arrivedAt == null)
            arrive(near);
        glimpse();
        tbar();
    }
    let starT = 0;
    let phT = [];
    const phBack = () => { phT.forEach(clearTimeout); phT = []; $('ph').classList.remove('gone'); };
    const STAX = 1365;
    let starNow = null;
    const SKYL = [1294, 1203, 1282, 1277, 1260, 1256, 1236, 1217, 1209, 1203, 1200, 1199, 1199, 1169, 1111, 1098, 1073, 1034, 978, 915, 878, 731, 772, 920, 991, 1041, 1081, 1118, 1150, 1169, 1208, 1202, 1205, 1210, 1216, 1224, 1222, 1211, 1209, 1228, 1234, 1247, 1221];
    const ridgeAt = X => { const f = Math.max(0, Math.min(SKYL.length - 1.001, X / 200)), i = Math.floor(f); return SKYL[i] + (SKYL[i + 1] - SKYL[i]) * (f - i); };
    const starLay = () => $('still').querySelector(`[data-t="${SKY7}"]`);
    function starGo() {
        clearTimeout(starT);
        phBack();
        if (gentle || quiet())
            return;
        const run1 = cross => {
            if (arrivedAt !== 6 || !G || quiet())
                return;
            const el = $('star'), bw = G.br - G.bl, L = cross ? 150 : 90 + Math.random() * 80, px = pxAt(6) - G.bl, sl = starLay(), lr = sl && sl.getBoundingClientRect(), br = $('band').getBoundingClientRect(), kc = lr && lr.width ? lr.width / SW : 0;
            let x = cross ? px + G.sw * .45 : bw * (.15 + Math.random() * .7), y = G.sh * (cross ? .12 : .05 + Math.random() * .2), ang = cross ? -24 : (Math.random() < .5 ? -1 : 1) * (18 + Math.random() * 14);
            const vec = a => [Math.cos(a * Math.PI / 180) * L * 1.6 * (a < 0 ? -1 : 1), Math.abs(Math.sin(a * Math.PI / 180)) * L * 1.6];
            if (kc) {
                const bx = m => lr.left - br.left + m * kc, by = m => lr.top - br.top + m * kc, mx = v => (v - (lr.left - br.left)) / kc, ok = (X, Y, a) => {
                    const [vx, vy] = vec(a);
                    for (let j = 0; j <= 4; j++) {
                        const f = j / 4, hx = X + vx / kc * f, hy = Y + vy / kc * f, tx = hx - Math.cos((a < 0 ? 180 + a : a) * Math.PI / 180) * L / kc, ty = hy - Math.sin((a < 0 ? 180 + a : a) * Math.PI / 180) * L / kc;
                        if (hy > ridgeAt(hx) - 70 || ty > ridgeAt(tx) - 70)
                            return false;
                    }
                    return true;
                };
                if (cross) {
                    x = bx(5900) - L;
                    y = by(560);
                }
                else {
                    const lo = Math.max(300, mx(bw * .08)), hi = Math.min(SW - 300, mx(bw * .92));
                    for (let t = 0; t < 16; t++) {
                        const X = lo + Math.random() * (hi - lo), Y = 260 + Math.random() * 820, a = (Math.random() < .5 ? -1 : 1) * (18 + Math.random() * 14);
                        if (ok(X, Y, a)) {
                            x = bx(X) - L;
                            y = by(Y);
                            ang = a;
                            break;
                        }
                    }
                }
            }
            const [dxs, dy] = vec(ang), dx = Math.abs(dxs), th = (ang < 0 ? 180 + ang : ang) * Math.PI / 180;
            Object.assign(el.style, { left: x + 'px', top: y + 'px', width: L + 'px', transform: `rotate(${ang < 0 ? 180 + ang : ang}deg)` });
            el.animate([{ opacity: 0, translate: '0 0' }, { opacity: 1, offset: .25 }, { opacity: 0, translate: `${ang < 0 ? -dx : dx}px ${dy}px` }], { duration: 850, easing: 'ease-out' });
            starNow = { t0: performance.now(), hx: x + L, hy: y + 1, tx: ang < 0 ? -dx : dx, ty: dy, L, th };
            starT = setTimeout(() => run1(false), 4500 + Math.random() * 5000);
        };
        starT = setTimeout(() => {
            if (arrivedAt !== 6 || quiet())
                return;
            document.body.classList.add('hush2');
            starT = setTimeout(() => {
                if (arrivedAt !== 6 || quiet())
                    return;
                $('ph').classList.add('gone');
                phT = [setTimeout(() => run1(true), 1300), setTimeout(() => { $('ph').classList.remove('gone'); document.body.classList.remove('hush', 'hush1', 'hush2'); }, 1300 + 850 + 700)];
            }, PHGO - HUSH - 1500);
        }, HUSH + 1500);
    }
    const LAKE = { cx: 4280, cy: 1870, a: 1580, b: 352, top: 1515, cuts: [[3840, 1954], [5360, 2050], [8442, 1930]] };
    let ripOn = false, ripRAF = 0, ripImg = null, ripSrc = '', ripMask = null, ripMaskKey = '';
    function lakeCut(X) { for (const [x, y] of LAKE.cuts)
        if (X < x)
            return y; return 1930; }
    function ripStart() {
        if (gentle || ripOn || quiet())
            return;
        const sl = starLay();
        if (!sl)
            return;
        const url = (getComputedStyle(sl).backgroundImage.match(/url\("?([^")]+)"?\)/) || [])[1];
        if (!url)
            return;
        if (url !== ripSrc) {
            ripSrc = url;
            ripImg = new Image();
            ripImg.src = url;
        }
        ripOn = true;
        $('rip').classList.add('on');
        let last = 0;
        const frame = now => { if (!ripOn)
            return; ripRAF = requestAnimationFrame(frame); if (now - last < 33)
            return; last = now; ripDraw(now / 1000, sl); };
        ripRAF = requestAnimationFrame(frame);
    }
    function ripStop() { ripOn = false; cancelAnimationFrame(ripRAF); const c = $('rip'); c.classList.remove('on'); setTimeout(() => { if (!ripOn)
        c.getContext('2d').clearRect(0, 0, c.width, c.height); }, 1500); }
    function ripDraw(t, sl) {
        const img = ripImg;
        if (!img || !img.complete || !img.naturalWidth)
            return;
        const c = $('rip'), host = c.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1), W = Math.round(host.width * dpr), H = Math.round(host.height * dpr);
        if (c.width !== W || c.height !== H) {
            c.width = W;
            c.height = H;
        }
        const r = sl.getBoundingClientRect(), k = r.width / SW * dpr, ox = (r.left - host.left) * dpr, oy = (r.top - host.top) * dpr, iw = img.naturalWidth / SW;
        const x0 = ox + (LAKE.cx - LAKE.a) * k, x1 = ox + (LAKE.cx + LAKE.a) * k, y0 = oy + LAKE.top * k, y1 = oy + (LAKE.cy + LAKE.b) * k;
        const key = [W, H, Math.round(ox), Math.round(oy), k.toFixed(4)].join();
        if (key !== ripMaskKey) {
            ripMaskKey = key;
            ripMask = document.createElement('canvas');
            ripMask.width = W;
            ripMask.height = H;
            const m = ripMask.getContext('2d');
            m.filter = `blur(${Math.max(1, 6 * k).toFixed(1)}px)`;
            m.fillStyle = '#fff';
            m.beginPath();
            for (let j = 0; j <= 160; j++) {
                const a = Math.PI + j / 160 * Math.PI, X = LAKE.cx + Math.cos(a) * (LAKE.a - 30), Y = Math.max(LAKE.top + 10, LAKE.cy + Math.sin(a) * (LAKE.b - 12));
                m.lineTo(ox + X * k, oy + Y * k);
            }
            for (let j = 0; j <= 120; j++) {
                const X = LAKE.cx + LAKE.a - 30 - j / 120 * (2 * LAKE.a - 60);
                m.lineTo(ox + X * k, oy + Math.min(lakeCut(X), LAKE.cy + Math.sqrt(Math.max(0, 1 - ((X - LAKE.cx) / LAKE.a) ** 2)) * LAKE.b) * k);
            }
            m.closePath();
            m.fill();
            const b = $('body').getBoundingClientRect(), s = $('turn').getBoundingClientRect();
            if (b.width && s.width) {
                m.filter = 'none';
                m.globalCompositeOperation = 'destination-out';
                m.beginPath();
                m.roundRect((b.left - host.left) * dpr, (b.top - host.top) * dpr, b.width * dpr, b.height * dpr, 56 * dpr);
                m.roundRect((s.left - host.left) * dpr, (s.top - host.top) * dpr, s.width * dpr, s.height * dpr, 44 * dpr);
                m.fill('evenodd');
                m.globalCompositeOperation = 'source-over';
            }
        }
        const x = c.getContext('2d');
        x.clearRect(0, 0, W, H);
        x.save();
        x.beginPath();
        x.rect(x0, y0, x1 - x0, y1 - y0);
        x.clip();
        const rows = Math.ceil(y1 - y0);
        for (let j = 0; j < rows; j++) {
            const Y = (y0 + j - oy) / k, d = Math.max(0, Math.min(1, (Y - LAKE.top) / (LAKE.cy + LAKE.b - LAKE.top))), amp = (2 + 9 * d * d) * k * (.75 + .25 * Math.sin(t * .7 + Y * .01)), lam = 14 + 46 * d, off = amp * (Math.sin(Y / lam * 6.283 - t * 1.6) * .7 + Math.sin(Y / (lam * .53) * 6.283 + t * 1.1 + 1.3) * .3);
            x.drawImage(img, ((x0 - ox) / k - off / k) * iw, Y * iw, (x1 - x0) / k * iw, Math.max(1, iw / k), x0, y0 + j, x1 - x0, 1);
        }
        x.restore();
        starMirror(x, host, dpr);
        x.globalCompositeOperation = 'destination-in';
        x.drawImage(ripMask, 0, 0);
        x.globalCompositeOperation = 'source-over';
    }
    function starMirror(x, host, dpr) {
        const st = starNow;
        if (!st)
            return;
        const f = (performance.now() - st.t0) / 850;
        if (f >= 1) {
            starNow = null;
            return;
        }
        const sl = starLay(), lr = sl && sl.getBoundingClientRect(), br = $('band').getBoundingClientRect();
        if (!lr || !lr.width)
            return;
        const kc = lr.width / SW, axis = lr.top - br.top + STAX * kc, e = 1 - (1 - f) * (1 - f), op = e < .25 ? e / .25 : (1 - e) / .75, hx = st.hx + st.tx * e, hy = st.hy + st.ty * e, tx = hx - st.L * Math.cos(st.th), ty = hy - st.L * Math.sin(st.th), my = y => 2 * axis - y, sw = Math.sin(performance.now() / 90) * 1.2, X = v => (br.left - host.left + v + sw) * dpr, Y = v => (br.top - host.top + my(v)) * dpr;
        const g = x.createLinearGradient(X(tx), Y(ty), X(hx), Y(hy));
        g.addColorStop(0, 'rgba(255,255,255,0)');
        g.addColorStop(.7, `rgba(220,230,250,${(.3 * op).toFixed(3)})`);
        g.addColorStop(1, `rgba(240,245,255,${(.65 * op).toFixed(3)})`);
        x.save();
        x.strokeStyle = g;
        x.lineWidth = 2 * dpr;
        x.lineCap = 'round';
        x.shadowColor = `rgba(220,232,255,${(.4 * op).toFixed(3)})`;
        x.shadowBlur = 5 * dpr;
        x.beginPath();
        x.moveTo(X(tx), Y(ty));
        x.lineTo(X(hx), Y(hy));
        x.stroke();
        x.restore();
    }
    addEventListener('resize', () => { ripMaskKey = ''; });
    function arrive(i) {
        arrivedAt = i;
        lastSettled = i;
        seq++;
        runStart(i);
        if (i === 7)
            s8go();
        if (i === 6) {
            const t = $('turn'), g = $('glimpse');
            t.style.transition = 'none';
            g.classList.remove('live');
            turnGo();
            glLive = 6;
            glimpse();
            void t.offsetWidth;
            requestAnimationFrame(() => { t.style.transition = ''; if (arrivedAt === 6)
                g.classList.add('live'); });
        }
        clearTimeout(glT);
        const glWait = t0 => {
            if (arrivedAt !== i)
                return;
            const im = lay[front], ok = !SC[i].pic || (im.complete && im.naturalWidth && +getComputedStyle(im).opacity > .98);
            if (!ok && performance.now() - t0 < 8000) {
                glT = setTimeout(() => glWait(t0), 80);
                return;
            }
            glT = setTimeout(() => { if (arrivedAt === i) {
                glLive = i;
                $('glimpse').classList.add('live');
                glimpse();
                tbar();
            } }, ok ? 120 : 0);
        };
        glT = setTimeout(() => glWait(performance.now()), 60);
        if (i === 6) {
            starGo();
            setTimeout(() => { if (arrivedAt === 6)
                ripStart(); }, 2000);
        }
    }
    let tbT = 0;
    function leave() {
        clearTimeout(glT);
        if (glLive >= 0) {
            glLive = -1;
            $('glimpse').classList.remove('live');
            clearTimeout(tbT);
            tbT = setTimeout(() => $('tbar').classList.remove('live'), 320);
        }
        if (arrivedAt === 6)
            turnStop();
        arrivedAt = null;
        s8m = null;
        seq++;
        runStop();
        shownPic = null;
    }
    const easeIO = t => { const u = 1 - t; return 1 - u * u * u * (1 + .6 * t); };
    function glide(to) {
        cancelAnimationFrame(gl);
        if (gentle) {
            gl = 0;
            setPos(to);
            return;
        }
        const from = pos, d = Math.abs(to - from), t0 = performance.now(), dur = d < .6 ? 320 + 520 * d : Math.min(1500, 560 + 330 * Math.pow(d, .8));
        const step = now => { const t = Math.min(1, (now - t0) / dur); if (t >= 1)
            gl = 0; setPos(from + (to - from) * easeIO(t)); if (t < 1)
            gl = requestAnimationFrame(step); };
        gl = requestAnimationFrame(step);
    }
    function dragP(p0, dx) { const k = Math.min(1, G.rp / G.rt), dX = G.sgn > 0 ? dx / Math.max(k, .05) : -dx / Math.max(1 - k, .05); return Math.max(0, Math.min(N - 1, pOfX(Math.max(-G.rt, Math.min(G.rt, Xof(p0) + dX))))); }
    function halt() { if (gl) {
        cancelAnimationFrame(gl);
        gl = 0;
    } }
    function settle() {
        if (held || dn || gl || performance.now() - wq < 200)
            return;
        let t = Math.round(pos);
        const d = pos - lastSettled;
        if (t === lastSettled && Math.abs(d) >= .12)
            t += Math.sign(d);
        t = Math.max(0, Math.min(N - 1, t));
        if (Math.abs(pos - t) > .003)
            glide(t);
    }
    let hinted = false;
    function go(i) { i = Math.max(0, Math.min(N - 1, i)); hinted = true; if (Math.abs(pos - i) > .003)
        glide(i); }
    let dn = null;
    const onPhone = e => { const r = $('body').getBoundingClientRect(); return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom; };
    const grabOnly = () => G && G.lm === 'track';
    const hit = $('hit');
    hit.addEventListener('pointermove', e => { if (dn)
        return; hit.style.cursor = grabOnly() ? (onPhone(e) ? 'grab' : 'pointer') : ''; });
    hit.addEventListener('pointerdown', e => {
        if (grabOnly() && !onPhone(e)) {
            dn = { x: e.clientX, t: performance.now(), moved: false, click: true, p0: pos, hx: [[e.clientX, performance.now()]] };
            return;
        }
        halt();
        dn = { x: e.clientX, t: performance.now(), moved: false, p0: pos, hx: [[e.clientX, performance.now()]] };
        hit.setPointerCapture(e.pointerId);
        hit.classList.add('drag');
    });
    hit.addEventListener('pointermove', e => {
        if (!dn || dn.click)
            return;
        if (Math.abs(e.clientX - dn.x) > 6)
            dn.moved = true;
        if (dn.moved && G) {
            const dx = e.clientX - dn.x;
            hinted = true;
            setPos(G.rt ? dragP(dn.p0, dx) : dn.p0 + G.sgn * dx / G.seg);
            dn.hx.push([e.clientX, performance.now()]);
            if (dn.hx.length > 6)
                dn.hx.shift();
        }
    });
    hit.addEventListener('pointerup', e => {
        if (!dn)
            return;
        hit.classList.remove('drag');
        const dx = e.clientX - dn.x, moved = dn.moved && !dn.click, hx = dn.hx, cl = dn.click;
        dn = null;
        if (cl && Math.abs(dx) > 6)
            return;
        if (!moved) {
            const sx = G ? G.sx + (G.dxp || 0) : 0;
            if (G && e.clientX < sx - 8)
                go(cur - 1);
            else if (G && e.clientX > sx + G.sw + 8)
                go(cur + 1);
            return;
        }
        const a = hx[0], b = hx[hx.length - 1], sg = G.sgn, v = (b[0] - a[0]) / Math.max(16, b[1] - a[1]);
        let t = G.rt ? Math.round(Math.max(pos - 1.5, Math.min(pos + 1.5, dragP(pos, v * 130)))) : Math.round(pos + sg * v * 240 / G.seg);
        if (t === lastSettled && (Math.abs(pos - lastSettled) >= .08 || Math.abs(v) > .3))
            t = lastSettled + (Math.abs(pos - lastSettled) >= .08 ? Math.sign(pos - lastSettled) : sg * Math.sign(v));
        go(t);
    });
    hit.addEventListener('pointercancel', () => { dn = null; hit.classList.remove('drag'); });
    $('stage').addEventListener('wheel', e => {
        if (Math.abs(e.deltaX) <= Math.abs(e.deltaY))
            return;
        e.preventDefault();
        wq = performance.now();
        halt();
        hinted = true;
        if (G)
            setPos(pos + e.deltaX / G.seg);
        clearTimeout(stT);
        stT = setTimeout(settle, 240);
    }, { passive: false });
    $('prev').onclick = () => go(cur - 1);
    $('next').onclick = () => go(cur === N - 1 ? 0 : cur + 1);
    let inView = true;
    addEventListener('keydown', e => {
        if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.defaultPrevented || !inView)
            return;
        const t = e.target;
        if (t && t.closest && (t.closest('input,textarea,select,[contenteditable],summary,details') || (t !== document.body && !t.closest('#tour'))))
            return;
        const inTour = t && t.closest && t.closest('#tour');
        const k = { ArrowRight: cur + 1, ArrowLeft: cur - 1, ...(inTour ? { Home: 0, End: N - 1 } : {}) }[e.key];
        if (k == null)
            return;
        e.preventDefault();
        go(k);
    });
    addEventListener('resize', geom);
    {
        let rq = 0;
        const again = () => { if (rq)
            return; rq = requestAnimationFrame(() => { rq = 0; geom(); }); };
        const ro = new ResizeObserver(again);
        ['top', 'chaps', 'barbox', 'stage'].forEach(id => ro.observe($(id)));
        if (document.fonts)
            document.fonts.ready.then(again);
        $('top').querySelector('img').addEventListener('load', again);
    }
    const DWELL = [4500, 21800, 13200, 5000, 5000, 17000, 13600, 18300, 9900, 6000], GAP = 1400;
    let playing = false, pT = 0, pAnim = null;
    const showLen = () => { let ms = 0; for (let i = 1; i < N; i++)
        ms += GAP + DWELL[i] * (gentle ? 1.5 : 1); const t = Math.round(ms / 5000) * 5; return t < 90 ? t + ' s' : Math.floor(t / 60) + ' min' + (t % 60 ? ' ' + t % 60 + ' s' : ''); };
    function placePlay() {
        const bb = $('barbox'), de = document.documentElement, o = $('stage').getBoundingClientRect();
        de.classList.remove('np');
        let r = bb.getBoundingClientRect();
        if (!r.width)
            return;
        if (r.left - o.left < 72) {
            de.classList.add('np');
            r = bb.getBoundingClientRect();
        }
        const b = $('play'), L = $('plen'), bx = Math.max(8, r.left - o.left - 64), by = r.top - o.top + r.height / 2 - 20;
        b.style.left = bx + 'px';
        b.style.top = by + 'px';
        L.textContent = showLen();
        if (Fl) {
            const c = $('chaps'), f = Fl.getBoundingClientRect();
            c.style.left = (f.left - o.left) + 'px';
            c.style.width = f.width + 'px';
            c.style.top = (f.top - o.top - 17) + 'px';
        }
        {
            const s = $('pausemo');
            s.style.left = Math.min(o.width - s.offsetWidth - 6, r.right - o.left + 12) + 'px';
            s.style.top = (r.top - o.top + r.height / 2 - s.offsetHeight / 2) + 'px';
        }
        const lw = L.offsetWidth;
        if (bx - lw - 10 >= 8) {
            L.style.left = (bx - lw - 10) + 'px';
            L.style.top = (by + 14) + 'px';
        }
        else {
            L.style.left = (bx + 20 - lw / 2) + 'px';
            L.style.top = (by - 17) + 'px';
        }
        setPlay(b.dataset.state);
    }
    function setPlay(st) { const b = $('play'); b.dataset.state = st; b.setAttribute('aria-label', (st === 'pause' ? 'Pause the day' : st === 'again' ? 'Play the day again' : 'Play the day') + ', ' + showLen()); }
    function ring(ms) { if (pAnim)
        pAnim.cancel(); pAnim = $('pring').animate([{ strokeDashoffset: 113.1 }, { strokeDashoffset: 0 }], { duration: ms, easing: 'linear', fill: 'forwards' }); }
    function ringOff() { if (pAnim) {
        pAnim.cancel();
        pAnim = null;
    } }
    const atStop = () => Math.round(pos);
    function playNext() {
        if (!playing)
            return;
        const i = atStop();
        if (i >= N - 1) {
            playing = false;
            ringOff();
            setPlay('again');
            return;
        }
        go(i + 1);
        const wait = GAP + DWELL[i + 1] * (gentle ? 1.5 : 1);
        ring(wait);
        pT = setTimeout(playNext, wait);
    }
    function startPlay() { playing = true; setPlay('pause'); hinted = true; if (atStop() >= N - 1) {
        go(0);
        const w = GAP + DWELL[0];
        ring(w);
        pT = setTimeout(playNext, w);
    }
    else
        playNext(); }
    function stopPlay() { if (!playing)
        return; playing = false; clearTimeout(pT); ringOff(); setPlay('play'); }
    $('play').addEventListener('click', e => { e.stopPropagation(); if (!playing && still)
        setStill(false); playing ? stopPlay() : startPlay(); });
    function motion() {
        if (quiet()) {
            stopPlay();
            runHold();
            ripStop();
            clearTimeout(starT);
            clearTimeout(hushT);
            phBack();
            document.body.classList.remove('hush', 'hush1', 'hush2');
        }
        else {
            runGo();
            if (arrivedAt === 6) {
                starGo();
                ripStart();
            }
        }
    }
    function setStill(v) {
        still = v;
        try {
            localStorage.setItem('swipe.still', v ? '1' : '0');
        }
        catch { }
        const b = $('pausemo');
        b.setAttribute('aria-pressed', v);
        b.querySelector('span').textContent = v ? 'Motion paused' : 'Pause motion';
        document.documentElement.classList.toggle('still', v);
        motion();
        document.dispatchEvent(new CustomEvent('nu:still', { detail: v }));
    }
    window.nuSetStill = setStill;
    window.nuStill = () => still;
    $('pausemo').addEventListener('click', e => { e.stopPropagation(); setStill(!still); });
    $('stage').addEventListener('pointerdown', e => { if (!e.target.closest('#play'))
        stopPlay(); }, { capture: true, passive: true });
    $('stage').addEventListener('touchstart', e => { if (!e.target.closest('#play'))
        stopPlay(); }, { capture: true, passive: true });
    $('stage').addEventListener('wheel', () => stopPlay(), { capture: true, passive: true });
    addEventListener('keydown', e => {
        const t = e.target;
        if (t && t.id === 'play')
            return;
        if (e.key === ' ' && t && t.closest && t.closest('#tour') && !t.closest('button,a')) {
            e.preventDefault();
            playing ? stopPlay() : startPlay();
            return;
        }
        if (t && t.closest && t.closest('#tour'))
            stopPlay();
    }, true);
    const park = v => { if (parked === v)
        return; parked = v; motion(); };
    document.addEventListener('visibilitychange', () => park(document.hidden || !inView));
    new IntersectionObserver(es => { inView = es[0].isIntersecting; park(document.hidden || !inView); }, { threshold: .15 }).observe($('tour'));
    drawChaps();
    drawBar();
    geom();
    paint();
    setW(cur, false);
    render();
    setStill(still);
    if (cur > 0)
        hinted = true;
    if (!gentle && 'IntersectionObserver' in window) {
        let nudged = false;
        const io = new IntersectionObserver(es => {
            if (nudged || !es[0].isIntersecting)
                return;
            nudged = true;
            io.disconnect();
            setTimeout(() => {
                if (still || hinted || gl || dn || held || !G || arrivedAt == null)
                    return;
                const p0 = pos, d = p0 >= N - 1 ? -.35 : .35, t0 = performance.now();
                const st = now => {
                    if (gl || dn || held) {
                        pos = p0;
                        slideTo();
                        return;
                    }
                    const e = now - t0, t = Math.min(1, e / 2900);
                    const io2 = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2, so = x => (1 - Math.cos(Math.PI * x)) / 2;
                    pos = p0 + d * (e < 900 ? so(e / 900) : 1 - io2(Math.min(1, (e - 900) / 2000)));
                    slideTo();
                    if (t < 1)
                        requestAnimationFrame(st);
                    else {
                        pos = p0;
                        slideTo();
                    }
                };
                requestAnimationFrame(st);
            }, 900);
        }, { threshold: .6 });
        io.observe($('tour'));
    }
})();
(() => {
    'use strict';
    const RM = matchMedia('(prefers-reduced-motion: reduce)');
    const isStill = () => !!(window.nuStill && window.nuStill());
    document.querySelectorAll('.lookup').forEach(sec => {
        const f = [...sec.querySelectorAll('.vid img')], b = sec.querySelector('.pmo');
        if (f.length < 2)
            return;
        let seen = false, tm = 0;
        const label = () => { if (!b)
            return; const s = isStill(); b.setAttribute('aria-pressed', String(s)); b.setAttribute('aria-label', s ? 'Resume motion' : 'Pause motion'); b.querySelector('span').textContent = s ? 'Motion paused' : 'Pause motion'; };
        if (b) {
            if (window.nuSetStill)
                b.addEventListener('click', () => window.nuSetStill(!isStill()));
            else
                b.hidden = true;
        }
        const run = () => !isStill() && !RM.matches && !document.hidden && seen;
        const step = () => {
            clearTimeout(tm);
            if (!run())
                return;
            const i = f.findIndex(x => x.classList.contains('on')), j = (i + 1) % f.length, n = f[j];
            if (!n.complete || !n.naturalWidth) {
                tm = setTimeout(step, 500);
                return;
            }
            f[i].classList.remove('on');
            n.classList.add('on');
            tm = setTimeout(step, j === f.length - 1 ? 6000 : 3400);
        };
        const kick = () => { clearTimeout(tm); if (run())
            tm = setTimeout(step, 3400); };
        document.addEventListener('nu:still', () => { label(); kick(); });
        document.addEventListener('visibilitychange', kick);
        new IntersectionObserver(es => { seen = es[0].isIntersecting; if (seen)
            f.forEach(x => { if (x.dataset.srcset) {
                x.srcset = x.dataset.srcset;
                x.src = x.dataset.src;
                delete x.dataset.srcset;
            } }); kick(); }, { threshold: .1 }).observe(sec);
        label();
    });
})();
