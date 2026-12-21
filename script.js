/* Aerospace × Motorsport portfolio — vanilla JS, no build step */
{
  /* All content (projects, showroom, certifications, languages, cursus)
     lives in content.js. You should not need to edit this file. */
  const C = window.CONTENT || {};
  const PROJECTS = C.projects || [];

  /* ---------- helpers ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = s => esc(s).replace(/\[([^\]]*)\]/g, '<span class="ph">[$1]</span>');
  const t = o => typeof o === 'string' ? fmt(o) : `<span lang="en">${fmt(o.en)}</span><span lang="fr">${fmt(o.fr)}</span>`;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const STATUS = {
    planned: { cls: '', en: 'Planned', fr: 'Prévu' },
    live: { cls: 'status--live', en: 'In progress', fr: 'En cours' },
    done: { cls: 'status--done', en: 'Mission complete', fr: 'Mission accomplie' }
  };

  /* ---------- language ---------- */
  const root = document.documentElement;
  let lang = null;
  try { lang = localStorage.getItem('lang'); } catch (e) {}
  lang = lang || ((navigator.language || '').startsWith('fr') ? 'fr' : 'en');
  const setLang = l => {
    lang = l; root.lang = l;
    $('[data-cur]').textContent = l.toUpperCase();
    $('[data-alt]').textContent = l === 'en' ? 'FR' : 'EN';
    try { localStorage.setItem('lang', l); } catch (e) {}
  };
  setLang(lang);
  $('#langBtn').addEventListener('click', () => setLang(lang === 'en' ? 'fr' : 'en'));

  /* ---------- nav ---------- */
  const nav = $('#nav'), burger = $('#burger'), links = $('#navLinks');
  const onScroll = () => nav.classList.toggle('scrolled', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const closeMenu = () => { links.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); };
  burger.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
  });
  $$('a', links).forEach(a => a.addEventListener('click', closeMenu));
  const navObs = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) $$('a', links).forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => navObs.observe(s));

  /* ---------- missions ---------- */
  const list = $('#missionList');
  if (!PROJECTS.length) {
    list.innerHTML = `<p class="missions__empty">${t({ en: 'First mission in preparation.', fr: 'Première mission en préparation.' })}</p>`;
  }
  const mediaCount = i => {
    const n = (C.showroom || []).filter(it => it.src && it.mission === i + 1 && it.type !== 'link').length;
    return n ? ` · ${n} ${t({ en: n > 1 ? 'photos & videos' : 'photo/video', fr: n > 1 ? 'photos et vidéos' : 'photo/vidéo' })}` : '';
  };
  PROJECTS.forEach((p, i) => {
    const n = String(i + 1).padStart(2, '0');
    const st = STATUS[p.status] || STATUS.planned;
    const el = document.createElement('article');
    el.className = 'mission reveal';
    el.innerHTML = `
      <div class="mission__media">
        ${p.image ? `<img src="${esc(p.image)}" alt="" loading="lazy">` : ''}
        <span class="mission__no" aria-hidden="true">${n}</span>
      </div>
      <div class="mission__body">
        <div class="mission__meta">
          <span>${t({ en: 'Mission', fr: 'Mission' })} ${n}</span>
          <span>${esc(p.domain)}</span>
          <span>${t(p.cat)}</span>
          <span class="status ${st.cls}">${t(st)}</span>
        </div>
        <h3 class="mission__title">${t(p.title)}</h3>
        <p class="mission__outcome">${t(p.outcome)}</p>
        <div class="readout">${p.readout.map(r => `<div><span>${t(r.k)}</span><b>${t(r.v)}</b></div>`).join('')}</div>
        <div class="chips">${p.stack.map(s => `<span class="chip">${fmt(s)}</span>`).join('')}</div>
        <button class="btn btn--red mission__cta" type="button" data-open="${i}">${t({ en: 'Case study', fr: 'Étude de cas' })}${mediaCount(i)} <span aria-hidden="true">→</span></button>
      </div>`;
    list.appendChild(el);
  });

  /* ---------- proof button: real link, or a "proof to add" placeholder ---------- */
  const isFile = h => !/^https?:/i.test(h);
  function proofBtn(href, label, cls = 'btn btn--ghost btn--sm') {
    if (!href) return `<span class="${cls} btn--todo">${t(label)} · ${t({ en: 'proof to add', fr: 'preuve à ajouter' })}</span>`;
    const icon = isFile(href) ? '↓' : '↗';
    return `<a class="${cls}" href="${esc(href)}" target="_blank" rel="noopener">${t(label)} ${icon}</a>`;
  }
  const emptyLine = () => `<p class="missions__empty">${t({ en: 'Coming soon.', fr: 'Bientôt.' })}</p>`;

  /* ---------- showroom wall ---------- */
  const wall = $('#wall'), SHOW = C.showroom || [];
  const TYPE = { image: { en: 'Photo', fr: 'Photo' }, video: { en: 'Video', fr: 'Vidéo' }, link: { en: 'Link', fr: 'Lien' } };
  if (!SHOW.length) wall.innerHTML = emptyLine();
  SHOW.forEach((it, i) => {
    const el = document.createElement(it.src ? (it.type === 'link' ? 'a' : 'button') : 'div');
    el.className = 'tile reveal' + (it.src ? '' : ' tile--empty');
    if (it.src && it.type === 'link') { el.href = it.src; el.target = '_blank'; el.rel = 'noopener'; }
    if (it.src && it.type !== 'link') { el.type = 'button'; el.dataset.show = i; }
    let media = '';
    if (!it.src) media = `<span class="tile__drop">${t({ en: 'Drop file in', fr: 'Déposer le fichier dans' })}<br><code>assets/projects/</code></span>`;
    else if (it.type === 'image') media = `<img src="${esc(it.src)}" alt="" loading="lazy">`;
    else if (it.type === 'video') media = `<video src="${esc(it.src)}" muted loop playsinline preload="metadata"></video><span class="tile__play" aria-hidden="true">▶</span>`;
    else media = `<span class="tile__drop tile__drop--link">↗</span>`;
    el.innerHTML = `
      <div class="tile__media">${media}</div>
      <div class="tile__cap">
        <span class="tile__meta">${t(TYPE[it.type] || TYPE.image)}${it.mission ? ` · ${t({ en: 'Mission', fr: 'Mission' })} ${String(it.mission).padStart(2, '0')}` : ''}</span>
        <b>${t(it.title)}</b>
        ${it.caption ? `<span>${t(it.caption)}</span>` : ''}
      </div>`;
    if (it.type === 'video' && it.src && !reduce) {
      el.addEventListener('mouseenter', () => $('video', el).play().catch(() => {}));
      el.addEventListener('mouseleave', () => $('video', el).pause());
    }
    wall.appendChild(el);
  });

  /* ---------- certifications ---------- */
  const CSTAT = {
    obtained: { cls: 'status--done', en: 'Obtained', fr: 'Obtenue' },
    'in-progress': { cls: 'status--live', en: 'In progress', fr: 'En cours' },
    planned: { cls: '', en: 'Planned', fr: 'Prévue' }
  };
  const certList = $('#certList'), CERTS = C.certifications || [];
  certList.innerHTML = CERTS.length ? CERTS.map((c, i) => {
    const st = CSTAT[c.status] || CSTAT.planned;
    return `<article class="cert reveal">
      <div class="cert__top"><span class="code">CERT-${String(i + 1).padStart(2, '0')}</span><span class="status ${st.cls}">${t(st)}</span></div>
      <h3 class="cert__t">${t(c.title)}</h3>
      <p class="cert__by">${t(c.issuer)}${c.date ? ` · ${fmt(c.date)}` : ''}</p>
      ${c.score ? `<p class="cert__score">${t(c.score)}</p>` : ''}
      <div class="cert__links">
        ${proofBtn(c.file, { en: 'Certificate', fr: 'Certificat' })}
        ${c.verify ? proofBtn(c.verify, { en: 'Verify', fr: 'Vérifier' }) : ''}
      </div>
    </article>`;
  }).join('') : emptyLine();

  /* ---------- languages (CEFR bar) ---------- */
  const CEFR = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const langList = $('#langList'), LANGS = C.languages || [];
  langList.innerHTML = LANGS.length ? LANGS.map(l => {
    const raw = String(l.level || '').replace(/[\[\]]/g, '').toUpperCase();
    const native = raw === 'NATIVE';
    const k = native ? 6 : CEFR.indexOf(raw) + 1;
    const label = native ? t({ en: 'Native', fr: 'Natif' }) : fmt(l.level || '[…]');
    return `<div class="lang-row reveal">
      <h3 class="lang-row__n">${t(l.name)}</h3>
      <div class="cefr" role="img" aria-label="${esc(native ? 'native' : raw || 'not set')}">
        ${CEFR.map((c, j) => `<i class="${k > j ? 'on' : ''}${k ? '' : ' unset'}">${c}</i>`).join('')}
      </div>
      <b class="lang-row__lvl">${label}</b>
      <p class="lang-row__note">${l.note ? t(l.note) : ''}</p>
      <div class="lang-row__proof">${l.proof ? proofBtn(l.proof, { en: 'Proof', fr: 'Preuve' }) : ''}</div>
    </div>`;
  }).join('') : emptyLine();

  /* ---------- cursus (season calendar) ---------- */
  const cursusList = $('#cursusList'), CUR = C.cursus || [];
  const CCLS = { done: 'cal--done', live: 'cal--live', next: '' };
  cursusList.innerHTML = CUR.map((c, i) => `
    <li class="cal ${CCLS[c.status] || ''}">
      <span class="cal__rd">R${String(i + 1).padStart(2, '0')}</span>
      <span class="cal__yr">${fmt(c.years)}</span>
      <span class="cal__t"><b>${t(c.title)}</b><span class="cal__s">${t(c.school || '')}</span>${c.details ? `<span class="cal__d">${t(c.details)}</span>` : ''}</span>
      <span class="cal__p">${c.proof ? proofBtn(c.proof, { en: 'Diploma', fr: 'Diplôme' }) : ''}</span>
    </li>`).join('');

  /* ---------- case-study modal (4 sectors) ---------- */
  const modal = $('#modal'), mBody = $('#mBody');
  let lastFocus = null;
  const SECT = [
    ['brief', { en: 'Sector 1', fr: 'Secteur 1' }, { en: 'Brief', fr: 'Besoin' }],
    ['method', { en: 'Sector 2', fr: 'Secteur 2' }, { en: 'Method', fr: 'Méthode' }],
    ['results', { en: 'Sector 3', fr: 'Secteur 3' }, { en: 'Results', fr: 'Résultats' }],
    ['next', { en: 'Pit wall', fr: 'Stand' }, { en: 'Next lap', fr: 'Tour suivant' }]
  ];
  /* all showroom photos/videos of one mission, shown inside its case study */
  const mediaOf = i => SHOW.filter(it => it.src && it.mission === i + 1 && it.type !== 'link');
  const gallery = i => {
    const items = mediaOf(i);
    if (!items.length) return '';
    return `<div class="sector sector--gallery"><div class="sector__k">${t({ en: 'Photos & videos', fr: 'Photos et vidéos' })}<i></i></div>
      <div class="m-gallery">${items.map(it => `<figure>${it.type === 'video'
        ? `<video src="${esc(it.src)}#t=0.5" controls muted playsinline preload="metadata"></video>`
        : `<img src="${esc(it.src)}" alt="" loading="lazy">`}<figcaption>${t(it.title)}</figcaption></figure>`).join('')}</div></div>`;
  };
  const openModal = i => {
    const p = PROJECTS[i], n = String(i + 1).padStart(2, '0');
    mBody.innerHTML = `
      <p class="m-meta">${t({ en: 'Mission', fr: 'Mission' })} ${n} · ${esc(p.domain)} · ${t(p.cat)}</p>
      <h2 class="m-title" id="mTitle">${t(p.title)}</h2>
      <p class="mission__outcome">${t(p.outcome)}</p>
      ${p.image ? `<img class="m-img" src="${esc(p.image)}" alt="">` : ''}
      <div class="readout">${p.readout.map(r => `<div><span>${t(r.k)}</span><b>${t(r.v)}</b></div>`).join('')}</div>
      ${SECT.map(([k, a, b]) => `<div class="sector"><div class="sector__k">${t(a)}<br>${t(b)}<i></i></div><p>${t(p.sectors[k])}</p></div>`).join('')}
      <div class="sector"><div class="sector__k">${t({ en: 'Files', fr: 'Fichiers' })}<i></i></div>
        <div class="m-links">${(p.links || []).map(l => proofBtn(l.href, l.label)).join('')}</div></div>
      ${gallery(i)}`;
    lastFocus = document.activeElement;
    modal.hidden = false; document.body.classList.add('locked');
    $('#mClose').focus();
  };
  const closeModal = () => {
    modal.hidden = true; document.body.classList.remove('locked');
    if (lastFocus) lastFocus.focus();
  };
  list.addEventListener('click', e => { const b = e.target.closest('[data-open]'); if (b) openModal(+b.dataset.open); });
  const openShow = i => {
    const it = SHOW[i];
    mBody.innerHTML = `
      <p class="m-meta">Showroom${it.mission ? ` · ${t({ en: 'Mission', fr: 'Mission' })} ${String(it.mission).padStart(2, '0')}` : ''}</p>
      <h2 class="m-title" id="mTitle">${t(it.title)}</h2>
      ${it.caption ? `<p class="mission__outcome">${t(it.caption)}</p>` : ''}
      ${it.type === 'video' ? `<video class="m-img" src="${esc(it.src)}" controls autoplay muted loop playsinline></video>` : `<img class="m-img" src="${esc(it.src)}" alt="">`}
      ${it.mission && PROJECTS[it.mission - 1] ? `<button class="btn btn--red btn--sm" type="button" data-goto="${it.mission - 1}">${t({ en: 'Open the case study', fr: 'Ouvrir l\'étude de cas' })} →</button>` : ''}`;
    lastFocus = document.activeElement;
    modal.hidden = false; document.body.classList.add('locked');
    $('#mClose').focus();
  };
  wall.addEventListener('click', e => { const b = e.target.closest('[data-show]'); if (b) openShow(+b.dataset.show); });
  mBody.addEventListener('click', e => { const b = e.target.closest('[data-goto]'); if (b) { const f = lastFocus; openModal(+b.dataset.goto); lastFocus = f; } });
  $('#mClose').addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) closeModal(); });

  /* ---------- rev lights (skill level 0..10) ---------- */
  const revColor = k => k < 3 ? 'var(--green)' : k < 7 ? 'var(--red)' : 'var(--blue)';
  $$('.rev').forEach(r => {
    const raw = r.dataset.level, lvl = raw === '' || raw == null ? null : Math.max(0, Math.min(10, +raw));
    r.innerHTML = Array.from({ length: 10 }, (_, k) => `<i style="--c:${revColor(k)}"></i>`).join('');
    r.setAttribute('role', 'img');
    r.setAttribute('aria-label', lvl == null ? 'level not set' : `level ${lvl} of 10`);
    if (lvl == null) { r.classList.add('unset'); return; }
    r.dataset.target = lvl;
  });
  const lightRev = r => {
    const lvl = +r.dataset.target, leds = $$('i', r);
    leds.forEach((l, k) => setTimeout(() => l.classList.toggle('on', k < lvl), reduce ? 0 : k * 70));
  };

  /* ---------- stat counters ---------- */
  const AUTO = {
    missions: PROJECTS.filter(p => p.status === 'done').length,
    certifications: (C.certifications || []).filter(c => c.status === 'obtained').length,
    languages: (C.languages || []).filter(l => !/^\[.*\]$/.test(typeof l.name === 'string' ? l.name : l.name.en)).length
  };
  $$('.stat__n').forEach(s => {
    if (s.dataset.from) { s.dataset.count = AUTO[s.dataset.from] || 0; s.textContent = '0'; return; }
    if (s.dataset.count === '') s.innerHTML = '<span class="ph">[x]</span>';
  });
  const countUp = s => {
    const end = +s.dataset.count; if (!end || reduce) { if (s.dataset.count !== '') s.textContent = end; return; }
    const t0 = performance.now(), dur = 1200;
    const step = now => {
      const k = Math.min(1, (now - t0) / dur);
      s.textContent = Math.round(end * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  /* ---------- start lights ---------- */
  const lights = $$('#lights span'), msg = $('#lightsMsg');
  let lightsDone = false;
  const startSequence = () => {
    if (lightsDone) return; lightsDone = true;
    if (reduce) { msg.classList.add('show'); return; }
    lights.forEach((l, k) => setTimeout(() => l.classList.add('on'), 500 + k * 600));
    setTimeout(() => { lights.forEach(l => l.classList.remove('on')); msg.classList.add('show'); }, 500 + 5 * 600 + 700);
  };

  /* ---------- reveal on scroll ---------- */
  $$('.stat, .spec__group, .dom, .profile__text, .calendar, .quote__t, .contact__title').forEach(el => el.classList.add('reveal'));
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    el.classList.add('in');
    $$('.rev[data-target]', el).forEach(lightRev);
    if (el.classList.contains('stat')) countUp($('.stat__n', el));
    if (el.id === 'lights') startSequence();
    io.unobserve(el);
  }), { threshold: .25 });
  $$('.reveal').forEach(el => io.observe(el));
  io.observe($('#lights'));

  /* ---------- copy email ---------- */
  $('#copyBtn').addEventListener('click', async () => {
    const mail = $('#mail').textContent.trim(), out = $('#copyMsg');
    try { await navigator.clipboard.writeText(mail); out.textContent = lang === 'fr' ? 'Copié ✓' : 'Copied ✓'; }
    catch (e) { out.textContent = mail; }
    setTimeout(() => { out.textContent = ''; }, 2200);
  });

  $('#year').textContent = new Date().getFullYear();

  /* ---------- hero telemetry (illustrative, loops every 60 s) ---------- */
  const tClock = $('#tClock'), tSpeed = $('#tSpeed'), tAlt = $('#tAlt'), tG = $('#tG'), tThr = $('#tThr');
  const t0 = performance.now();
  const pad = n => String(n).padStart(2, '0');
  const tick = () => {
    const s = (performance.now() - t0) / 1000, c = s % 60;
    tClock.textContent = `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(Math.floor(s) % 60)}`;
    const v = 340 * (1 - Math.exp(-c / 9)) + 6 * Math.sin(s * 1.7);
    tSpeed.textContent = Math.max(0, Math.round(v));
    tAlt.textContent = (0.012 * c * c).toFixed(1);
    tG.textContent = (1 + 2.6 * (1 - Math.exp(-c / 4)) + 0.25 * Math.sin(s * 2.3)).toFixed(1);
    tThr.style.width = `${Math.round(70 + 28 * Math.sin(s * 0.9))}%`;
  };
  tick(); if (!reduce) setInterval(tick, 250);

  /* ---------- hero speed streaks ---------- */
  const cv = $('#streaks'), ctx = cv.getContext('2d');
  let W = 0, H = 0, streaks = [];
  const DPR = Math.min(2, devicePixelRatio || 1);
  const make = () => ({ x: Math.random() * W, y: Math.random() * H, len: 40 + Math.random() * 220, sp: 4 + Math.random() * 16, a: .05 + Math.random() * .35, red: Math.random() < .12 });
  const resize = () => {
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * DPR; cv.height = H * DPR; ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    streaks = Array.from({ length: Math.round(W / 14) }, make);
  };
  const ang = -0.18, ca = Math.cos(ang), sa = Math.sin(ang);
  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    ctx.lineWidth = 1;
    for (const s of streaks) {
      s.x -= s.sp * ca; s.y -= s.sp * sa;
      if (s.x + s.len < 0 || s.y > H + 50) { Object.assign(s, make(), { x: W + Math.random() * 200 }); }
      const g = ctx.createLinearGradient(s.x, s.y, s.x + s.len * ca, s.y + s.len * sa);
      const col = s.red ? '225,6,0' : '255,255,255';
      g.addColorStop(0, `rgba(${col},${s.a})`); g.addColorStop(1, `rgba(${col},0)`);
      ctx.strokeStyle = g;
      ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(s.x + s.len * ca, s.y + s.len * sa); ctx.stroke();
    }
  };
  let running = true;
  const loop = () => { if (running) draw(); requestAnimationFrame(loop); };
  resize(); addEventListener('resize', resize);
  if (reduce) draw(); else {
    new IntersectionObserver(([e]) => { running = e.isIntersecting; }).observe(cv);
    loop();
  }
}
