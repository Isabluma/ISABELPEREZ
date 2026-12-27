/* Isabel Pérez — portafolio · interacción (sin librerías) */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE = matchMedia('(hover:hover) and (pointer:fine)').matches;
document.documentElement.classList.add('js');

/* imágenes optimizadas: cada foto existe en 480, 960 y 1600 px; el navegador elige la que necesita */
const IMG = (n, w) => `assets/img/${n}-${w}.jpg`;
const SRCSET = n => [480, 960, 1600].map(w => `${IMG(n, w)} ${w}w`).join(', ');
// carga diferida: una foto solo se descarga cuando está a punto de aparecer
// iPhone pausa los vídeos que se inician ocultos: se reproducen al hacerse visibles y se pausan al ocultarse
const RMQ = matchMedia('(prefers-reduced-motion: reduce)');
function syncVideo(el, on) {
  const v = el && el.querySelector('.hero video');
  if (!v || v.hasAttribute('data-vsrc')) return;
  if (on && !RMQ.matches) { if (v.paused && !v._try) { v._try = 1; v.muted = true; v.play().catch(() => {}).finally(() => { v._try = 0; }); } }
  else if (!v.paused) v.pause();
}
function prime(el) {
  if (!el) return;
  el.querySelectorAll('img[data-srcset]').forEach(im => {
    im.sizes = im.dataset.sizes; im.srcset = im.dataset.srcset; im.src = im.dataset.src;
    im.removeAttribute('data-srcset');
  });
  el.querySelectorAll('video[data-vsrc]').forEach(v => {
    v.muted = true; v.defaultMuted = true; v.playsInline = true;
    v.src = v.dataset.vsrc; v.removeAttribute('data-vsrc'); v.load();
  });
}

  /* nombre letra a letra */
  const nameEl = $('.name');
  // al acabar la entrada, la letra se libera del desenfoque para que el texto quede nítido (Safari)
  nameEl.addEventListener('animationend', e => { if (e.target !== nameEl) e.target.classList.add('ok'); });
  nameEl.innerHTML = [...'ISABEL PÉREZ'].map((c, i) => c === ' ' ? '<span style="--i:' + i + '">&nbsp;</span>' : `<span style="--i:${i}">${c}</span>`).join('');

  /* contenido: h = altura (vh), y = desplazamiento vertical (vh), gap = espacio antes (vw) */
  // título en letras sueltas (para la animación)
  const TTL = t => { let j = 0; return t.split(' ').map(w => `<i class="wd" aria-hidden="true">${[...w].map(x => `<span style="--i:${j++}">${x === '&' ? '&amp;' : x}</span>`).join('')}</i>`).join(' '); };
  // nombre del proyecto en el idioma actual
  const TT = k => (document.documentElement.lang === 'en' && CH[k].tEn) || CH[k].t;
  const CH = {
    bali:  { n:'01', t:'Bali', s:'Iba pasando la vida', m:'Fotografía y ensayo', read:'p-bali', readT:'Leer el ensayo' },
    guate: { n:'02', t:'Guatemala', s:'Orilla de fuego', m:'Fotografía y ensayo', read:'p-guate', readT:'Leer «Poesía geográfica»' },
    table: { n:'03', t:'The Table Club', s:'Concepto, identidad y escritura de marca', m:'Fundadora · Marca y textos', read:'p-table', readT:'Ver los textos' },
    hil:   { n:'04', t:'Hilda', s:'Estudio en gris', m:'Fotografía · Retrato de estudio' },
    js:    { n:'05', t:'Testigo', tEn:'Witness', s:'Jose & Stephanie', m:'Fotografía · Boda civil', video:'js-zapatos' },
    nat:   { n:'06', t:'Natalia', s:'Piel y luz', m:'Fotografía · Retrato íntimo', video:'nat-cama' },
    car:   { n:'07', t:'Carmen', s:'Ciclo de lavado', m:'Fotografía · Editorial' },
  };
  const PH = [
    ['bali','bali-01-cesta',986,1500,'Una mujer camina por una calle de Bali con una cesta sobre la cabeza',78,10,0],
    ['bali','bali-04-calle',1125,1500,'Una persona con recipientes sobre la cabeza junto a una estatua y motos',46,40,3],
    ['bali','bali-02-moto',844,1500,'Una niña en una moto mira hacia la cámara',56,32,4],
    ['bali','bali-07-surfista',1124,1500,'Un surfista sale del agua entre grandes rocas',70,16,8],
    ['bali','bali-08-roca',1125,1500,'Una roca con una bandera bajo el cielo del anochecer',40,46,3],
    ['bali','bali-05-movimiento',1125,1500,'Una calle de Bali difuminada por el movimiento al anochecer',82,8,6],
    ['guate','guate-06-atitlan',1125,1500,'Una lancha y un helicóptero sobre el lago de Atitlán',74,14,6],
    ['guate','guate-09-bandera',954,1440,'La bandera de Guatemala en un poste de madera frente al cielo',64,20,6],
    ['guate','guate-08-saludo',1037,1565,'Un hombre con sombrero saluda sonriendo en una calle pintada de colores',76,10,4],
    ['guate','guate-03-mural',939,1418,'Una mujer cruza frente a un mural de colores',68,12,4],
    ['guate','guate-05-canastas',1206,791,'Canastas en una ventana junto a una pared con aves pintadas',50,20,4],
    ['guate','guate-02-nina',912,1361,'Una niña mira a la cámara junto a una ventana y un poste verde',54,30,5],
    ['guate','guate-10-banca',1037,1483,'Dos mujeres con trajes bordados sentadas en una banca junto a una pared blanca',70,12,5],
    ['guate','guate-04-arbol',920,1388,'Dos mujeres sentadas bajo un árbol junto a una plaza pintada',48,40,7],
    ['guate','guate-01-corredor',994,1500,'Corredor en sombra con columnas y luz entre las plantas',80,9,0],
    ['table','table-03-empaque',960,1200,'Bolsa de empaque verde oliva de The Table Club',76,10,6],
    ['table','table-01-mesa',1500,998,'Comidas de The Table Club en el baúl de un auto antiguo',58,18,0],
    ['table','table-02-olive-hour',1400,1120,'Platos de cerámica verde oliva',46,44,5],
    ['table','table-05-merch',1254,1254,'Gorra y calcetines de The Table Club en su empaque',60,14,5],
    ['hil','hil-02-pared',1557,2000,'Hilda de perfil contra una pared clara, con una mano alzada y la otra en el bolsillo, mira a cámara',78,8,0],
    ['hil','hil-03-chaleco',1471,2000,'Hilda sentada en el suelo con chaleco negro y vaqueros, la mano en la barbilla',76,10,5],
    ['hil','hil-04-tumbada',1600,1104,'Hilda tumbada de lado sobre el suelo del estudio, la cabeza apoyada en la mano',54,24,5],
    ['hil','hil-05-mirada',1600,1197,'Hilda recostada en el suelo, sujetando su top blanco, mira por encima del hombro',56,22,5],
    ['js','js-03-camino',1066,1600,'Los dos caminan de espaldas, de la mano, entre los árboles',72,14,0],
    ['js','js-01-miradas',1066,1600,'Jose y Stephanie, de la mano en un bosque de pinos, se miran y sonríen',78,10,5],
    ['js','js-05-bosque',1046,1600,'La pareja de pie, pequeña, en medio de un camino rodeado de pinos altos',80,8,4],
    ['js','js-02-ramo',1066,1600,'Stephanie, con un ramo de anémonas blancas, mira hacia un lado; Jose sonríe detrás de ella',74,12,5],
    ['js','js-10-zapatos',1066,1600,'Jose camina por el bosque llevando en la mano los zapatos blancos de Stephanie',74,12,6],
    ['js','js-06-escalinata',1066,1600,'Jose y Stephanie sentados en la escalinata de piedra de un edificio, mirándose',74,12,4],
    ['js','js-07-frente',1066,1600,'En blanco y negro, Stephanie besa la frente de Jose, que se inclina hacia ella',76,10,5],
    ['js','js-08-risa',1066,1600,'Stephanie ríe con una porción de pizza en la mano mientras Jose sostiene la caja',72,14,5],
    ['js','js-09-mar',1066,1600,'Frente al mar, Jose le da pizza a Stephanie, descalza y con los pies llenos de arena',78,10,4],
    ['nat','nat-01-hombro',1078,717,'Natalia mira por encima del hombro, con el pelo cayéndole sobre un ojo, a la luz del sol',56,22,0],
    ['nat','nat-03-perfil',1600,1739,'Perfil de Natalia con el pelo cruzándole la cara, contra una pared clara',70,15,5],
    ['nat','nat-04-sombra',559,1016,'Silueta a contraluz del perfil de Natalia, con la barbilla alzada y el mar al fondo',76,10,4],
    ['nat','nat-05-jersey',1600,2462,'En blanco y negro, una mujer se quita un jersey de punto que le cubre la cara',80,8,5],
    ['car','car-01-lavadora',1600,2258,'Carmen, de espaldas con un tatuaje de alas, mete la mano en una lavadora y mira a cámara por encima del hombro',76,10,0],
    ['car','car-03-espera',1600,2219,'Carmen, con chaleco oscuro y un ojo turco al cuello, sentada con una percha en la mano, mira hacia un lado',74,12,5],
    ['car','car-04-ropa',1600,1238,'En película, Carmen sostiene ropa vaquera y una camisa de cuadros bajo un tubo de luz',56,22,5],
    ['car','car-05-cambio',1600,2307,'Carmen lee el periódico apoyada en la pared, frente a una máquina de cambio con un gran signo de dólar',76,10,4],
    ['car','car-06-banco',1600,2413,'Carmen sentada en un banco de madera, entre azulejos blancos y máquinas de monedas, mira de frente',78,10,5],
    ['car','car-07-giro',1600,2400,'En blanco y negro y en movimiento, Carmen gira la cabeza; el pelo le cubre los ojos y deja ver el tatuaje de su espalda',80,8,5],
  ].map(([p,f,w,h,alt,vh,y,gap], i) => ({ p, src:f, w, h, alt, vh, y, gap, i }));
  /* tus palabras para cada foto (se ven al abrirla en grande) */
  const CAPS = [
    'Lo sagrado está abajo. A ras de calle.',
    'Entre dioses tallados y cables enredados.',
    'Ojos de no saber que ya son memoria para alguien.',
    'Una forma más desnuda de estar viva.',
    'Quedarse mirando.',
    'Incluso el caos tiene pulso.',
    'Es permitir que el mundo se mueva dentro de uno.',
    'Algo mucho más grande que sí misma.',
    'La alegría, la esperanza, el cansancio, el amor.',
    'Me gusta tanto perderme en lugares ajenos.',
    'La historia empezó mucho antes de tu llegada.',
    'El rostro de un desconocido te devuelve algo que creías tuyo.',
    'Acercarse lo suficiente a otras vidas.',
    'Ninguna nos es completamente ajena.',
    'Cuanto más lejos voy, más familiar se vuelve el mundo.',
    'Por dentro, un poco de ceremonia para un día cualquiera.',
    'Días lentos, compartidos.',
    'The Olive Hour',
    'Hallazgos de mercado. Hechos para compartir.',
    '',
    '',
    '',
    '',
    '',
    '',
    '',
    '',
    '',
    '',
    '',
    '',
    '',
    '',
    '',
    '',
    '',
    '',
    '',
    '',
    '',
    '',
    '',
  ];

  const track = $('#track');
  const body = document.body, cover = $('#top'), expo = $('#expo');
  const TINT = { none: 'rgb(239, 239, 237)', bali: 'rgb(240, 234, 224)', guate: 'rgb(241, 229, 221)', table: 'rgb(233, 234, 222)', js: 'rgb(238, 233, 229)', nat: 'rgb(236, 233, 230)', car: 'rgb(234, 235, 233)', hil: 'rgb(235, 235, 234)' };
  const reel = $('#reel'), viewer = $('#viewer');
  const RAIN = .4; // volumen máximo de la lluvia (0 a 1): moderado
  let fading = false;

