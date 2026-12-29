{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const wait = ms => new Promise(r => setTimeout(r, ms));
let lang = 'ar';

/* ---------- Build the projects ---------- */
const imgs = (p, t, cls = '') => Array.from({ length: p[t] }, (_, i) =>
  `<img src="img/${p.id}-${t}${i}.webp" alt="${i ? '' : p.name}" loading="lazy" decoding="async" class="${i ? '' : 'on'} ${cls}">`).join('');
const nameOf = p => p.nameEn ? `<span data-en="${p.nameEn}">${p.name}</span>` : `<span dir="ltr">${p.name}</span>`;
const browser = p => `<div class="browser"><div class="chrome"><i></i><i></i><i></i></div><div class="screen slides">${imgs(p, 'd')}</div></div>`;
const phone = p => `<div class="phone"><div class="screen slides">${imgs(p, 'm')}</div></div>`;

$('#clients').innerHTML = PROJECTS.filter(p => p.kind === 'client').map((p, i) => `
  <article class="client c${i}"><div class="wrap">
    <a class="shots" dir="ltr" href="${p.url}" target="_blank" rel="noopener" aria-label="${p.name}">${browser(p)}${phone(p)}</a>
    <div class="ctext"><h4>${nameOf(p)}</h4><p data-en="${p.en}">${p.ar}</p>
      <a class="btn" href="${p.url}" target="_blank" rel="noopener"><span data-en="Open the website">افتح الموقع</span></a></div>
  </div></article>`).join('');

$('#concepts').innerHTML = PROJECTS.filter(p => p.kind === 'concept').map(p => {
  const tag = p.url ? 'a' : 'div';
  return `<${tag} class="card" ${p.url ? `href="${p.url}" target="_blank" rel="noopener"` : ''}>
    <div class="media" dir="ltr">${browser(p)}${phone(p)}</div>
    <div class="ct"><h4>${nameOf(p)}</h4><p data-en="${p.en}">${p.ar}</p>
    ${p.url ? '<b data-en="Try it">جرّبه</b>' : '<b class="soon" data-en="In progress">قيد التنفيذ</b>'}</div></${tag}>`;
}).join('');

/* ---------- Contact links ---------- */
function links() {
  const msg = lang === 'ar' ? 'أهلاً Rebase Studio، عندي استفسار عن عمل موقع: ' : 'Hi Rebase Studio, I need a website for ';
  $$('[data-wa]').forEach(a => { a.href = `https://wa.me/${LINKS.whatsapp}?text=${encodeURIComponent(msg)}`; a.target = '_blank'; a.rel = 'noopener'; });
  $$('[data-link]').forEach(a => a.href = LINKS[a.dataset.link]);
}

/* ---------- Headline words ---------- */
function split(el) {
  const words = el.textContent.trim().split(/\s+/);
  el.textContent = '';
  words.forEach((w, i) => {
    const o = document.createElement('span'), n = document.createElement('span');
    o.className = 'w'; n.textContent = w; n.style.setProperty('--i', i);
    o.append(n); el.append(o, ' ');
  });
}

/* ---------- Language ---------- */
const words = $$('[data-en]');
words.forEach(e => e.dataset.ar = e.textContent);
function ribbon() {
  const list = lang === 'ar' ? ['مواقع شركات', 'متاجر إلكترونية', 'لوحات تحكم', 'منيوهات رقمية', 'صفحات هبوط', 'عربي وإنجليزي']
    : ['Company websites', 'Online stores', 'Dashboards', 'Digital menus', 'Landing pages', 'Arabic and English'];
  const one = '<div>' + list.map(t => `<span>${t}</span><svg><use href="#rb"/></svg>`).join('') + '</div>';
  $('#ribbon').innerHTML = one.repeat(4);
}
function setLang(l) {
  lang = l;
  root.lang = l; root.dir = l === 'ar' ? 'rtl' : 'ltr';
  words.forEach(e => e.textContent = e.dataset[l]);
  $$('[data-split]').forEach(split);
  $$('.nav [data-lang]').forEach(b => { b.textContent = l === 'ar' ? 'EN' : 'ع'; b.setAttribute('aria-label', l === 'ar' ? 'Switch to English' : 'التبديل للعربي'); });
  $('#flip').setAttribute('aria-checked', l === 'en');
  links(); ribbon(); movePill();
  try { localStorage.setItem('rebase-lang', l); } catch (e) {}
}
async function flip() {
  const next = lang === 'ar' ? 'en' : 'ar';
  // keep the reader on the same section when the text length changes
  const keep = $$('section, .svc').filter(s => s.getBoundingClientRect().top <= innerHeight * .5).pop();
  const y = keep ? keep.getBoundingClientRect().top : 0;
  const run = () => { setLang(next); if (keep) scrollBy({ top: keep.getBoundingClientRect().top - y, behavior: 'instant' }); };
  if (calm || !document.startViewTransition) return run();
  document.startViewTransition(run);
}

/* ---------- Work filter ---------- */
const tabs = $('#tabs'), pill = $('#pill');
function movePill() {
  const b = $('[aria-pressed=true]', tabs);
  pill.style.width = b.offsetWidth + 'px'; pill.style.transform = `translateX(${b.offsetLeft}px)`;
}
tabs.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const go = () => {
    $$('button', tabs).forEach(x => x.setAttribute('aria-pressed', x === b));
    $$('.group').forEach(g => g.hidden = b.dataset.f !== 'all' && g.dataset.g !== b.dataset.f);
    movePill();
  };
  !calm && document.startViewTransition ? document.startViewTransition(go) : go();
});

