(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var el = function (tag, cls, txt) { var n = document.createElement(tag); if (cls) n.className = cls; if (txt != null) n.textContent = txt; return n; };
  var wide = matchMedia('(min-width:1200px)');
  var still = matchMedia('(prefers-reduced-motion:reduce)');
  var lang = 'ru', cur = 'walnut', type = 'all', ref = null;
  try { if (localStorage.getItem('isola-lang') === 'uz') lang = 'uz'; } catch (e) {}
  var t = function (k) { return T[lang][k]; };
  var byId = function (id) { return PROJECTS.filter(function (p) { return p.id === id; })[0]; };
  var postUrl = function (n) { return 'https://t.me/isola_uz/' + n; };

  /* russian copy lives in the markup, keep it as the ru dictionary */
  $$('[data-i]').forEach(function (n) { T.ru[n.dataset.i] = n.textContent; });
  $$('[data-ia]').forEach(function (n) { var a = n.dataset.ia.split(':'); T.ru[a[1]] = n.getAttribute(a[0]); });

  /* ---------- Telegram ---------- */
  function tg() { var w = window.Telegram && Telegram.WebApp; return w && (w.initData || (w.platform && w.platform !== 'unknown')) ? w : null; }
  function openTg(url) {
    var w = tg();
    if (w && w.openTelegramLink) { try { w.openTelegramLink(url); return; } catch (e) {} }
    window.open(url, '_blank', 'noopener');
  }
  function initTg() {
    var w = tg(); if (!w) return;
    try { w.ready(); w.expand(); } catch (e) {}
    try { w.setHeaderColor('#E9ECEB'); w.setBackgroundColor('#E9ECEB'); } catch (e) {}
    try { if (w.disableVerticalSwipes) w.disableVerticalSwipes(); } catch (e) {}
    document.documentElement.classList.add('in-tg');
  }
  var tgs = $('script[src*="telegram-web-app"]');
  if (window.Telegram) initTg(); else if (tgs) tgs.addEventListener('load', initTg);
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-tg]');
    if (a && tg()) { e.preventDefault(); openTg(a.href); }
  });

  /* ---------- wall ---------- */
  var wall = $('#wall');
  PROJECTS.forEach(function (p) {
    var f = el('article', 'front'); f.id = 'p-' + p.id; f.dataset.t = p.t;
    var h = el('h3'), b = el('button', 'plank'); b.type = 'button'; b.setAttribute('aria-controls', 'b-' + p.id);
    var im = el('img'); im.src = 'img/' + p.id + '-s.webp'; im.alt = ''; im.width = 180; im.height = 360;
    var face = el('span', 'face'); face.appendChild(el('span', 'name')); face.appendChild(el('span', 'pull'));
    b.appendChild(im); b.appendChild(face); h.appendChild(b); f.appendChild(h);
    b.addEventListener('click', function () { open(p.id, true); });

    var body = el('div', 'body'); body.id = 'b-' + p.id; body.tabIndex = -1; body.setAttribute('role', 'group');
    var g = el('div', 'gal' + (p.s.length === 1 ? ' one' : '')), tr = el('div', 'track'); if (p.s.length > 1) tr.tabIndex = 0;
    p.s.forEach(function (s, i) {
      var ph = el('img'); ph.dataset.src = 'img/' + p.id + '-' + (i + 1) + '.webp'; ph.width = s[0]; ph.height = s[1]; ph.decoding = 'async';
      tr.appendChild(ph);
    });
    g.appendChild(tr);
    if (p.s.length > 1) {
      var nav = el('div', 'nav'), pv = el('button', 'pv'), nx = el('button', 'nx'), c = el('span', 'cnt');
      pv.type = nx.type = 'button';
      [pv, nx].forEach(function (x) { x.innerHTML = '<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M12.5 4 6.5 10l6 6" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>'; });
      nav.appendChild(c); nav.appendChild(pv); nav.appendChild(nx); g.appendChild(nav);
      var ims = $$('img', tr);
      var at = function () {
        if (tr.scrollLeft + tr.clientWidth >= tr.scrollWidth - 4) return ims.length - 1;
        var k = 0; ims.forEach(function (m, i) { if (m.offsetLeft - tr.scrollLeft < 40) k = i; }); return k;
      };
      var goal = null, timer;
      var paint = function () {
        var i = goal == null ? at() : goal; c.textContent = (i + 1) + ' / ' + ims.length;
        pv.disabled = i === 0; nx.disabled = i === ims.length - 1;
      };
      var go = function (d) {
        goal = Math.max(0, Math.min(ims.length - 1, (goal == null ? at() : goal) + d));
        tr.scrollTo({ left: ims[goal].offsetLeft, behavior: still.matches ? 'auto' : 'smooth' }); paint();
        clearTimeout(timer); timer = setTimeout(function () { goal = null; }, 700);
      };
      pv.onclick = function () { go(-1); }; nx.onclick = function () { go(1); };
      tr.addEventListener('scroll', paint, { passive: true });
      ['pointerdown', 'wheel', 'touchstart'].forEach(function (ev) { tr.addEventListener(ev, function () { goal = null; }, { passive: true }); });
      f._paint = paint;
    }
    body.appendChild(g);
    var info = el('div', 'info');
    info.appendChild(el('p', 'big-name')); info.appendChild(el('p', 'desc'));
    var row = el('div', 'acts'), like = el('button', 'btn like'), a = el('a', 'plink'); like.type = 'button';
    a.href = postUrl(p.post); a.target = '_blank'; a.rel = 'noopener'; a.dataset.tg = '';
    like.onclick = function () { setRef(p.id); $('#brief').scrollIntoView({ behavior: still.matches ? 'auto' : 'smooth' }); };
    row.appendChild(like); row.appendChild(a); row.appendChild(el('span', 'date')); info.appendChild(row);
    body.appendChild(info); f.appendChild(body); wall.appendChild(f);
  });

  function load(f) { $$('.track img', f).forEach(function (m) { if (!m.src) m.src = m.dataset.src; }); }
  function paintWall() {
    PROJECTS.forEach(function (p) {
      var f = $('#p-' + p.id), on = p.id === cur, b = $('.plank', f);
      f.hidden = type !== 'all' && p.t !== type;
      f.classList.toggle('open', on);
      b.setAttribute('aria-expanded', on); b.tabIndex = on && wide.matches ? -1 : 0;
      if (on) load(f);
      if (on && f._paint) f._paint();
    });
  }
  function open(id, byUser) {
    var f = $('#p-' + id), b = $('.plank', f), was = cur;
    if (!wide.matches && id === cur) { cur = null; paintWall(); return; }
    var y = b.getBoundingClientRect().top;
    cur = id; paintWall();
    if (!wide.matches && was && byUser) {
      /* closing the front above must not move the one under the finger */
      window.scrollBy({ top: b.getBoundingClientRect().top - y, behavior: 'instant' });
    }
    if (wide.matches && byUser) $('.body', f).focus({ preventScroll: true });
    if (byUser) $('#live').textContent = byId(id)[lang][0];
  }
  function show(id) {
    if (type !== 'all' && byId(id).t !== type) { type = 'all'; paintFilter(); }
    if (cur !== id) open(id, false);
    var f = $('#p-' + id);
    (wide.matches ? $('.work') : f).scrollIntoView({ behavior: still.matches ? 'auto' : 'smooth', block: 'start' });
    $('#live').textContent = byId(id)[lang][0];
    setTimeout(function () { (wide.matches ? $('.body', f) : $('.plank', f)).focus({ preventScroll: true }); }, 50);
  }
  wide.addEventListener('change', function () { if (wide.matches && !cur) cur = visible()[0].id; paintWall(); });
  function visible() { return PROJECTS.filter(function (p) { return type === 'all' || p.t === type; }); }

  function paintFilter() {
    var box = $('#filter');
    if (!box.children.length) [{ id: 'all' }].concat(TYPES).forEach(function (o) {
      var b = el('button'); b.type = 'button'; b.dataset.t = o.id;
      if (o.id !== 'all') b.appendChild(el('i'));
      b.appendChild(el('span'));
      b.onclick = function () {
        type = o.id; var v = visible();
        if (!v.some(function (p) { return p.id === cur; })) cur = v[0].id;
        if (type !== 'all') v.forEach(function (p) { $('#p-' + p.id + ' .plank img').src = 'img/' + p.id + '-1.webp'; });
        paintFilter(); paintWall(); $('#live').textContent = t('found') + v.length;
      };
      box.appendChild(b);
    });
    $$('button', box).forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.t === type);
      var o = TYPES.filter(function (x) { return x.id === b.dataset.t; })[0];
      $('span', b).textContent = o ? o[lang] : t('all');
    });
  }

  /* ---------- brief ---------- */
  Object.keys(OPTS).forEach(function (name) {
    var box = $('.opts[data-name="' + name + '"]');
    OPTS[name].forEach(function (o) {
      var l = el('label', 'opt'), i = el('input'); i.type = box.dataset.kind; i.name = name; i.value = o[0];
      l.appendChild(i); l.appendChild(el('span')); box.appendChild(l);
    });
  });
  function picked(name) {
    return $$('input[name="' + name + '"]:checked').map(function (i) {
      var o = OPTS[name].filter(function (x) { return x[0] === i.value; })[0]; return lang === 'uz' ? o[2] : o[1];
    });
  }
  function lower(s) { return s.charAt(0).toLowerCase() + s.slice(1); }
  function list(a) { return a.map(function (s, i) { return i ? lower(s) : s; }).join(', '); }
  function rows() {
    var v = function (id) { return $('#' + id).value.trim(); };
    var area = v('area');
    return [
      ['rType', list(picked('type'))], ['rNeed', list(picked('need'))],
      ['rArea', area ? area + (/^[\d\s.,]+$/.test(area) ? t('unit') : '') : ''],
      ['rStage', list(picked('stage'))], ['rTime', list(picked('time'))], ['rPlace', v('place')],
      ['rRef', ref ? byId(ref)[lang][0] : ''], ['rName', v('who')], ['rNote', v('note')]
    ];
  }
  function message() {
    var out = [t('hello'), ''];
    rows().forEach(function (r) {
      if (!r[1]) return;
      out.push(t(r[0]) + ': ' + r[1] + (r[0] === 'rRef' ? ', ' + postUrl(byId(ref).post) : ''));
    });
    var st = $('input[name="stage"]:checked');
    if (st && (st.value === 'draw' || st.value === 'design')) out.push('', t('files'));
    return out.join('\n');
  }
  function paintSheet() {
    var tb = $('#sheet'); tb.textContent = '';
    rows().forEach(function (r) {
      if (r[0] === 'rRef' && !r[1]) return;
      var tr = el('tr'), th = el('th', '', t(r[0])), td = el('td', r[1] ? '' : 'none', r[1] || t('empty')); th.scope = 'row';
      if (r[0] === 'rRef') {
        var x = el('button', 'drop'); x.type = 'button'; x.setAttribute('aria-label', t('drop'));
        x.innerHTML = '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15" stroke="currentColor" stroke-width="1.6"/></svg>';
        x.onclick = function () { setRef(null); }; td.appendChild(x);
      }
      tr.appendChild(th); tr.appendChild(td); tb.appendChild(tr);
    });
  }
  function setRef(id) { ref = id; paintSheet(); }
  function err(id, msg) { var e = $('#' + id + ' .err'); e.textContent = msg || ''; e.hidden = !msg; }
  function valid() {
    var a = picked('type').length, b = picked('need').length;
    err('f-type', a ? '' : t('errType')); err('f-need', b ? '' : t('errNeed'));
    var bad = !a ? 'f-type' : !b ? 'f-need' : null;
    if (bad) { $('#' + bad).scrollIntoView({ block: 'center', behavior: still.matches ? 'auto' : 'smooth' }); $('#' + bad + ' input').focus({ preventScroll: true }); }
    return !bad;
  }
  $('#form').addEventListener('input', function () {
    paintSheet();
    if (picked('type').length) err('f-type'); if (picked('need').length) err('f-need');
  });
  $('#form').addEventListener('submit', function (e) { e.preventDefault(); });
  $('#send').onclick = function () { if (valid()) openTg('https://t.me/isolauz?text=' + encodeURIComponent(message())); };
  $('#copy').onclick = function () {
    if (!valid()) return;
    var b = this, m = message();
    var done = function (ok) { b.textContent = t(ok ? 'copied' : 'copyFail'); $('#live').textContent = b.textContent; setTimeout(function () { b.textContent = t('copy'); }, ok ? 1800 : 4000); };
    var old = function () {
      var a = el('textarea'); a.value = m; a.style.cssText = 'position:fixed;opacity:0;top:0'; document.body.appendChild(a); a.select();
      var ok = false; try { ok = document.execCommand('copy'); } catch (e) {} a.remove(); done(ok);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(m).then(function () { done(true); }, old); else old();
  };

  /* ---------- text ---------- */
  function paintText() {
    document.documentElement.lang = lang; document.title = t('title');
    $$('[data-i]').forEach(function (n) { n.textContent = t(n.dataset.i); });
    $$('[data-ia]').forEach(function (n) { var a = n.dataset.ia.split(':'); n.setAttribute(a[0], t(a[1])); });
    $$('[data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.lang === lang); });
    PROJECTS.forEach(function (p) {
      var f = $('#p-' + p.id), d = p[lang];
      $('.name', f).textContent = d[0]; $('.big-name', f).textContent = d[0]; $('.desc', f).textContent = d[1]; $('.date', f).textContent = d[2];
      $('.like', f).textContent = t('like'); $('.plink', f).textContent = t('post'); $('.body', f).setAttribute('aria-label', d[0]);
      $$('.track img', f).forEach(function (m, i) { m.alt = d[0] + ', ' + t('photo') + ' ' + (i + 1); });
      var tr = $('.track', f); if (tr.tabIndex === 0) { tr.setAttribute('role', 'group'); tr.setAttribute('aria-label', d[0] + ', ' + t('photo')); }
      if ($('.pv', f)) { $('.pv', f).setAttribute('aria-label', t('prev')); $('.nx', f).setAttribute('aria-label', t('next')); }
    });
    var cl = $('#clients'); cl.textContent = '';
    CLIENTS.forEach(function (c) {
      var li = el('li'), n;
      if (c.p) { n = el('button'); n.type = 'button'; n.onclick = function () { show(c.p); }; var th = el('img'); th.src = 'img/' + c.p + '-s.webp'; th.alt = ''; th.loading = 'lazy'; th.width = 180; th.height = 360; n.appendChild(th); }
      else { n = el('a'); n.href = postUrl(c.post); n.target = '_blank'; n.rel = 'noopener'; n.dataset.tg = ''; }
      n.appendChild(el('b', '', c.n)); n.appendChild(el('span', '', c[lang])); if (!c.p) n.appendChild(el('em', '', t('post')));
      li.appendChild(n); cl.appendChild(li);
    });
    var bd = $('#boards'); bd.textContent = '';
    BOARDS.forEach(function (m) {
      var a = el('a', m.f); a.href = postUrl(m.post); a.target = '_blank'; a.rel = 'noopener'; a.dataset.tg = ''; a.style.setProperty('--g', m.g);
      var i = el('img'); i.loading = 'lazy'; i.width = m.w; i.height = m.h; i.src = 'img/' + m.f + '.webp'; i.alt = m[lang][0] + ': ' + lower(m[lang][1]);
      a.appendChild(i); a.appendChild(el('b', '', m[lang][0])); a.appendChild(el('span', '', m[lang][1])); bd.appendChild(a);
    });
    var st = $('#steps'); st.textContent = '';
    STEPS[lang].forEach(function (s) { var li = el('li'); li.appendChild(el('h3', '', s[0])); li.appendChild(el('p', '', s[1])); st.appendChild(li); });
    Object.keys(OPTS).forEach(function (k) { $$('.opts[data-name="' + k + '"] .opt span').forEach(function (s, i) { s.textContent = OPTS[k][i][lang === 'uz' ? 2 : 1]; }); });
    $$('.err').forEach(function (e) { e.hidden = true; });
    paintFilter(); paintSheet();
  }
  $$('[data-lang]').forEach(function (b) { b.onclick = function () { lang = b.dataset.lang; try { localStorage.setItem('isola-lang', lang); } catch (e) {} paintText(); }; });
  paintText(); paintWall();
})();