/* las diapositivas: escena de cada proyecto, una foto por pantalla, y un intervalo (MA) entre proyectos */
const SL = [];
const OFF = [[-5,-2],[4,2],[-2,3],[6,-1],[-6,1],[3,-3],[0,2],[-4,-1]];
// foto de cada escena (posición en la lista PH, o nombre del archivo si solo sale en la portada): Bali = la luz entre las piedras, Guatemala = el volcán, The Table Club = la comida en el auto
const HERO = { bali: 'bali-03-rocas', guate: 'guate-07-volcan', table: 16, hil: 'hil-01-suelo', js: 23, nat: 32, car: 41 };
// encuadre de la portada cuando hay que recortarla (para no cortar la cara)
const HPOS = { hil: '50% 22%' };
// fotos que se muestran completas, sin el zoom del paralaje (el motivo toca el borde)
const NZ = new Set(['nat-04-sombra']);
function interval() {
  const m = document.createElement('div'); m.className = 'slide ma';
  m.innerHTML = `<span class="ma-k" aria-hidden="true"></span>`;
  track.appendChild(m); SL.push({ el: m, p: null, t: 'ma' });
}
// presentación: la primera pantalla al deslizar, antes de Bali
const intro = document.createElement('div'); intro.className = 'slide chap endcard intro';
intro.innerHTML = `<div class="chap-in"><b lang="es">Mirar hasta sentir.</b><span class="motto-tr" data-i18n="motto-tr"></span><span class="sub" data-i18n="intro-sub">Fotografía y textos para marcas, editoriales y proyectos que quieren contar lo cotidiano con profundidad.</span></div>`;
track.appendChild(intro); SL.push({ el: intro, p: null, t: 'intro' });
let last = null;
// los ensayos (Bali y Guatemala): la última foto crece hasta llenar la pantalla y el ensayo entero aparece encima, en una sola página
const ESSAY = { bali: ['#p-bali', '#t-rb'], guate: ['#p-guate', '#t-rg'] }, ESS = [];
function essay(ph) {
  const el = document.createElement('div'); el.className = 'slide essay';
  el.innerHTML = `<div class="es-bg"><img data-src="${IMG(ph.src, 1600)}" data-srcset="${SRCSET(ph.src)}" data-sizes="100vw" alt="" decoding="async"></div><div class="es-t"><div class="es-p"></div></div>`;
  ph.el.classList.add('grows');
  const E = { el, key: ph.p, i: SL.length, from: ph, bg: $('.es-bg', el), im: $('.es-bg img', el), txt: $('.es-p', el), x: 0, flow: 0 }; ESS.push(E);
  track.appendChild(el); SL.push({ el, p: ph.p, t: 'essay', es: E });
}
// el texto sale del mismo ensayo del panel (una sola fuente, ES y EN)
function essayText() {
  ESS.forEach(E => {
    const [panel, title] = ESSAY[E.key];
    E.txt.innerHTML = `<h2>${$(title).innerHTML}</h2>` + $(panel + ' .prose').innerHTML;
    [...E.txt.children].forEach((p, i) => p.style.setProperty('--l', i));
  });
}
// en pantallas anchas cabe entero, en columnas; si no cabe (teléfono), es una página que se lee deslizando
let VZ = 1; // compensa que unas letras se ven más pequeñas que otras
function essayFit(E, H, W) {
  const p = E.txt, box = p.parentNode, st = p.style;
  const top = 76, bot = 84; let ok = false;
  E.el.classList.remove('flow');
  if (W >= 1000) for (const [n, max, min] of [[2, 22, 18], [3, 18, 15.5], [4, 15, 13.5]]) {
    for (let fs = max; fs >= min && !ok; fs -= .5) {
      st.columnCount = n; st.fontSize = (fs * VZ).toFixed(2) + 'px';
      ok = p.offsetHeight <= H - top - bot && p.scrollWidth <= p.clientWidth + 1;
    }
    if (ok) break;
  }
  if (!ok) { st.columnCount = ''; st.fontSize = ''; E.el.classList.add('flow'); }
  E.flow = ok ? 0 : Math.max(0, p.offsetHeight - (H - 90 - H * .2));
  E.x = ok ? .45 : E.flow / STEP + .15;
}
// el ensayo ocupa varias pantallas de scroll: de posición de scroll a diapositiva, y al revés
function slideAt(q) {
  let k = q;
  for (const E of ESS) { if (k <= E.i) break; if (k < E.i + E.x) return E.i; k -= E.x; }
  return k;
}
const posOf = i => ESS.reduce((q, E) => q + (i > E.i ? E.x : 0), i);
PH.forEach(ph => {
  if (ph.p !== last) {
    if (ESSAY[last]) essay(PH[ph.i - 1]);
    if (last) interval();
    last = ph.p; const c = CH[ph.p];
    const hero = typeof HERO[ph.p] === 'string' ? { src: HERO[ph.p] } : PH[HERO[ph.p]] || ph;
    const ch = document.createElement('div'); ch.className = 'slide chap scene';
    const media = c.video
      ? `<video data-vsrc="assets/video/${c.video}.mp4" poster="assets/video/${c.video}-poster.jpg" muted loop playsinline preload="none" aria-hidden="true"></video>`
      : `<img data-src="${IMG(hero.src, 1600)}" data-srcset="${SRCSET(hero.src)}" data-sizes="100vw" alt="" decoding="async"${HPOS[ph.p] ? ` style="object-position:${HPOS[ph.p]}"` : ''}>`;
    ch.innerHTML = `<div class="hero">${media}</div><div class="chap-in"><span class="meta v">${c.n}</span><b class="ttl" aria-label="${c.t}"${c.tEn ? ` data-i18n="ch-${ph.p}-t" data-al-en="${c.tEn}"` : ''}>${TTL(c.t)}</b><span data-i18n="ch-${ph.p}-s">${c.s}</span>${c.read ? `<button class="hov" data-open="${c.read}" data-i18n="ch-${ph.p}-r">${c.readT}</button>` : `<span class="meta" data-i18n="ch-${ph.p}-m">${c.m}</span>`}</div>`;
    track.appendChild(ch); SL.push({ el: ch, p: ph.p, t: 'chap' });
  }
  const el = document.createElement('div'); el.className = 'slide card ' + ['rv-b', 'rv-l', 'rv-c'][ph.i % 3];
  const o = OFF[ph.i % OFF.length];
  el.innerHTML = `<figure${NZ.has(ph.src) ? ' class="nz"' : ''} style="--ox:${o[0]}vw;--oy:${o[1]}vh"><div class="ph"><img data-src="${IMG(ph.src, 960)}" data-srcset="${SRCSET(ph.src)}" data-sizes="(max-width: 760px) 86vw, 50vw" alt="${ph.alt}" width="${ph.w}" height="${ph.h}" decoding="async"></div><figcaption class="cap"><span class="n">${String(ph.i + 1).padStart(2,'0')}</span><span class="w" data-i18n="cap-${ph.i}">${CAPS[ph.i] || ''}</span></figcaption></figure>`;
  const fig = $('figure', el);
  fig.addEventListener('click', () => openViewer(ph.i));
  ph.el = el; ph.s = SL.length; track.appendChild(el); SL.push({ el, p: ph.p, t: 'card', ph });
});
interval();
const end = document.createElement('div'); end.className = 'slide chap endcard';
end.innerHTML = `<div class="chap-in"><b lang="es">Mirar hasta sentir.</b><span class="motto-tr" data-i18n="motto-tr"></span><span class="thanks" data-i18n="end-thanks">Gracias por mirar despacio.</span><div class="row"><button class="hov" data-open="p-about" data-i18n="end-about">Sobre mí</button><a class="hov" href="#top" data-i18n="end-back">Volver a la lluvia ↑</a></div><a class="end-mail" href="mailto:projects@isabelperez.net">projects@isabelperez.net</a></div>`;
track.appendChild(end); SL.push({ el: end, p: null, t: 'end' });
  $('#tot').textContent = String(PH.length).padStart(2, '0');

  essayText();
  /* tamaños: cada foto grande y entera en la pantalla */
  /* altura estable: en iPhone la barra de Safari cambia innerHeight al hacer scroll; solo recalculamos si cambia de verdad */
  let VH = innerHeight, VW = innerWidth, STEP = VH * .9;
  document.documentElement.style.setProperty('--vh', VH + 'px');
  function size() {
    const H = VH, W = VW, mob = W < 760;
    STEP = H * (mob ? .9 : 1.05);
    PH.forEach(ph => {
      const maxH = H * (mob ? .56 : .62), maxW = W * (mob ? .82 : .5);
      let h = maxH, w = h * ph.w / ph.h;
      if (w > maxW) { w = maxW; h = w * ph.h / ph.w; }
      const img = $('img', ph.el); img.style.width = w + 'px'; img.style.height = h + 'px';
      $('figure', ph.el).style.width = w + 'px';
    });
    ESS.forEach(E => essayFit(E, H, W));
    expo.style.height = (posOf(SL.length - 1) * STEP + H) + 'px';
  }

  /* scroll: portada + revelado de cada foto */
  // con ratón, la página y la gota se dibujan en el mismo fotograma (primero la página)
  const req = () => { if (FINE) need = true; else if (!raf) raf = requestAnimationFrame(tick); };
  const easeOut = t => 1 - Math.pow(1 - t, 3);
  let raf = 0, need = false, kk = 0, lastSY = scrollY;
  function tick() {
    raf = 0;
    const H = VH;
    const c = Math.min(1, Math.max(0, scrollY / H));
    cover.style.setProperty('--c', c.toFixed(3));
    body.classList.toggle('cover-on', scrollY < H * .55);
    const top = expo.offsetTop;
    const target = Math.max(0, (scrollY - top) / STEP);
    kk += (target - kk) * (RM ? 1 : .14);
    if (Math.abs(target - kk) < .0006) kk = target;
    const k = slideAt(kk);
    // navegación discreta
    const dy = scrollY - lastSY;
    if (dy > 4 && scrollY > H) body.classList.add('nav-up'); else if (dy < -4 || scrollY < H) body.classList.remove('nav-up');
    lastSY = scrollY;
    const now = Math.min(SL.length - 1, Math.round(k));
    SL.forEach((s, i) => {
      const t = i === 0 ? 1 : Math.min(1, Math.max(0, k - (i - 1)));
      const u = Math.min(1, Math.max(0, k - i));
      const e = RM ? (t > .5 ? 1 : 0) : s.t === 'essay' ? t : easeOut(t);
      const r1 = 1 - e, u1 = RM ? (u > .5 ? 1 : 0) : u, still = s.r === r1 && s.u === u1;
      s.r = r1; s.u = u1;
      if (s.t === 'essay') essayTick(s.es, t, k);
      if (still && (r1 === 1 || u1 === 1) && i !== now && i !== s.wasNow) return; // fuera de pantalla y sin cambios
      s.el.style.setProperty('--r', (1 - e).toFixed(4));
      s.el.style.setProperty('--u', (RM ? (u > .5 ? 1 : 0) : u).toFixed(4));
      s.el.style.visibility = (e <= 0 || u >= 1) ? 'hidden' : 'visible';
      s.el.classList.toggle('now', i === now);
      if (i >= now - 1 && i <= now + 3) prime(s.el);
      if (s.t !== 'card') syncVideo(s.el, e > 0 && u < 1);
      s.wasNow = i === now ? i : -1;
      s.el.setAttribute('aria-hidden', String(i !== now));
      if (s.t === 'card' && !RM) s.el.style.setProperty('--py', ((k - i) * -16).toFixed(1) + 'px');
    });
    // contador
    let n = 1; for (let i = now; i >= 0; i--) if (SL[i].t === 'card') { n = SL[i].ph.i + 1; break; }
if (n !== lastN) {
  const cnt = $('#cnt'); cnt.textContent = String(n).padStart(2, '0');
  if (!RM && lastN) cnt.animate([{ transform: `translateY(${n > lastN ? 70 : -70}%)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 520, easing: 'cubic-bezier(.22,.8,.24,1)' });
  lastN = n;
}
// proyecto y foto actual, fijos a la izquierda
const sNow = SL[now];
body.classList.toggle('in-gal', !!sNow && sNow.t === 'card' && scrollY > top - H * .2);
if (sNow && sNow.t === 'card') {
  const pj = sNow.ph.p, list = PH.filter(x => x.p === pj), pos = list.indexOf(sNow.ph) + 1;
  if (pj !== lastP) {
    const wp = $('#w-p'); wp.textContent = TT(pj);
    if (!RM && lastP) wp.animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 700, easing: 'cubic-bezier(.22,.8,.24,1)' });
    lastP = pj;
  }
  $('#w-c').textContent = String(pos).padStart(2, '0') + ' / ' + String(list.length).padStart(2, '0');
}
    $('#pr').style.setProperty('--pr', Math.min(1, k / (SL.length - 1)).toFixed(3));
    // la luz de cada proyecto
    const p = SL[now].p;
    const tint = scrollY < top - H * .3 || !p ? TINT.none : TINT[p];
    if (body.style.backgroundColor !== tint) { body.style.backgroundColor = tint; body.style.setProperty('--tint', tint); }
    // la lluvia acompaña: fuerte en la portada, más suave entre las fotos
    if (!reel.muted && !fading) { try { reel.volume = viewer.classList.contains('open') ? RAIN * .3 : RAIN * (1 - c * .55); } catch (e) {} }
    // sobre la foto oscura de cada portada de proyecto, los textos fijos pasan a blanco
    body.classList.toggle('on-scene', (SL[now].t === 'chap' || SL[now].t === 'essay' && k > now - .12) && scrollY > top - H * .45);
    curSlide = now;
    if (kk !== target) req();
  }
  // la foto crece desde su sitio exacto; después aparece el ensayo
  function essayTick(E, t, k) {
    if (t <= 0 || k >= E.i + 1) { E.el.classList.remove('reading'); return; }
    const g = RM ? 1 : t * t * (3 - 2 * t);
    if (g < 1) {
      const b = $('.ph', E.from.el).getBoundingClientRect(), o = track.getBoundingClientRect();
      E.box = [b.left * (1 - g), (b.top - o.top) * (1 - g), b.right + (VW - b.right) * g, b.bottom - o.top + (VH - b.bottom + o.top) * g];
    } else E.box = [0, 0, VW, VH];
    const B = E.box, q = Math.min(1, Math.max(0, (kk - posOf(E.i)) / E.x));
    E.bg.style.cssText = `left:${B[0].toFixed(1)}px;top:${B[1].toFixed(1)}px;width:${(B[2] - B[0]).toFixed(1)}px;height:${(B[3] - B[1]).toFixed(1)}px`;
    E.im.style.transform = `scale(${(1.04 + (RM ? 0 : q * .12)).toFixed(4)})`;
    E.dark = g * (E.key === 'guate' ? .48 : .66); E.el.style.setProperty('--dk', E.dark.toFixed(3));
    E.el.classList.toggle('reading', t > .9 || RM);
    E.txt.style.transform = E.flow ? `translateY(${(-Math.min(E.flow, q * E.x * STEP)).toFixed(1)}px)` : '';
  }
  let curSlide = 0, lastN = 0, lastP = null;
  addEventListener('scroll', req, { passive: true });
  addEventListener('touchend', () => { SL.forEach(s => { if (s.t !== 'card' && s.el.style.visibility === 'visible') syncVideo(s.el, true); }); }, { passive: true });
  addEventListener('resize', () => {
    if (innerWidth === VW && Math.abs(innerHeight - VH) < 160) return;
    VW = innerWidth; VH = innerHeight;
    document.documentElement.style.setProperty('--vh', VH + 'px');
    size(); req();
  });
  size(); tick();
  addEventListener('load', () => { size(); req(); });

  /* cursor */
  /* la gota: una lente de agua. Cada punto toma su color de la foto que hay debajo, desviado como lo desvía una gota real */
  const gota = $('#gota'), GS = 88, GD = Math.min(2, window.devicePixelRatio || 1), GN = Math.round(GS * GD);
  gota.width = gota.height = GN;
  const gctx = gota.getContext('2d'), gsrc = document.createElement('canvas'), GP = Math.round(GN * 1.5);
  gsrc.width = gsrc.height = GP;
  const gs = gsrc.getContext('2d', { willReadFrequently: true });
  let mx = innerWidth / 2, my = innerHeight / 2; // posición del ratón
  let gSeen = false, gHot = false, gDown = false, gW = 1; // ratón visto, sobre un enlace, pulsado; 1 = agua, 0 = foto
  let gOn = false, gK = 0, gVx = 0, gVy = 0;
  // copia de cada foto a su tamaño en pantalla, preparada fuera del hilo principal antes de que haga falta
  const gCopies = new Map();
  function gotaCopy(im, d) {
    const w = Math.round(im.offsetWidth * d), h = Math.round(im.offsetHeight * d), k = im.currentSrc + w;
    if (gCopies.has(k)) return gCopies.get(k);
    if (!im.currentSrc || !w || !window.createImageBitmap) return null;
    gCopies.set(k, null); if (gCopies.size > 14) gCopies.delete(gCopies.keys().next().value);
    const s = Math.max(w / im.naturalWidth, h / im.naturalHeight), pos = getComputedStyle(im).objectPosition.split(' ').map(v => parseFloat(v) / 100);
    const iw = Math.max(w, Math.round(im.naturalWidth * s)), ih = Math.max(h, Math.round(im.naturalHeight * s));
    fetch(im.currentSrc).then(r => r.blob()).then(bl => createImageBitmap(bl, { resizeWidth: iw, resizeHeight: ih, resizeQuality: 'medium' })).then(bm => {
      const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
      const g = cv.getContext('2d', { willReadFrequently: true });
      g.drawImage(bm, (w - iw) * pos[0], (h - ih) * (pos[1] ?? .5)); bm.close(); // igual que object-fit: cover
      gCopies.set(k, cv);
    }).catch(() => {});
    return null;
  }
  let gWarm = -1;
  function gotaWarm() {
    if (gWarm === curSlide) return; gWarm = curSlide;
    for (let i = curSlide - 1; i <= curSlide + 3; i++) {
      const s = SL[i], im = s && s.t !== 'essay' && $('img', s.el); if (!im) continue;
      const go = () => gotaCopy(im, s.t === 'card' ? GD : 1);
      if (im.complete && im.naturalWidth) go(); else im.addEventListener('load', go, { once: true });
    }
  }
  // zona visible de una pantalla mientras entra (cortina, barrido u obturador)
  function gotaClip(s) {
    const r = s.r, l = s.el.classList;
    if (s.t === 'essay') return s.es.box || [0, VH, 0, VH];
    if (l.contains('rv-l')) return [r * VW, 0, VW, VH];
    if (l.contains('rv-c')) return [r * .5 * VW, r * .5 * VH, VW - r * .5 * VW, VH - r * .5 * VH];
    return [0, r * VH, VW, VH];
  }
  const inBox = (x, y, b) => x >= b[0] && x <= b[2] && y >= b[1] && y <= b[3];
  const gotaLive = () => SL.filter(s => s.r < 1 && s.u < .95);
  // ¿hay una foto justo debajo del cursor, ahora mismo?
  function gotaOver(live) {
    if (!body.classList.contains('entered') || scrollY < expo.offsetTop - 2 || $('.viewer.open, .panel.open, .index.open')) return null;
    for (let i = live.length - 1; i >= 0; i--) {
      const s = live[i]; if (!inBox(mx, my, gotaClip(s))) continue;
      if (s.t !== 'card') { if (s.u < .5) return null; continue; }
      const b = $('.ph', s.el).getBoundingClientRect();
      if (s.u < .85 && inBox(mx, my, [b.left, b.top, b.right, b.bottom])) return s;
    }
    return null;
  }
  // al llegar a una foto, la gota deja la misma onda que en la portada
  function gotaRing(s) {
    if (RM) return;
    const box = $('.ph', s.el), r = box.getBoundingClientRect(), d = document.createElement('span'); d.className = 'drop ink';
    d.style.left = (mx - r.left) + 'px'; d.style.top = (my - r.top) + 'px';
    box.appendChild(d); setTimeout(() => d.remove(), 1800);
  }
  // la lente: a dónde mira cada punto y cuánta luz recibe. Cambia despacio, así que se recalcula por franjas y no en cada fotograma
  const out = gctx.createImageData(GN, GN), D = out.data;
  const lens = () => ({ p: new Int32Array(GN * GN), x: new Float32Array(GN * GN), y: new Float32Array(GN * GN), s: new Float32Array(GN * GN), h: new Float32Array(GN * GN), e: new Float32Array(GN * GN), a: new Uint8Array(GN * GN) });
  let gA = lens(), gB = lens(), gRow = 0, gT = 0;
  function lensRows(L, from, to, t) {
    const R0 = GN * .4, C = GN / 2, CP = GP / 2;
    for (let j = from; j < to; j++) for (let i = 0; i < GN; i++) {
      const o = j * GN + i, dx = i + .5 - C, dy = j + .5 - C, d = Math.hypot(dx, dy); L.a[o] = 0; if (d > R0 * 1.2) continue;
      const a = Math.atan2(dy, dx);
      // contorno irregular que respira
      const R = R0 * (1 + .075 * Math.sin(2 * a + .7 + t * .9) + .05 * Math.sin(3 * a - 1.1 - t * .7) + .012 * Math.sin(5 * a + t * 1.3));
      if (d > R + 1) continue;
      const m = Math.min(1, d / R), z = Math.sqrt(Math.max(0, 1 - m * m)), nx = dx / R, ny = dy / R;
      // refracción: el centro acerca, el borde recoge lo que hay alrededor
      const f = .66 + .74 * Math.pow(m, 5);
      const sx = Math.max(0, Math.min(GP - 2, CP + dx * f)), sy = Math.max(0, Math.min(GP - 2, CP + dy * f)), x0 = sx | 0, y0 = sy | 0;
      L.p[o] = (y0 * GP + x0) * 4; L.x[o] = sx - x0; L.y[o] = sy - y0;
      // luz: borde en sombra arriba, claridad abajo, y dos reflejos
      L.s[o] = 1 - .5 * Math.pow(m, 7) * (.62 - ny * .5) + .3 * Math.pow(m, 3) * Math.max(0, ny * .8 + nx * .35) * (1 - Math.pow(m, 12));
      L.h[o] = Math.exp(-((nx + .36) * (nx + .36) * 38 + (ny + .5) * (ny + .5) * 90)) * 225 + Math.exp(-((nx - .42) * (nx - .42) * 70 + (ny - .56) * (ny - .56) * 160)) * 90 + 6 * z;
      L.e[o] = Math.pow(m, 9) * (.16 + .5 * Math.max(0, ny * .75 + nx * .45));
      L.a[o] = 255 * Math.max(0, Math.min(1, R + .5 - d));
    }
  }
  lensRows(gA, 0, GN, 0);
  // mapa de la lupa para el resto de la página: el centro acerca y hacia el borde deja de desviar
  const lupa = $('#gota-lupa');
  if (FINE) {
    const n = 128, cv = document.createElement('canvas'); cv.width = cv.height = n;
    const g = cv.getContext('2d'), im = g.createImageData(n, n);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const X = (i + .5) / n * 2 - 1, Y = (j + .5) / n * 2 - 1, d = Math.min(1, Math.hypot(X, Y)), f = -.34 * 32 / 13 * Math.pow(1 - d * d, 1.5), q = (j * n + i) * 4;
      im.data[q] = 128 + 127 * Math.max(-1, Math.min(1, X * f)); im.data[q + 1] = 128 + 127 * Math.max(-1, Math.min(1, Y * f)); im.data[q + 2] = 128; im.data[q + 3] = 255;
    }
    g.putImageData(im, 0, 0); $('#lupa-map').setAttribute('href', cv.toDataURL());
  }
  function gotaLens(now) {
    if (RM) return;
    if (!gRow) gT = now / 1000;
    const to = Math.min(GN, gRow + Math.ceil(GN / 5)); lensRows(gB, gRow, to, gT); gRow = to;
    if (gRow >= GN) { const k = gA; gA = gB; gB = k; gRow = 0; }
  }
  function gotaDraw(x, y, now) {
    gotaWarm();
    const live = gotaLive(), over = gotaOver(live);
    if (!!over !== gOn) { gOn = !!over; if (gOn) gotaRing(over); }
    // sobre una foto, entera; en el resto, algo menor; sobre un enlace, pequeña y precisa
    const size = !gSeen || mx < 0 ? 0 : (gOn ? 1 : gHot ? .46 : .74) * (gDown ? .86 : 1);
    gK += (size - gK) * (RM ? 1 : .24);
    gW += ((gOn ? 0 : 1) - gW) * (RM ? 1 : .3); if (gW > .99) gW = 1; if (gW < .01) gW = 0;
    gota.style.opacity = gK < .02 ? 0 : Math.min(1, gK * 2.4);
    lupa.style.visibility = gK > .02 && gW > 0 ? 'visible' : 'hidden';
    lupa.style.opacity = gHot && !gOn ? 0 : 1; // sobre un enlace, agua limpia: se lee tal cual
    if (gK < .02) return;
    // al moverse se alarga un poco, como el agua
    const sp = Math.min(.16, Math.hypot(gVx, gVy) * .006), an = Math.atan2(gVy, gVx);
    const form = `rotate(${an}rad) scale(${(gK * (1 + sp)).toFixed(3)},${(gK * (1 - sp)).toFixed(3)}) rotate(${-an}rad)`;
    gota.style.transform = `translate(${(x - GS / 2).toFixed(1)}px,${(y - GS / 2).toFixed(1)}px) ${form}`;
    lupa.style.transform = `translate(${(x - 32).toFixed(1)}px,${(y - 32).toFixed(1)}px) scale(${gK.toFixed(3)})`;
    gotaLens(now);
    let clear = false; // la copia aún no está: agua transparente, que deja ver la página tal cual
    if (gW < 1) {
    // se recompone lo que hay en pantalla bajo la gota, capa por capa, también a mitad de un cambio de foto
    const ox = x - GP / GD / 2, oy = y - GP / GD / 2;
    gs.setTransform(1, 0, 0, 1, 0, 0); gs.globalAlpha = 1; gs.fillStyle = getComputedStyle(body).backgroundColor; gs.fillRect(0, 0, GP, GP);
    gs.setTransform(GD, 0, 0, GD, -ox * GD, -oy * GD);
    live.forEach(s => {
      const k = gotaClip(s);
      gs.save(); gs.globalAlpha = Math.max(0, 1 - s.u * 1.05);
      gs.beginPath(); gs.rect(k[0], k[1], k[2] - k[0], k[3] - k[1]); gs.clip();
      if (s.t === 'card') {
        const im = $('img', s.el), b = $('.ph', s.el).getBoundingClientRect(), r = im.getBoundingClientRect(), cv = gotaCopy(im, GD);
        if (!cv && b.left < x + GS / 2 && b.right > x - GS / 2 && b.top < y + GS / 2 && b.bottom > y - GS / 2) clear = true;
        gs.beginPath(); gs.rect(b.left, b.top, b.width, b.height); gs.clip();
        if (cv) gs.drawImage(cv, r.left, r.top, r.width, r.height); else { gs.fillStyle = '#dcdcd9'; gs.fillRect(b.left, b.top, b.width, b.height); }
        if (s.u > 0) { gs.fillStyle = `rgba(0,0,0,${s.u * .45})`; gs.fillRect(b.left, b.top, b.width, b.height); }
      } else if (s.t === 'essay') {
        const cv = gotaCopy($('img', s.es.from.el), GD), W = k[2] - k[0], Hh = k[3] - k[1];
        if (cv) { const z = Math.max(W / cv.width, Hh / cv.height), w2 = cv.width * z, h2 = cv.height * z; gs.drawImage(cv, k[0] + (W - w2) / 2, k[1] + (Hh - h2) / 2, w2, h2); }
        gs.fillStyle = `rgba(8,8,8,${s.es.dark})`; gs.fillRect(k[0], k[1], W, Hh);
      } else {
        const sc = s.t === 'chap'; gs.fillStyle = sc ? '#0d0d0c' : getComputedStyle(body).backgroundColor; gs.fillRect(0, 0, VW, VH);
        const im = sc && $('.hero img', s.el), cv = im && gotaCopy(im, 1);
        if (cv) { const r = im.getBoundingClientRect(); gs.drawImage(cv, r.left, r.top, r.width, r.height); gs.fillStyle = 'rgba(0,0,0,.4)'; gs.fillRect(0, 0, VW, VH); }
      }
      gs.restore();
    });
    }
    const wet = clear ? 1 : gW, G = gA, w = GP * 4, S = wet < 1 ? gs.getImageData(0, 0, GP, GP).data : null;
    for (let o = 0, n = GN * GN; o < n; o++) {
      const al = G.a[o], q = o * 4; if (!al) { D[q + 3] = 0; continue; }
      const h = G.h[o], sh = G.s[o];
      // agua sola: sombra en el borde alto, un filo de luz en el bajo y los reflejos
      let v = 0, a = 0;
      if (wet > 0) { const li = Math.max(h / 255, G.e[o]), da = Math.max(0, 1 - sh) * .8; a = li + da * (1 - li); v = a > 0 ? 255 * li / a : 0; if (a > 1) a = 1; }
      if (wet === 1) { D[q] = D[q + 1] = D[q + 2] = v; D[q + 3] = a * al; continue; }
      const p = G.p[o], fx = G.x[o], fy = G.y[o];
      const w1 = (1 - fx) * (1 - fy) * sh, w2 = fx * (1 - fy) * sh, w3 = (1 - fx) * fy * sh, w4 = fx * fy * sh;
      const A = (1 - wet) + wet * a, k1 = (1 - wet) / A, k2 = wet * a * v / A;
      D[q] = (S[p] * w1 + S[p + 4] * w2 + S[p + w] * w3 + S[p + w + 4] * w4 + h) * k1 + k2;
      D[q + 1] = (S[p + 1] * w1 + S[p + 5] * w2 + S[p + w + 1] * w3 + S[p + w + 5] * w4 + h) * k1 + k2;
      D[q + 2] = (S[p + 2] * w1 + S[p + 6] * w2 + S[p + w + 2] * w3 + S[p + w + 6] * w4 + h) * k1 + k2;
      D[q + 3] = A * al;
    }
    gctx.putImageData(out, 0, 0);
  }
if (FINE) {
  const pvEl = document.getElementById('pv'); let cx = mx, cy = my;
  let fail = false;
  addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return;
    mx = e.clientX; my = e.clientY;
    if (!gSeen && !fail) { gSeen = true; gx = cx = mx; gy = cy = my; body.classList.add('con-gota'); }
  }, { passive: true });
  addEventListener('pointerover', e => { gHot = !!(e.target.closest && e.target.closest('a,button')); }, { passive: true });
  addEventListener('pointerdown', () => { gDown = true; }, { passive: true });
  ['pointerup', 'pointercancel', 'blur'].forEach(ev => addEventListener(ev, () => { gDown = false; }, { passive: true }));
  document.documentElement.addEventListener('pointerleave', () => { mx = my = -999; });
  let gx = cx, gy = cy, was = 0;
  requestAnimationFrame(function follow(now) {
    requestAnimationFrame(follow); // primero se pide el siguiente: si la gota fallara, la página sigue
    if (need) { need = false; tick(); }
    const dt = Math.min(50, now - was || 16); was = now;
    cx += (mx - cx) * (RM ? 1 : .18); cy += (my - cy) * (RM ? 1 : .18);
    // la gota va casi pegada a la mano, igual en pantallas de 60 o 120 Hz
    const g = RM ? 1 : 1 - Math.exp(-dt / 13), px = gx, py = gy;
    gx += (mx - gx) * g; gy += (my - gy) * g; gVx = (gx - px) * 16 / dt; gVy = (gy - py) * 16 / dt;
    // si algo fallara, vuelve el cursor normal y la página sigue
    if (!fail) try { gotaDraw(gx, gy, now); } catch (e) { fail = true; gota.style.opacity = 0; lupa.style.visibility = 'hidden'; body.classList.remove('con-gota'); }
    if (pvEl.classList.contains('on')) { pvEl.style.left = cx.toFixed(1) + 'px'; pvEl.style.top = cy.toFixed(1) + 'px'; }
  });
}

/* flechas del teclado: de escena en escena */
addEventListener('keydown', e => {
  if (!['ArrowDown', 'ArrowUp', 'ArrowRight', 'ArrowLeft'].includes(e.key)) return;
  if (!body.classList.contains('entered') || viewer.classList.contains('open') || $('.panel.open') || $('#index.open')) return;
  if (scrollY < expo.offsetTop - VH * .5 && (e.key === 'ArrowUp' || e.key === 'ArrowLeft')) return;
  e.preventDefault();
  const d = (e.key === 'ArrowDown' || e.key === 'ArrowRight') ? 1 : -1;
  const i = scrollY < expo.offsetTop - 2 ? (d > 0 ? 0 : -1) : Math.max(0, Math.min(SL.length - 1, curSlide + d));
  // en el teléfono (o si no cabe), las flechas avanzan por el texto antes de seguir
  const E = SL[curSlide].es;
  if (E && E.flow && scrollY >= expo.offsetTop) {
    const q = (scrollY - expo.offsetTop) / STEP - posOf(E.i), n = Math.max(0, Math.min(E.x, q + d * .7));
    if (Math.abs(n - q) > .05) { scrollTo({ top: expo.offsetTop + (posOf(E.i) + n) * STEP, behavior: RM ? 'auto' : 'smooth' }); return; }
  }
  if (i < 0) { scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' }); return; }
  scrollTo({ top: expo.offsetTop + posOf(i) * STEP, behavior: RM ? 'auto' : 'smooth' });
});
/* si alguien se queda quieto mirando una foto, cae una gota */
let idle = Date.now();
['scroll', 'pointermove', 'keydown', 'touchstart'].forEach(ev => addEventListener(ev, () => { idle = Date.now(); }, { passive: true }));
setInterval(() => {
  if (RM || document.hidden || Date.now() - idle < 7000) return;
  const s = SL[curSlide]; if (!s || s.t !== 'card' || viewer.classList.contains('open')) return;
  const ph = $('.ph', s.el), r = ph.getBoundingClientRect();
  const d = document.createElement('span'); d.className = 'drop ink' + (Math.random() > .5 ? ' big' : '');
  d.style.left = (r.width * (.25 + Math.random() * .5)) + 'px'; d.style.top = (r.height * (.25 + Math.random() * .5)) + 'px';
  ph.appendChild(d); setTimeout(() => d.remove(), 1800);
  idle = Date.now() - 3500;
}, 1000);

  /* ir a una foto */
  function goTo(i) {
    scrollTo({ top: expo.offsetTop + posOf(PH[i].s) * STEP, behavior: RM ? 'auto' : 'smooth' });
  }

/* vista previa del índice */
const pv = $('#pv'), pvImg = $('img', pv);
let pvT = 0;
function pvStart(k) {
  const list = PH.filter(p => p.p === k); let j = 0;
  pvImg.src = IMG(list[0].src, 480); pv.classList.add('on');
  clearInterval(pvT);
  if (!RM) pvT = setInterval(() => { j = (j + 1) % list.length; pvImg.src = IMG(list[j].src, 480); }, 650);
}
function pvStop() { clearInterval(pvT); pv.classList.remove('on'); }

/* índice */
  const index = $('#index'), grid = $('#grid');
  /* lista de sala: una línea por proyecto; al pasar el cursor, sus fotos */
  const list = document.createElement('ol'); list.className = 'idx';
  Object.keys(CH).forEach(k => {
    const c = CH[k], n = PH.filter(p => p.p === k).length;
    const li = document.createElement('li'), b = document.createElement('button');
    b.innerHTML = `<span class="i-n">${c.n}</span><span class="i-t"${c.tEn ? ` data-i18n="ch-${k}-tt"` : ''}>${c.t}</span><span class="i-m" data-i18n="ch-${k}-m">${c.m}</span><span class="i-c">${String(n).padStart(2, '0')} <span data-i18n="idx-ph">fotos</span></span>`;
    b.addEventListener('click', () => { index.classList.remove('open'); pvStop(); goTo(PH.findIndex(p => p.p === k)); });
    if (FINE) { b.addEventListener('pointerenter', () => pvStart(k)); b.addEventListener('pointerleave', pvStop); }
    li.appendChild(b); list.appendChild(li);
  });
  grid.appendChild(list);
  $('#idx-n').textContent = PH.length;
  $('#open-index').onclick = () => { index.classList.add('open'); index.hidden = false; };
  $('#close-index').onclick = () => index.classList.remove('open');

  /* visor */
  const vImg = $('#v-img');
  let vi = 0;
  function show(i, d = 0) {
    if (i < 0 || i >= PH.length) return; vi = i; const ph = PH[i];
    vImg.src = IMG(ph.src, innerWidth < 760 ? 960 : 1600); vImg.alt = altOf(ph);
    $('#v-n').textContent = String(i + 1).padStart(2, '0') + ' / ' + String(PH.length).padStart(2, '0') + ' · ' + TT(ph.p);
    $('#v-p').textContent = (LANG === 'en' && EN['cap-' + i]) || CAPS[i] || '';
    $('#v-prev').style.visibility = i === 0 ? 'hidden' : '';
    $('#v-next').style.visibility = i === PH.length - 1 ? 'hidden' : '';
    if (!RM) vImg.animate([{ opacity: 0, transform: `translateX(${d * 30}px)` }, { opacity: 1, transform: 'none' }], { duration: 500, easing: 'cubic-bezier(.22,.8,.24,1)' });
  }
  function openViewer(i) { viewer.classList.add('open'); show(i); $('#v-close').focus(); req(); }
  const closeViewer = () => { viewer.classList.remove('open'); goTo(vi); req(); };
  $('#v-close').onclick = closeViewer; $('#v-stage').onclick = closeViewer;
  $('#v-prev').onclick = () => show(vi - 1, -1); $('#v-next').onclick = () => show(vi + 1, 1);
  let sx = null;
  vImg.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  vImg.addEventListener('touchend', e => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(dx) > 45) dx < 0 ? show(vi + 1, 1) : show(vi - 1, -1); });

  /* paneles */
  document.addEventListener('click', e => {
    const o = e.target.closest('[data-open]');
    if (o) { const p = document.getElementById(o.dataset.open); p.classList.add('open'); $('.sheet', p).scrollTop = 0; return; }
    const c = e.target.closest('[data-close]');
    if (c) c.closest('.panel').classList.remove('open');
  });
  addEventListener('keydown', e => {
    if (e.key === 'Escape') { $$('.panel.open').forEach(p => p.classList.remove('open')); index.classList.remove('open'); if (viewer.classList.contains('open')) closeViewer(); }
    if (viewer.classList.contains('open')) { if (e.key === 'ArrowRight') show(vi + 1, 1); if (e.key === 'ArrowLeft') show(vi - 1, -1); }
  });

  /* lluvia */
  const snd = $('#sound');
  function setSound(on, fade) {
    reel.muted = !on;
    snd.setAttribute('aria-pressed', String(on));
    $('#sound-t').textContent = soundText();
    reel.play().catch(() => {});
    if (on && fade && !RM) {
      // la lluvia entra poco a poco
      fading = true; let v = 0;
      try { reel.volume = 0; } catch (e) {}
      const iv = setInterval(() => { v = Math.min(RAIN, v + .02); try { reel.volume = v; } catch (e) {} if (v >= RAIN) { clearInterval(iv); fading = false; req(); } }, 70);
    } else if (on) { try { reel.volume = RAIN; } catch (e) {} req(); }
  }
  snd.addEventListener('click', () => setSound(reel.muted, false));

  /* entrada */
  const gate = $('#gate');
  function enter(withSound) {
    body.classList.remove('locked');
    body.classList.add('entered');
    gate.classList.add('out');
    setSound(withSound, true);
    setTimeout(() => { gate.hidden = true; }, RM ? 0 : 1400);
  }
  $('#in-sound').addEventListener('click', () => enter(true));
  $('#in-quiet').addEventListener('click', () => enter(false));
  $('#in-sound').focus({ preventScroll: true });
  scrollTo(0, 0);

  /* gotas: la portada responde al cursor y al tacto */
  let lastDrop = 0;
  function drop(x, y, big) {
    if (RM || !body.classList.contains('cover-on')) return;
    const r = cover.getBoundingClientRect();
    const d = document.createElement('span'); d.className = 'drop' + (big ? ' big' : '');
    d.style.left = (x - r.left) + 'px'; d.style.top = (y - r.top) + 'px';
    cover.appendChild(d); setTimeout(() => d.remove(), 1800);
  }
  cover.addEventListener('pointermove', e => { const t = performance.now(); if (t - lastDrop > 140) { lastDrop = t; drop(e.clientX, e.clientY, false); } });
  cover.addEventListener('pointerdown', e => drop(e.clientX, e.clientY, true));
  // de vez en cuando cae una gota sola
  setInterval(() => { if (!document.hidden && body.classList.contains('entered') && scrollY < innerHeight * .3) drop(innerWidth * (.15 + Math.random() * .7), innerHeight * (.15 + Math.random() * .6), Math.random() > .6); }, 2600);

  /* ---------- idioma: ESP / ENG ---------- */
  const EN = {
    "skip": "Skip to the photographs",
    "gate-q": "This page is meant to be heard.",
    "gate-snd": "Enter with sound",
    "gate-qt": "Enter in silence",
    "gate-hp": "Best with headphones",
    "nav-index": "Work",
    "idx-k": "Work",
    "sr-pr": "Projects",
    "idx-ph": "photos",
    "idx-f": "photographs · 7 projects",
    "nav-svc": "Services",
    "nav-about": "About",
    "bl": "Copywriter &amp; photographer",
    "hint": "Scroll",
    "close": "Close",
    "v-prev": "← Previous",
    "v-next": "Next →",
    "about-k": "About",
    "about-h": "I’m Isabel",
    "about-prose": "<p>I have a certain talent for getting distracted by things I later find hard to explain. A shadow, for instance. I can be late because of a shadow. I’m working on my punctuality; the shadow has good material.</p><p>Everyday life has its own ways of leaving me thinking. I’m going about my day and, suddenly, the light does something and now it’s personal. I like to stay there, looking until I feel. My photographs and my writing usually begin like that: something outside moves something inside me, and I get curious to see how far it goes.</p><p>I studied documentary photography, and I write. I like finding the detail that changes a story, and the words that make someone want to stay and listen.</p><p class=\"s\">Look until you feel. Then, find a way to tell it.</p>",
    "pending": "coming soon",
    "svc-k": "Services",
    "svc-h": "Three ways of paying attention",
    "svc-brand": "<li>Visual identity and logo</li><li>Brand system</li><li>Packaging and applications</li><li>Art direction</li><li>Website design</li>",
    "svc-copy": "<li>Brand voice and writing</li><li>Website copy</li><li>Newsletters and email</li><li>Product naming and microcopy</li><li>Editorial writing and essays</li>",
    "svc-copy-h": "Copywriting",
    "svc-photo-h": "Photography",
    "svc-brand-h": "Branding",
    "svc-photo": "<li>Documentary photography</li><li>Travel and editorial</li><li>Products with a story</li><li>Portraits</li><li>Photo and text projects together</li>",
    "inq": "For business inquiries, please email:",
    "svc-k2": "What I do",
    "bali-k": "01 · Bali · Essay",
    "bali-h": "Life, Walking By",
    "bali-prose": "<p>Indonesia did not come to me as a place.<br>It came as a strange mirror.</p><p>One that does not give back your face,<br>only your trembling.</p><p>Here I have felt that the sacred is not above,<br>not far, not promised.<br>It is low.<br>Street-level.<br>In the smoke rising from an offering.<br>In a woman who carries her balance as if the world on her head<br>were not a weight, but a habit.<br>In a child on a motorbike, looking at me with the eyes some moments have…<br>eyes that do not know they are already someone’s memory.</p><p>I thought I had come to look.<br>To keep images.<br>To gather beauty for later.<br>But some places will not be watched from the outside.<br>Some places ask you to surrender.<br>To die a little.<br>To let go of what you were sure of.<br>To be alive in a barer way.</p><p class=\"s\">Bali hurt me, beautifully.</p><p>I don’t take photographs to remember what I saw…<br>but to try to touch what touched me.</p><p>Because sometimes a camera does not capture a scene.<br>It captures a crack.<br>A tremor.<br>The faintest proof that there was a second<br>when the soul stepped a little out of the body<br>to see more clearly.</p><p>I don’t know who I was before this island.<br>Or I do,<br>but she already feels a little far away.</p><p>As if between temple and wind,<br>between smoke and traffic,<br>between carved gods and tangled wires,<br>I had been leaving old versions of myself<br>along the road… the way you slip out of clothes<br>that no longer belong to you.</p><p>And yet, I have never felt so close.</p><p>To life.<br>To the open weather of things.<br>To God, perhaps.<br>Or to something like God…<br>that sense that everything breathes together,<br>that even chaos has a pulse,<br>that beauty does not always caress;<br>sometimes it undoes you.</p><p>I have a feeling that when I leave,<br>it won’t only be the island I miss.</p><p>I will miss<br>the woman I was here.</p><p>The one who walked among shadows and altars<br>with her heart left a little more open.<br>The one who learned that getting lost<br>is not always a tragedy.<br>Sometimes it is a secret way home.</p><p>Indonesia gave me no answers.</p><p>It gave me questions.</p><p class=\"s\">And, strangely,<br>I leave wanting to live inside them.</p>",
    "guate-k": "02 · Guatemala · Essay",
    "guate-h": "Poetry of Places",
    "guate-prose": "<p>Once again I understood that to travel is not to move through the world.<br>It is to let the world move through you.</p><p>Because suddenly a mountain reminds you how small you are.<br>An ancient language makes the past audible.<br>And a stranger’s face hands you back something you thought was only yours…<br>sorrow, joy, hope, weariness, love.</p><p class=\"s\">We go looking for landscapes<br>and come home with kin.</p><p>I love getting lost in places I’ve never called home. Each time I step outside my life, I return to it deeper. As if the soul needed other geographies to remember it belongs to something far larger than itself.<br>Maybe that is what travel is… coming close enough to other lives to find that none of them is truly foreign.</p><p class=\"s\">The farther I go,<br>the more the world feels like home.</p>",
    "table-k": "03 · Branding",
    "table-prose": "<p>A weekly meal brand. The writing starts from a simple gesture: making room for one more at the table.</p>",
    "t-r6": "Images",
    "t-v6": "Photography and digital compositing",
    "t-r1": "Tagline",
    "t-r0": "My work",
    "t-v0": "Strategy, creative direction, visual identity, writing, digital presence and business development",
    "t-r2": "Homepage",
    "t-r3": "Product",
    "t-r4": "Checkout",
    "t-r5": "Website",
    "t-v1": "There’s Always Room for One More.",
    "t-v2": "Slow days, shared.",
    "t-v4": "Choose Six",
    "table-prose2": "<p>The Table Club celebrates the life that gathers around a table. Meals made with care, intimate gatherings, and objects that keep company with the small rituals of each day. It finds its inspiration in markets, in lived-in kitchens, in those long conversations after the meal when no one watches the clock. A way of giving time to the everyday, and letting a meal become something we carry within.</p>",
    "ch-bali-m": "Photography and essay",
    "ch-bali-s": "Life, Walking By",
    "ch-bali-r": "Read the essay",
    "ch-guate-m": "Photography and essay",
    "ch-guate-s": "Shore of Fire",
    "ch-guate-r": "Read “Poetry of Places”",
    "ch-table-m": "Founder · Brand and writing",
    "ch-table-s": "Branding and brand writing",
    "ch-table-r": "See the writing",
    "ch-js-m": "Photography · Civil wedding",
    "ch-js-s": "Jose & Stephanie",
    "ch-nat-m": "Photography · Intimate portrait",
    "ch-nat-s": "Skin and light",
    "ch-car-m": "Photography · Editorial",
    "ch-car-s": "Wash cycle",
    "ch-hil-m": "Photography · Studio portrait",
    "ch-hil-s": "A study in grey",
    "motto-tr": "Look until you feel.",
    "intro-sub": "Photography and writing for brands, publications and projects that want to tell everyday life in depth.",
    "end-thanks": "Thank you for looking slowly.",
    "end-svc": "Services",
    "end-about": "About",
    "end-back": "Back to the rain ↑",
    "cap-0": "The sacred is low. Street-level.",
    "cap-1": "Between carved gods and tangled wires.",
    "cap-2": "Eyes that do not know they are already someone’s memory.",
    "cap-3": "To be alive in a barer way.",
    "cap-4": "To stay, and look.",
    "cap-5": "Even chaos has a pulse.",
    "cap-6": "To let the world move through you.",
    "cap-7": "Something far larger than itself.",
    "cap-8": "Joy, hope, weariness, love.",
    "cap-9": "I love getting lost in places I’ve never called home.",
    "cap-10": "An ancient language makes the past audible.",
    "cap-11": "A stranger’s face hands you back something you thought was yours.",
    "cap-12": "Coming close enough to other lives.",
    "cap-13": "None of them is truly foreign.",
    "cap-14": "The farther I go, the more the world feels like home.",
    "cap-15": "Inside, a little ceremony for an ordinary day.",
    "cap-16": "Slow days, shared.",
    "cap-18": "Market Finds. Made to Share.",
  };
  Object.keys(CH).forEach(k => { if (CH[k].tEn) { EN[`ch-${k}-t`] = TTL(CH[k].tEn); EN[`ch-${k}-tt`] = CH[k].tEn; } });
  /* descripciones de las fotos en inglés (lectores de pantalla) */
  const ALT_EN = {
    "bali-01-cesta": "A woman walks down a Bali street with a basket on her head",
    "bali-04-calle": "A person carrying tubs on their head beside a statue and motorbikes",
    "bali-02-moto": "A little girl on a motorbike looks at the camera",
    "bali-07-surfista": "A surfer walks out of the water between large rocks",
    "bali-08-roca": "A rock with a flag under a dusk sky",
    "bali-05-movimiento": "A Bali street blurred by movement at nightfall",
    "guate-06-atitlan": "A boat and a helicopter over Lake Atitlán",
    "guate-09-bandera": "The Guatemalan flag on a wooden pole against the sky",
    "guate-08-saludo": "A man in a hat waves, smiling, on a brightly painted street",
    "guate-03-mural": "A woman walks past a colorful mural",
    "guate-05-canastas": "Baskets in a window beside a wall painted with birds",
    "guate-02-nina": "A little girl looks at the camera beside a window and a green post",
    "guate-10-banca": "Two women in embroidered clothing sit on a bench against a white wall",
    "guate-04-arbol": "Two women sit under a tree beside a painted square",
    "guate-01-corredor": "A shaded corridor with columns and light between the plants",
    "table-03-empaque": "An olive green Table Club paper bag",
    "table-01-mesa": "Table Club meals on the trunk of an old car",
    "table-02-olive-hour": "Olive green ceramic dishes",
    "table-05-merch": "Table Club cap and socks in their packaging",
    "js-03-camino": "The couple walk away, hand in hand, among the trees",
    "js-01-miradas": "Jose and Stephanie, hand in hand in a pine forest, look at each other and smile",
    "js-05-bosque": "The couple stand, small, in the middle of a path lined with tall pines",
    "js-02-ramo": "Stephanie, holding a bouquet of white anemones, looks to one side; Jose smiles behind her",
    "js-10-zapatos": "Jose walks through the forest carrying Stephanie’s white shoes",
    "js-06-escalinata": "Jose and Stephanie sit on the stone steps of a building, looking at each other",
    "js-07-frente": "In black and white, Stephanie kisses the forehead of Jose, who leans toward her",
    "js-08-risa": "Stephanie laughs with a slice of pizza in her hand while Jose holds the box",
    "js-09-mar": "By the sea, Jose feeds pizza to Stephanie, barefoot, her feet covered in sand",
    "nat-01-hombro": "Natalia looks over her shoulder in the sunlight, hair falling over one eye",
    "nat-03-perfil": "Natalia in profile, hair across her face, against a pale wall",
    "nat-04-sombra": "Backlit silhouette of Natalia’s profile, chin raised, the sea behind her",
    "nat-05-jersey": "In black and white, a woman pulls off a knitted sweater that covers her face",
    "car-01-lavadora": "Carmen, her back to us with a wing tattoo, reaches into a washing machine and looks at the camera over her shoulder",
    "car-03-espera": "Carmen, in a dark vest and an evil eye necklace, sits holding a hanger and looks to one side",
    "car-04-ropa": "On film, Carmen holds denim and a plaid shirt under a fluorescent tube",
    "car-05-cambio": "Carmen reads the newspaper against a wall, beside a change machine with a large dollar sign",
    "car-06-banco": "Carmen sits on a wooden bench among white tiles and coin machines, facing the camera",
    "car-07-giro": "In black and white and in motion, Carmen turns her head; hair covers her eyes and the tattoo on her back shows",
    "hil-02-pared": "Hilda in profile against a pale wall, one hand raised and the other in her pocket, looks at the camera",
    "hil-03-chaleco": "Hilda sits on the floor in a black vest and jeans, hand on her chin",
    "hil-04-tumbada": "Hilda lies on her side on the studio floor, head resting on her hand",
    "hil-05-mirada": "Hilda reclines on the floor, holding her white top, and looks at the camera",
  };
  const altOf = ph => (LANG === 'en' && ALT_EN[ph.src]) || ph.alt;
  // título, descripción y etiquetas para lectores de pantalla: [selector, atributo, inglés]
  const META_EN = [
    ['meta[name="description"]', 'content', 'Isabel Pérez, copywriter and photographer. Documentary photography, brand concept, identity and writing. Look until you feel.'],
    ['.name', 'aria-label', 'Isabel Pérez — Copywriter and photographer'],
    ['nav.ui', 'aria-label', 'Main'],
    ['#reel', 'aria-label', 'Water drops on glass, in black and white'],
    ['#expo', 'aria-label', 'Photographs'],
    ['#index', 'aria-label', 'Index of photographs'],
    ['#viewer', 'aria-label', 'Enlarged photograph'],
    ['.portrait', 'alt', 'Black and white portrait of Isabel Pérez'],
  ].map(([s, a, en]) => ({ el: $(s), a, en, es: $(s).getAttribute(a) }));
  const TITLE = { es: document.title, en: 'Isabel Pérez — Copywriter and photographer' };
  let LANG = 'es';
  function soundText() {
    return reel.muted ? (LANG === 'en' ? 'Listen to the rain' : 'Escuchar la lluvia') : (LANG === 'en' ? 'Mute' : 'Silenciar');
  }
  function setLang(l) {
    LANG = l;
    document.documentElement.lang = l;
    $$('[data-i18n]').forEach(el => {
      if (el.dataset.es === undefined) el.dataset.es = el.innerHTML;
      const v = l === 'en' ? EN[el.dataset.i18n] : el.dataset.es;
      if (v !== undefined && el.innerHTML !== v) el.innerHTML = v;
    });
    $$('[data-al-en]').forEach(el => { if (!el.dataset.alEs) el.dataset.alEs = el.getAttribute('aria-label'); el.setAttribute('aria-label', l === 'en' ? el.dataset.alEn : el.dataset.alEs); });
    essayText(); size(); req();
    document.title = TITLE[l];
    META_EN.forEach(m => m.el.setAttribute(m.a, m[l]));
    PH.forEach(ph => { $('img', ph.el).alt = altOf(ph); });
    if (lastP) $('#w-p').textContent = TT(lastP);
    $$('.langs button').forEach(b => { const on = b.dataset.lang === l; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
    $('#sound-t').textContent = soundText();
    if (viewer.classList.contains('open')) show(vi);
    try { localStorage.setItem('ip-lang', l); } catch (e) {}
  }
  $$('.langs button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
  let savedLang = null;
  try { savedLang = localStorage.getItem('ip-lang'); } catch (e) {}
  setLang(savedLang === 'en' || savedLang === 'es' ? savedLang : ((navigator.language || 'es').toLowerCase().startsWith('es') ? 'es' : 'en'));

  /* PRUEBA (paso 26): comparar letras para la voz de Isabel. No va a la página publicada */
  const LETRAS = [['Archivo', '"Archivo",sans-serif', 1, 1.5], ['EB Garamond', '"EB Garamond",serif', 1.2, 1.38], ['Newsreader', '"Newsreader",serif', 1.1, 1.45], ['Courier Prime', '"Courier Prime",monospace', .95, 1.5]];
  const bar = document.createElement('div'); bar.className = 'letras';
  bar.innerHTML = '<span>Letra</span>' + LETRAS.map((l, i) => `<button data-letra="${i}" aria-label="Letra ${i + 1}">${i + 1}</button>`).join('');
  body.appendChild(bar);
  function letra(i) {
    const l = LETRAS[i], r = document.documentElement.style; VZ = l[2];
    r.setProperty('--v', l[1]); r.setProperty('--vz', l[2]); r.setProperty('--vl', l[3]);
    $$('button', bar).forEach((b, k) => b.classList.toggle('on', k === i));
    size(); req();
    if (document.fonts) Promise.all([400, 600].map(w => document.fonts.load(w + ' 16px ' + l[1].split(',')[0]))).then(() => { size(); req(); }).catch(() => {});
  }
  bar.addEventListener('click', e => { const b = e.target.closest('button'); if (b) letra(+b.dataset.letra); });
  letra(0);
})();