let saved; try { saved = localStorage.getItem('rebase-lang'); } catch (e) {}
setLang(saved === 'en' ? 'en' : 'ar');
$$('[data-lang]').forEach(b => b.addEventListener('click', flip));

/* Small switch: drag it or tap it */
{
  const sw = $('#flip'); let x0 = null, x = 0, moved = false;
  sw.addEventListener('pointerdown', e => { x0 = e.clientX; moved = false; sw.setPointerCapture(e.pointerId); });
  sw.addEventListener('pointermove', e => {
    if (x0 === null) return;
    const d = x0 - e.clientX;               // moving left goes towards English
    if (Math.abs(d) > 4) moved = true;
    x = clamp((lang === 'en' ? 1 : 0) + d / 70);
    if (moved) { sw.classList.add('drag'); sw.style.setProperty('--x', x); }
  });
  const drop = () => {
    if (x0 === null) return;
    x0 = null; sw.classList.remove('drag'); sw.style.removeProperty('--x');
    if (moved && (x > .5) !== (lang === 'en')) flip();
  };
  sw.addEventListener('pointerup', drop); sw.addEventListener('pointercancel', drop);
  sw.addEventListener('click', () => { if (!moved) flip(); moved = false; });
}
document.fonts?.ready.then(movePill); addEventListener('resize', movePill);

/* ---------- Mobile menu ---------- */
const burger = $('#burger'), menu = on => { document.body.classList.toggle('open', on); burger.setAttribute('aria-expanded', on); };
burger.addEventListener('click', () => menu(!document.body.classList.contains('open')));
$('#menu').addEventListener('click', e => e.target.closest('a') && menu(false));
addEventListener('keydown', e => e.key === 'Escape' && menu(false));
addEventListener('pointerdown', e => !e.target.closest('.nav') && menu(false));

/* ---------- Appear on scroll ---------- */
const seen = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); }
}), { threshold: .2, rootMargin: '0px 0px -6% 0px' });
$$('h2[data-split], .ghead, .client, .card, .plus, .trio, .tabs').forEach(e => seen.observe(e));

/* Loops only run while on screen */
const live = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('live', e.isIntersecting)), { threshold: .15 });
$$('.svc, .ribbon, .card, .client, .hero').forEach(e => live.observe(e));

/* ---------- Screens that scroll like a visitor ---------- */
function step(box) {
  const im = $$('img', box); if (im.length < 2) return;
  const cur = im.findIndex(i => i.classList.contains('on')), nx = (cur + 1) % im.length;
  im.forEach(i => i.classList.remove('off'));
  im[cur].classList.replace('on', 'off'); im[nx].classList.add('on');
}
if (!calm) {
  let t = 0;
  setInterval(() => { t++; $$('.card.live, .client.live').forEach((c, i) => { if ((t + i) % 3 === 0) $$('.slides', c).forEach((s, j) => setTimeout(step, j * 350, s)); }); }, 1000);
}

/* ---------- Hero: sketch becomes website ---------- */
const wireD = `<svg viewBox="0 0 640 400" preserveAspectRatio="none"><g><rect x="28" y="22" width="80" height="18" rx="9"/><rect x="430" y="25" width="50" height="12" rx="6"/><rect x="494" y="25" width="50" height="12" rx="6"/><rect x="558" y="25" width="50" height="12" rx="6"/><rect x="28" y="86" width="270" height="30" rx="8"/><rect x="28" y="130" width="200" height="30" rx="8"/><path d="M28 184H290M28 202H250"/><rect x="28" y="226" width="120" height="36" rx="18"/><rect x="352" y="76" width="260" height="190" rx="14"/><path d="M352 76L612 266M612 76L352 266"/><rect x="28" y="296" width="182" height="82" rx="12"/><rect x="229" y="296" width="182" height="82" rx="12"/><rect x="430" y="296" width="182" height="82" rx="12"/></g></svg>`;
const wireM = `<svg viewBox="0 0 195 422" preserveAspectRatio="none"><g><rect x="14" y="26" width="50" height="14" rx="7"/><path d="M160 28H181M160 36H181"/><rect x="14" y="64" width="167" height="120" rx="12"/><path d="M14 64L181 184M181 64L14 184"/><rect x="14" y="204" width="140" height="18" rx="6"/><path d="M14 240H181M14 254H150"/><rect x="14" y="274" width="90" height="28" rx="14"/><rect x="14" y="322" width="78" height="80" rx="10"/><rect x="103" y="322" width="78" height="80" rx="10"/></g></svg>`;
const D = $('#heroD'), M = $('#heroM'), hs = PROJECTS.filter(p => ['spa', 'talaa', 'flora', 'happy', 'travel'].includes(p.id));
const src = (p, t) => `img/${p.id}-${t}0.webp`;
for (const [b, w, t] of [[D, wireD, 'd'], [M, wireM, 'm']])
  b.innerHTML = `<img class="base" src="${src(hs[0], t)}" alt=""><div class="wire">${w}</div><img class="top" src="${src(hs[0], t)}" alt=""><b class="edge"></b>`;
const sweep = (cls, ms) => Promise.all([D, M].map((b, i) => {
  const a = { duration: ms, delay: i * 180, easing: 'cubic-bezier(.65,0,.2,1)', fill: 'both' };
  const kf = [{ '--p': 0 }, { '--p': 100 }];
  $('.edge', b).animate(kf, a);
  return $(cls, b).animate(kf, a).finished;
}));
const load = u => new Promise(r => { const i = new Image(); i.onload = i.onerror = r; i.src = u; });
async function hero() {
  const reset = () => [D, M].forEach(b => $$('.wire,.top,.edge', b).forEach(e => e.getAnimations().forEach(a => a.cancel())));
  if (calm) { $('.wire', D).remove(); $('.wire', M).remove(); return; }
  root.classList.add('sketch');               // first view: only the sketch
  await wait(1900);
  let i = 0;
  for (;;) {
    const p = hs[i % hs.length], n = hs[(i + 1) % hs.length];
    $('#heroName').textContent = lang === 'en' && p.nameEn || p.name;
    await sweep('.top', 1500);
    for (const [b, t] of [[D, 'd'], [M, 'm']]) { $('.base', b).src = src(p, t); }
    await wait(120);
    root.classList.remove('sketch');
    reset();
    await Promise.all([load(src(n, 'd')), load(src(n, 'm')), wait(2600)]);
    while (document.hidden || !$('#hero').classList.contains('live')) await wait(400);
    for (const [b, t] of [[D, 'd'], [M, 'm']]) $('.top', b).src = src(n, t);
    await sweep('.wire', 1000);
    await wait(450);
    i++;
  }
}

/* ---------- Pointer: hero depth, card tilt, magnetic buttons ---------- */
if (fine && !calm) {
  $('#hero').addEventListener('pointermove', e => {
    const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
    $('#hero').style.setProperty('--mx', x); $('#hero').style.setProperty('--my', y);
  });
  $$('.card').forEach(c => {
    c.addEventListener('pointermove', e => {
      const r = c.getBoundingClientRect();
      c.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 9 + 'deg');
      c.style.setProperty('--rx', (.5 - (e.clientY - r.top) / r.height) * 9 + 'deg');
    });
    c.addEventListener('pointerleave', () => { c.style.setProperty('--ry', '0deg'); c.style.setProperty('--rx', '0deg'); });
  });
  $$('.btn, .social a').forEach(b => {
    b.addEventListener('pointermove', e => {
      const r = b.getBoundingClientRect();
      b.style.translate = `${(e.clientX - r.left - r.width / 2) * .18}px ${(e.clientY - r.top - r.height / 2) * .3}px`;
    });
    b.addEventListener('pointerleave', () => b.style.translate = '');
  });
}

/* ---------- Scroll-linked motion ---------- */
const cards = $$('.svc'), clients = $$('.client'), ol = $('#stepList'), li = $$('li', ol), end = $('#contact');
let queued = false, shift = 0, lastY = scrollY;
function onScroll() {
  queued = false;
  const vh = innerHeight, y = scrollY, max = root.scrollHeight - vh;
  $('#bar').style.transform = `scaleX(${clamp(y / max)})`;
  $('#nav').classList.toggle('stuck', y > 30);
  if (calm) { li.forEach(l => l.classList.add('on')); ol.style.setProperty('--line', 1); return; }
  $('#hero').style.setProperty('--sy', clamp(y / vh));
  shift += (y - lastY) * .25; lastY = y;
  $('#ribbon').style.setProperty('--shift', (shift % 400) + 'px');
  cards.forEach((c, i) => {
    const n = cards[i + 1]; if (!n) return;
    const p = clamp(1 - (n.getBoundingClientRect().top - c.getBoundingClientRect().top) / c.offsetHeight);
    c.style.setProperty('--under', p);
  });
  clients.forEach(c => { const r = c.getBoundingClientRect(); c.style.setProperty('--v', clamp((vh - r.top) / (vh + r.height)) - .5); });
  const r = ol.getBoundingClientRect(), line = clamp((vh * .7 - r.top) / r.height);
  ol.style.setProperty('--line', line);
  li.forEach(l => l.classList.toggle('on', l.getBoundingClientRect().top < vh * .7));
  const e = end.getBoundingClientRect(); end.style.setProperty('--v', clamp((vh - e.top) / e.height));
}
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true });
addEventListener('resize', onScroll);
onScroll();

/* ---------- Opening ---------- */
const start = () => { root.classList.add('ready'); hero(); };
if (calm || location.hash || scrollY > 200) { $('#intro').remove(); start(); }
else setTimeout(() => { $('#intro').classList.add('go'); start(); setTimeout(() => $('#intro').remove(), 1400); }, 1500);
}
