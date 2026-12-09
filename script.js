/* ==========================================================================
   Vita IV Therapy · «La gota continua»
   Todo el contenido es visible por defecto; este script solo lo mejora.
   ========================================================================== */
(() => {
  'use strict';

  /* ---------- Configuración: el número de WhatsApp vive SOLO aquí ---------- */
  const WHATSAPP_NUMBER = "529992776901";
  const waLink = (texto) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`;

  const root = document.documentElement;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(pointer: fine)').matches;
  let lang = 'es';

  /* ==========================================================================
     INGLÉS (I18N)
     ========================================================================== */
  const I18N = { en: {
    'ld.t': 'Preparing your infusion…',
    'nav.f': 'Formulas', 'nav.h': 'How it works', 'nav.d': 'At your place', 'nav.e': 'Events', 'nav.c': 'Coverage', 'nav.k': 'Contact',
    'hdr.cta': 'Book your visit', 'menu.open': 'Open menu',
    'hero.eb': 'At-home IV therapy · Mexico and Colombia',
    'hero.k': 'At-home IV therapy',
    'hero.m': '<span class="wm"><span>Less</span></span> <span class="wm"><span>rush,</span></span> <em class="em-v"><span class="wm"><span>more</span></span> <span class="wm"><span>life.</span></span></em>',
    'hero.s': 'Infusions of vitamins, minerals and antioxidants that rehydrate, revitalize and strengthen your energy. We come to your home, hotel, Airbnb or office, at any hour.',
    'hero.c1': 'Rehydrate', 'hero.c2': 'Revitalize', 'hero.c3': 'Strengthen',
    'hero.cta1': 'Book my IV therapy today', 'hero.cta2': 'See the Vita formulas',
    'chip.1': 'Vitamins', 'chip.2': 'Minerals', 'chip.3': 'Trace elements', 'chip.4': 'Antioxidants', 'chip.5': 'Micronutrients',
    'bag.l1': 'INTRAVENOUS', 'bag.l2': 'IV THERAPY',
    'st.1': 'Care with immediate response', 'st.2': 'Countries: Mexico and Colombia', 'st.3': 'Personalized formulas', 'hero.sc': 'Scroll',
    'mq.1': 'Hydration', 'mq.2': 'Energy', 'mq.3': 'Glowing skin', 'mq.4': 'Performance', 'mq.5': 'Calm', 'mq.6': 'Defenses',
    'mf.t': 'Your body doesn\'t need more rush. It needs nutrients that reach <em>straight into the bloodstream</em>. At Vita IV Therapy we bring intravenous formulas of vitamins, minerals and antioxidants to wherever you are, with professional, responsible, quality care. <em>Choose calm. Choose Vita.</em>',
    'how.eb': 'Your infusion, step by step', 'how.t': 'This is how <em>Vita</em> reaches you',
    's1.t': 'Message us', 's1.p': 'Tell us on WhatsApp how you feel and where you are. We\'re here 24 hours.',
    's2.t': 'Pick your Vita', 's2.p': 'We help you find the therapy that best fits your needs.',
    's3.t': 'We come to you', 's3.p': 'To your home, hotel, Airbnb, office or event. You just choose the place.',
    's4.t': 'Be your best self', 's4.p': 'Relax, breathe and enjoy mindful care for your health.',
    'how.cta': 'I\'m ready, let\'s start',
    'fm.eb': 'The Vita formulas', 'fm.t': 'More than 30 formulas. One priority: <em>you.</em>', 'fm.s': 'Personalized formulas for every moment of your life. Ask about all of them on WhatsApp.', 'fm.region': 'Vita formulas', 'fm.c': 'Book Now',
    'f1.n': 'Energy Boost', 'f1.p': 'Optimizes your body\'s balance, helps neutralize free radicals and powers molecular renewal from the bloodstream.', 'f1.q': 'Encourages cellular repair and radiates energy every day.',
    'f2.n': 'Living Cell', 'f2.p': 'A formula for complete skin care: support for hydration, elasticity, luminosity and the upkeep of its structure.', 'f2.q': 'More collagen. More glow. More you.',
    'f3.n': 'Max Performance', 'f3.p': 'Improves and raises your performance level and promotes fast muscle recovery.', 'f3.q': 'Don\'t compete against others: your only goal is to surpass who you were yesterday.',
    'f4.n': 'Complete Myers\'', 'f4.p': 'Orthomolecular intravenous nutrition that replenishes nutrients directly through the bloodstream, with immediate cellular absorption and maximum bioavailability.', 'f4.q': 'Cellular synergy that awakens your full vitality.',
    'f5.n': 'Iron Support', 'f5.p': 'An essential mineral of hemoglobin, which carries oxygen to every tissue. It supports focus, defenses and physical performance.', 'f5.q': 'Oxygen in every cell, energy in every step.',
    'f6.n': 'Calm & Balance', 'f6.p': 'It accompanies you through moments of anxiety, tiredness, stress, low energy and insomnia, encouraging an overall feeling of balance and relaxation.', 'f6.q': 'Calm your mind, recover your energy and smile all day.',
    'disc': 'IV therapy is a wellness service and does not replace medical care.',
    'fi.eb': 'Personalized formulas', 'fi.t': 'More than 30 formulas <em>available.</em>', 'fi.lead': 'Ask about them directly on WhatsApp.',
    'fi.cta': 'Ask about all our available formulas on WhatsApp',
    'fi.d.t': 'Estimated duration of each session', 'fi.d.b': 'Between 45 and 90 minutes', 'fi.d.p': 'The exact time is confirmed when we coordinate your visit, based on the formula you choose and your needs.',
    'fi.p.t': 'Rates, availability and full details', 'fi.p.p': 'They are shared in a personalized way through WhatsApp so we can give you the most suitable information for your case.',
    'fd.eb': 'Your ideal Vita', 'fd.t': 'What do you need today? <em>Find your Vita.</em>',
    'fd.o1': 'More energy', 'fd.o2': 'Glowing skin', 'fd.o3': 'Performance and recovery', 'fd.o4': 'Complete nutrition', 'fd.o5': 'Tiredness and low oxygen', 'fd.o6': 'Calm and rest',
    'fd.empty': 'Choose how you want to feel and we\'ll show you your Vita.', 'fd.pre': 'Your ideal Vita', 'fd.cta': 'Find my perfect Vita',
    'fd.note': 'Wellness guidance. Confirm it with our team on WhatsApp.',
    'dm.eb': 'At-home service', 'dm.t': 'Wherever you are, <em>Vita arrives.</em>',
    'dm1.w': 'Home', 'dm1.p': 'Your couch, your pace. Get your infusion without leaving home.',
    'dm2.w': 'Hotel', 'dm2.p': 'You look after yourself while traveling, too. We come right to your room.',
    'dm3.p': 'Vacation with energy: IV therapy at your rental.',
    'dm4.w': 'Office', 'dm4.p': 'A breath of wellness between meetings.',
    'dm5.w': 'Events', 'dm5.p': 'Weddings, birthdays and private gatherings with wellness included.',
    'dm.cta': 'Bring Vita to me',
    'ev.eb': 'Events and groups', 'ev.t': 'Celebrate your special moments with <em>Vita</em>',
    'ev.p': 'IV therapy to share wellness before, during or after your event.',
    'ev.p1': 'Weddings', 'ev.p2': 'Private gatherings', 'ev.p3': 'Bachelor & bachelorette parties', 'ev.p4': 'Birthdays', 'ev.p5': 'Special celebrations',
    'ev.cta': 'I want Vita at my event',
    'ev.ring': 'WEDDINGS • PRIVATE GATHERINGS • BACHELOR & BACHELORETTE PARTIES • BIRTHDAYS • SPECIAL CELEBRATIONS •',
    'ev.btn': 'Ask about group options',
    'cv.p': 'Mexico · Colombia', 'cv.eb': 'Coverage', 'cv.t': 'Mérida, Cancún, Medellín, Cartagena… <em>and more</em>',
    'cv1.s': 'Mexico · Yucatán', 'cv2.s': 'Mexico · Quintana Roo', 'cv3.s': 'Colombia', 'cv4.s': 'Colombia',
    'cv.also': 'We also serve', 'cv.o1': 'Other areas of Yucatán', 'cv.o2': 'Other areas of Quintana Roo',
    'cv.cta': 'Check availability in your location', 'cv.note': 'Message us to confirm availability in your area.',
    'cp.t': 'Among our most requested components, we highlight <em>NAD+</em>, <em>Glutathione</em>, <em>High-Dose Vitamin C</em>, <em>L-Carnitine</em>, <em>Magnesium</em>, <em>Zinc</em> and other essential nutrients present in our IV therapies.',
    'cp.p1': 'Discover some of the most requested components in our IV therapies: <strong>Glutathione</strong>, <strong>High-Dose Vitamin C</strong>, <strong>NAD+</strong>, <strong>B Complex</strong>, <strong>Vitamin B12</strong>, minerals, antioxidants and essential electrolytes. Our formulas are designed for those seeking overall well-being, advanced hydration and trusted nutritional support, accompanied by a carefully designed experience that adapts to your lifestyle.',
    'cp.p2': 'They are the preferred choice of travelers, executives, athletes and people with demanding routines who want to complement their energy, vitality, recovery, deep hydration and immune function support.',
    'cp.p3': 'At VITA IV THERAPY we bring the experience directly to you, serving hotels, resorts, villas, vacation rentals, residences and offices. If you are looking for at-home intravenous therapy, IV drip therapy, intravenous vitamins, IV hydration, NAD+ therapy, intravenous glutathione, high-dose vitamin C, wellness therapies or personalized vitamin drips, our team is ready to give you professional, personalized care adapted to your needs.',
    'sf.eb': 'Safety and trust', 'sf.t': 'Our Commitment to Your <em>Safety</em>',
    'sf.p': 'Your well-being and peace of mind are our priority. That is why we work to strict standards of quality, hygiene and professional care.',
    'sf1.t': 'Certified, qualified staff', 'sf1.p': 'All our nurses are qualified, registered professionals with specific training in intravenous therapy.',
    'sf2.t': 'Sterile, single-use materials', 'sf2.p': 'Every session uses hospital-grade disposable equipment and materials that are used only once and discarded after care.',
    'sf3.t': 'Prior professional assessment', 'sf3.p': 'Before any session we carry out an assessment to understand your needs and guide you on the available options.',
    'sf4.t': 'Hygiene and biosafety protocols', 'sf4.p': 'We follow rigorous cleaning, disinfection and safety procedures at every visit, whether at home, hotel, residence or office.',
    'sf5.t': 'Clear and transparent information', 'sf5.p': 'Before making a decision you will receive all the information you need about the session, the process and the available services.',
    'sf6.t': 'Voluntary decision, no commitment', 'sf6.p': 'The initial assessment is informational. You freely decide whether to continue after receiving all the information.',
    'so.eb': 'Instagram · Facebook · TikTok · YouTube', 'so.t': 'Vita in <em>your feed</em>',
    'so.a1': 'Vita IV Therapy Instagram post: Vita Energy Boost', 'so.a2': 'Vita IV Therapy Instagram post: Vita Living Cell for skin care', 'so.a3': 'Vita IV Therapy Instagram post: Vita Max Performance', 'so.a4': 'Vita IV Therapy Instagram post: Vita Complete Myers\'',
    'so.a5': 'Vita IV Therapy Instagram post: Vita Iron Support', 'so.a6': 'Vita IV Therapy Instagram post: Vita Calm & Balance', 'so.a7': 'Vita IV Therapy Instagram post: celebrate your special moments with Vita', 'so.a8': 'Vita IV Therapy Instagram post: intravenous therapy, less rush, more life',
    'so.cta': 'Follow us to discover the Vita experience',
    'faq.eb': 'Frequently asked questions', 'faq.t': 'We answer your <em>questions</em>', 'faq.cta': 'I have another question',
    'q1.q': 'Where do you offer the service?', 'q1.a': 'We come to your home, hotel, Airbnb, office and events in Mexico (Yucatán, Quintana Roo, Mexico City and Baja California Sur) and in Colombia (Medellín, Cali, Cartagena and Bogotá). Message us to confirm your area.',
    'q2.q': 'What are your hours?', 'q2.a': 'We\'re available 24/7. Message us on WhatsApp at any hour.',
    'q3.q': 'What is IV therapy?', 'q3.a': 'Formulas with vitamins, minerals, trace elements, antioxidants and micronutrients that rehydrate, revitalize and strengthen your energy.',
    'q4.q': 'How do I choose my formula?', 'q4.a': 'There are two ways: choose how you want to feel in <a href="#encuentra">«Find your Vita»</a> and we\'ll show you your ideal formula, or <a data-wa="Hola Vita IV Therapy, necesito ayuda para elegir mi fórmula" data-wa-en="Hi Vita IV Therapy, I need help choosing my formula" href="#contacto">message us on WhatsApp</a> and we\'ll guide you.',
    'q5.q': 'Do you serve events and groups?', 'q5.a': 'Yes: weddings, private gatherings, bachelor and bachelorette parties, birthdays and special celebrations. Ask about group options.',
    'q6.q': 'How much does it cost?', 'q6.a': 'Message us on WhatsApp and we\'ll share the details for the formula you choose.',
    'q7.q': 'Does it replace medical care?', 'q7.a': 'No. It\'s a wellness service. If you have a medical condition, check with your doctor first.',
    'ct.t1': 'Your best self begins with', 'ct.t2': 'a', 'ct.t3': 'drop',
    'ct.p': 'Tell us how you feel and where you are. We offer immediate responses on WhatsApp, at any hour.', 'ct.wa': 'Message us on WhatsApp',
    'ct.mail': 'Email', 'ct.hrs': 'Hours', 'ct.avail': 'Available 24/7 · At-home service',
    'fo.name': 'Name*', 'fo.err': 'This field is required.', 'fo.other': 'Other', 'fo.city': 'City*', 'fo.event': 'Event', 'fo.place': 'Place', 'fo.unk': 'I\'m not sure yet', 'fo.formula': 'Formula of interest', 'fo.msg': 'Message (optional)',
    'fo.submit': 'Yes, I\'m ready: book my visit', 'fo.note': 'WhatsApp will open with your message ready to send.', 'fo.ok': 'Done! We opened WhatsApp so you can send your message.',
    'ft.s': 'Your health, our priority', 'ft.wa': 'Message us on WhatsApp', 'nav.s': 'Safety', 'ft.faq': 'FAQ', 'ft.r': 'All rights reserved.', 'ft.top': 'Back to top',
    'wa.l': 'Let\'s talk?'
  }};
  const META = {
    es: { title: 'Sueroterapia a Domicilio en Cancún y Mérida | Vita IV Therapy', desc: 'Sueroterapia y vitaminas intravenosas a domicilio, hotel, Airbnb u oficina en Cancún, Mérida, Medellín y Cartagena. Atención 24/7. Agenda por WhatsApp.' },
    en: { title: 'At-Home IV Therapy in Cancún and Mérida | Vita IV Therapy', desc: 'IV therapy and intravenous vitamins at your home, hotel, Airbnb or office in Cancún, Mérida, Medellín and Cartagena. Available 24/7. Book on WhatsApp.' }
  };

  /* Guarda el texto en español original de cada elemento traducible */
  function captureSpanish() {
    $$('[data-i18n]').forEach((el) => {
      const a = el.dataset.i18nAttr;
      if (a) { if (a !== 'aria-label-x') el._es = el.getAttribute(a); }
      else el._es = el.innerHTML;
    });
  }

  /* ==========================================================================
     WhatsApp
     ========================================================================== */
  function applyWa() {
    const hasNum = !!WHATSAPP_NUMBER;
    $$('[data-wa]').forEach((a) => {
      if (!hasNum) { a.hidden = true; return; }
      const txt = lang === 'en' ? (a.dataset.waEn || a.dataset.wa) : a.dataset.wa;
      a.href = waLink(txt);
      a.target = '_blank';
      a.rel = 'noopener';
    });
    const fl = $('#waFloat');
    if (fl) fl.hidden = !hasNum;
    const submit = $('#cform button[type="submit"]');
    if (submit && !hasNum) submit.hidden = true;
  }

  /* ==========================================================================
     Idioma
     ========================================================================== */
  function splitWords(node) {
    Array.from(node.childNodes).forEach((ch) => {
      if (ch.nodeType === 3) {
        const frag = document.createDocumentFragment();
        ch.textContent.split(/(\s+)/).forEach((tok) => {
          if (!tok) return;
          if (/^\s+$/.test(tok)) frag.appendChild(document.createTextNode(' '));
          else { const s = document.createElement('span'); s.className = 'w'; s.textContent = tok; frag.appendChild(s); }
        });
        node.replaceChild(frag, ch);
      } else if (ch.nodeType === 1) splitWords(ch);
    });
  }
  let mfWords = [];
  function prepareManifest() {
    const t = $('#mfText');
    if (!t) return;
    if (!reduce) { splitWords(t); mfWords = $$('.w', t); } else mfWords = [];
    updateManifest();
  }

  function applyLang(l, save) {
    lang = l === 'en' ? 'en' : 'es';
    root.lang = lang === 'en' ? 'en' : 'es-MX';
    $$('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      const a = el.dataset.i18nAttr;
      const val = lang === 'en' && I18N.en[key] !== undefined ? I18N.en[key] : el._es;
      if (a) { if (a !== 'aria-label-x' && val != null) el.setAttribute(a, val); }
      else if (val != null) el.innerHTML = val;
    });
    document.title = META[lang].title;
    const md = $('meta[name="description"]'); if (md) md.setAttribute('content', META[lang].desc);
    const ot = $('meta[property="og:title"]'); if (ot) ot.setAttribute('content', META[lang].title);
    $$('.lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    const bg = $('#burger'); if (bg) bg.setAttribute('aria-label', lang === 'en' ? 'Open menu' : 'Abrir menú');
    if (save) { try { localStorage.setItem('vita-lang', lang); } catch (e) { /* sin almacenamiento */ } }
    prepareManifest();
    applyWa();
    renderFinder();
  }

  /* ==========================================================================
     Cargador (≤ 2.5 s) + entrada del hero
     ========================================================================== */
  const loader = $('#loader');
  function startLoader() {
    const pct = $('#ldPct'), liq = $('#ldLiq');
    const t0 = performance.now(), COUNT = 1300;
    const tick = (now) => {
      const p = clamp((now - t0) / COUNT, 0, 1);
      const e = 1 - Math.pow(1 - p, 2.2);
      if (pct) pct.textContent = String(Math.round(e * 100)).padStart(2, '0');
      if (liq) liq.style.transform = `translateY(${92 * (1 - e)}px)`;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    setTimeout(() => { if (pct) pct.textContent = '100'; loader && loader.classList.add('flood'); }, COUNT);
    setTimeout(() => { loader && loader.classList.add('is-done'); root.classList.add('ready'); setTimeout(startCounters, 700); }, 1800);
    setTimeout(() => { if (loader) { loader.hidden = true; loader.style.display = 'none'; } }, 2450);
  }

  /* ==========================================================================
     Contadores
     ========================================================================== */
  let countersStarted = false;
  function startCounters() {
    if (countersStarted) return; countersStarted = true;
    $$('.count').forEach((el) => {
      const n = +el.dataset.count;
      if (reduce) { el.textContent = n; return; }
      const state = { v: 0 };
      if (window.anime) {
        window.anime({ targets: state, v: n, round: 1, duration: 1800, easing: 'easeOutExpo', update: () => { el.textContent = state.v; } });
      } else {
        const s = performance.now();
        const f = (now) => { const p = clamp((now - s) / 1800, 0, 1); el.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(f); };
        requestAnimationFrame(f);
      }
    });
  }
  function prepCounters() {
    if (reduce) return;
    $$('.count').forEach((el) => { el.textContent = '0'; });
    setTimeout(() => { if (!countersStarted) startCounters(); }, 3800);
  }

  /* ==========================================================================
     Header, menú y progreso
     ========================================================================== */
  const hdr = $('#hdr'), burger = $('#burger'), menu = $('#menu');
  function setMenu(open) {
    if (!menu || !burger) return;
    menu.classList.toggle('is-open', open);
    menu.setAttribute('aria-hidden', String(!open));
    burger.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('menu-open', open);
  }
  burger && burger.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
  $$('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  matchMedia('(min-width:1024px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

  $$('.lang button').forEach((b) => b.addEventListener('click', () => applyLang(b.dataset.lang, true)));

  const bar = $('#bar'), tubeProg = $('#tubeProg');
  const nodes = $$('.tn');
  function placeNodes() {
    const total = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    nodes.forEach((n) => {
      const s = document.getElementById(n.dataset.for); if (!s) return;
      const y = s.getBoundingClientRect().top + window.scrollY;
      n._y = y;
      n.style.top = clamp(y / total, 0, 1) * 100 + '%';
    });
  }
  function updateProgress() {
    const y = window.scrollY;
    const total = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    const p = clamp(y / total, 0, 1);
    if (bar) bar.style.setProperty('--p', p.toFixed(4));
    if (tubeProg) tubeProg.style.setProperty('--p', p.toFixed(4));
    nodes.forEach((n) => n.classList.toggle('on', n._y !== undefined && y + innerHeight * 0.45 >= n._y));
    if (hdr) hdr.classList.toggle('is-small', y > 80); /* el encabezado queda siempre fijo y visible */
  }

  /* ==========================================================================
     Revelado con respaldo por geometría
     ========================================================================== */
  const reveals = $$('.reveal');
  let io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach((el) => io.observe(el));
  }
  function revealByGeometry() {
    reveals.forEach((el) => {
      if (el.classList.contains('is-in')) return;
      const r = el.getBoundingClientRect();
      if (r.top < innerHeight * 0.92) { el.classList.add('is-in'); if (io) io.unobserve(el); }
    });
  }

  /* ==========================================================================
     HERO · tilt 3D, partículas
     ========================================================================== */
  const hero = $('#hero'), sceneRot = $('#sceneRot');
  let heroVisible = true;
  let tx = 0, ty = 0, cx = 0, cy = 0, tiltRunning = false;
  function tiltLoop() {
    cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
    if (sceneRot) sceneRot.style.transform = `rotateY(${cx.toFixed(2)}deg) rotateX(${cy.toFixed(2)}deg)`;
    if (heroVisible) requestAnimationFrame(tiltLoop); else tiltRunning = false;
  }
  function initTilt() {
    if (!hero || !sceneRot || !finePointer || reduce) return;
    hero.addEventListener('pointermove', (e) => { tx = (e.clientX / innerWidth - 0.5) * 20; ty = -(e.clientY / innerHeight - 0.5) * 12; });
    hero.addEventListener('pointerleave', () => { tx = 0; ty = 0; });
    tiltRunning = true; requestAnimationFrame(tiltLoop);
  }

  const fx = $('#fx');
  const ctx = fx && fx.getContext ? fx.getContext('2d') : null;
  let W = 0, H = 0, dpr = 1, parts = [];
  const mouse = { x: -999, y: -999 };
  const PAL = ['0,179,207', '246,199,164', '255,255,255', '0,154,180'];
  let fxRunning = false;
  function sizeFx() {
    if (!ctx || !hero) return;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = hero.offsetWidth; H = hero.offsetHeight;
    fx.width = Math.round(W * dpr); fx.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = innerWidth < 768 ? 34 : 70;
    parts = Array.from({ length: n }, () => ({
      x: Math.random() * W, y: Math.random() * H, r: 1.5 + Math.random() * 3.5,
      vy: 0.15 + Math.random() * 0.45, ph: Math.random() * 6.28, amp: 8 + Math.random() * 24,
      c: PAL[(Math.random() * PAL.length) | 0], a: 0.25 + Math.random() * 0.45, ox: 0, oy: 0
    }));
    if (reduce) drawFx(0, true);
  }
  function drawFx(t, still) {
    if (!ctx) return;
    ctx.clearRect(0, 0, W, H);
    parts.forEach((p) => {
      if (!still) {
        p.y -= p.vy;
        if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; }
        const px = p.x + Math.sin(t * 0.0009 + p.ph) * p.amp + p.ox;
        const py = p.y + p.oy;
        const dx = px - mouse.x, dy = py - mouse.y, d2 = dx * dx + dy * dy;
        if (d2 < 14400 && d2 > 1) { const d = Math.sqrt(d2), f = (120 - d) / 120; p.ox += (dx / d) * f * 3; p.oy += (dy / d) * f * 3; }
        p.ox *= 0.94; p.oy *= 0.94;
        p._px = px; p._py = py;
      } else { p._px = p.x; p._py = p.y; }
      ctx.beginPath();
      ctx.fillStyle = `rgba(${p.c},${p.a})`;
      ctx.arc(p._px, p._py, p.r, 0, 6.283);
      ctx.fill();
      ctx.beginPath();
      ctx.fillStyle = 'rgba(255,255,255,.55)';
      ctx.arc(p._px - p.r * 0.3, p._py - p.r * 0.3, p.r * 0.28, 0, 6.283);
      ctx.fill();
    });
  }
  function fxLoop(t) {
    if (!heroVisible || document.hidden) { fxRunning = false; return; }
    drawFx(t, false);
    requestAnimationFrame(fxLoop);
  }
  function startFx() {
    if (!ctx || reduce || fxRunning) return;
    fxRunning = true; requestAnimationFrame(fxLoop);
  }
  function initFx() {
    if (!ctx || !hero) return;
    sizeFx();
    hero.addEventListener('pointermove', (e) => { const r = hero.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
    hero.addEventListener('pointerleave', () => { mouse.x = -999; mouse.y = -999; });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((en) => {
        heroVisible = en[0].isIntersecting;
        if (heroVisible) { startFx(); if (!tiltRunning && finePointer && !reduce) { tiltRunning = true; requestAnimationFrame(tiltLoop); } }
      }).observe(hero);
    }
    document.addEventListener('visibilitychange', () => { if (!document.hidden) startFx(); });
    startFx();
  }

  /* ==========================================================================
     Marquees (cinta de valor y redes), reaccionan a la velocidad del scroll
     ========================================================================== */
  const marq = [];
  function buildMarquee(row, innerClass, totalSets, base, k, skewK) {
    const set = row.firstElementChild;
    if (!set) return;
    const inner = document.createElement('div');
    inner.className = innerClass;
    row.appendChild(inner);
    inner.appendChild(set);
    for (let i = 1; i < totalSets; i++) {
      const c = set.cloneNode(true);
      c.setAttribute('aria-hidden', 'true');
      $$('img', c).forEach((im) => { im.alt = ''; im.removeAttribute('data-i18n'); im.removeAttribute('data-i18n-attr'); });
      inner.appendChild(c);
    }
    const m = { row, inner, set, dir: +row.dataset.dir || -1, base, k, skewK, x: 0, w: 0, vis: true, paused: false };
    if ('IntersectionObserver' in window) new IntersectionObserver((en) => { m.vis = en[0].isIntersecting; }).observe(row);
    row.addEventListener('pointerenter', () => { if (row.classList.contains('so-row')) m.paused = true; });
    row.addEventListener('pointerleave', () => { m.paused = false; });
    marq.push(m);
  }
  function measureMarquee() {
    marq.forEach((m) => {
      m.w = m.set.getBoundingClientRect().width;
      if (m.w > 0) {
        if (m.dir < 0) { while (m.x <= -m.w) m.x += m.w; if (m.x > 0) m.x = 0; }
        else { if (m.x >= 0 || m.x < -m.w) m.x = -m.w * 0.5; }
      }
      applyMarquee(m, 0);
    });
  }
  function applyMarquee(m, sk) {
    m.inner.style.transform = `translate3d(${m.x.toFixed(2)}px,0,0)${sk ? ` skewX(${sk.toFixed(2)}deg)` : ''}`;
  }
  let mLastY = window.scrollY, mVel = 0, mLast = performance.now(), mqRunning = false;
  function mqLoop(now) {
    const dt = clamp(now - mLast, 1, 60) / 16.67; mLast = now;
    const y = window.scrollY; const dy = y - mLastY; mLastY = y;
    mVel += (dy - mVel) * 0.1;
    marq.forEach((m) => {
      if (!m.vis || m.paused || !m.w) return;
      const sp = m.base + Math.min(40, Math.abs(mVel)) * m.k;
      m.x += m.dir * sp * dt;
      if (m.dir < 0 && m.x <= -m.w) m.x += m.w;
      if (m.dir > 0 && m.x >= 0) m.x -= m.w;
      applyMarquee(m, m.skewK ? clamp(mVel * m.skewK * -m.dir * -1, -9, 9) : 0);
    });
    requestAnimationFrame(mqLoop);
  }
  function initMarquees() {
    $$('[data-mq]').forEach((r, i) => buildMarquee(r, 'mq-inner', 3, i ? 0.5 : 0.7, 0.35, 0.22));
    $$('[data-row]').forEach((r, i) => buildMarquee(r, 'so-inner', 4, 0.55 + i * 0.05, 0, 0));
  }

  /* ==========================================================================
     Manifiesto (scrub palabra por palabra + gota que se llena)
     ========================================================================== */
  const mf = $('#manifiesto'), mfLiq = $('#mfLiq'), mfDrop = $('.mf-drop');
  function updateManifest() {
    if (!mf) return;
    const r = mf.getBoundingClientRect();
    const total = Math.max(1, r.height - innerHeight);
    let p = clamp(-r.top / total, 0, 1);
    if (reduce) p = 1;
    const n = mfWords.length;
    mfWords.forEach((w, i) => {
      const o = 0.16 + 0.84 * clamp(p * n * 1.1 - i, 0, 1);
      w.style.opacity = o.toFixed(2);
    });
    const pl = clamp(p / 0.95, 0, 1);
    if (mfLiq) mfLiq.style.transform = `translateY(${((1 - pl) * 260).toFixed(1)}px)`;
    if (mfDrop) { if (p > 0.97) mfDrop.classList.add('is-full'); else if (p < 0.9) mfDrop.classList.remove('is-full'); }
  }

  /* ==========================================================================
     Cómo funciona (tubo que se llena)
     ========================================================================== */
  const stepsEl = $('#steps'), tubeFill = $('#tubeFill'), stepEls = $$('.step');
  function updateSteps() {
    if (!stepsEl || !tubeFill) return;
    const r = stepsEl.getBoundingClientRect();
    const mid = innerHeight * 0.6;
    const h = clamp((mid - r.top - 24) / Math.max(1, r.height - 48), 0, 1);
    tubeFill.style.setProperty('--h', (h * 100).toFixed(2) + '%');
    stepEls.forEach((s) => {
      const nd = $('.node', s); if (!nd) return;
      s.classList.toggle('on', nd.getBoundingClientRect().top + 24 < mid);
    });
  }

  /* ==========================================================================
     Fórmulas (carrusel anclado en escritorio, scroll-snap en móvil)
     ========================================================================== */
  const fm = $('#formulas'), track = $('#fmTrack'), panels = $$('.panel', track || document);
  const fmNum = $('#fmNum'), fmBar = $('#fmBar');
  let pinned = false, maxX = 0, fmIdx = -1;
  const pinQuery = matchMedia('(min-width:1024px)');
  function setupFm() {
    if (!fm || !track) return;
    const want = pinQuery.matches && !reduce;
    if (want) {
      fm.classList.add('fm-pinned'); pinned = true;
      measureFm();
    } else {
      fm.classList.remove('fm-pinned'); pinned = false;
      track.style.transform = ''; fm.style.height = '';
    }
    updateFm();
  }
  function measureFm() {
    if (!pinned) return;
    maxX = Math.max(0, track.scrollWidth - innerWidth);
    fm.style.height = (maxX + innerHeight) + 'px';
  }
  function updateFm() {
    if (!fm || !track || !panels.length) return;
    let p = 0;
    if (pinned) {
      const r = fm.getBoundingClientRect();
      p = clamp(-r.top / Math.max(1, maxX), 0, 1);
      track.style.transform = `translate3d(${(-p * maxX).toFixed(1)}px,0,0)`;
      if (fmBar) fmBar.style.setProperty('--fp', p.toFixed(4));
    }
    const vc = innerWidth / 2; let best = 0, bd = Infinity;
    panels.forEach((pn, i) => {
      const r = pn.getBoundingClientRect();
      const c = r.left + r.width / 2;
      const d = (c - vc) / r.width;
      pn.style.setProperty('--k', clamp(1 - Math.abs(d) * 1.15, 0, 1).toFixed(3));
      pn.style.setProperty('--ry', (clamp(-d, -1, 1) * 26).toFixed(1) + 'deg');
      if (Math.abs(c - vc) < bd) { bd = Math.abs(c - vc); best = i; }
    });
    if (best !== fmIdx) {
      fmIdx = best;
      fm.style.setProperty('--fm-bg', panels[best].dataset.tint || '#E4F3F7');
      if (fmNum) fmNum.textContent = String(best + 1).padStart(2, '0');
      if (!pinned && fmBar) fmBar.style.setProperty('--fp', ((best + 1) / panels.length).toFixed(3));
    }
  }
  track && track.addEventListener('scroll', () => requestAnimationFrame(updateFm), { passive: true });

  /* ==========================================================================
     Encuentra tu Vita
     ========================================================================== */
  const fdOut = $('#fdOut'), fdEmpty = $('#fdEmpty'), fdName = $('#fdName'), fdQuote = $('#fdQuote'), fdCta = $('#fdCta'), mbLiq = $('#mbLiq');
  let fdIdx = -1;
  function renderFinder() {
    if (fdIdx < 0 || !panels[fdIdx]) return;
    const pn = panels[fdIdx];
    const nameEl = $('h3 span:not(.vp)', pn), qEl = $('.panel-q', pn);
    const name = nameEl ? nameEl.textContent.trim() : '';
    fdName.textContent = 'Vita ' + name;
    fdQuote.textContent = qEl ? qEl.textContent.trim() : '';
    const pb = pn.querySelector('a.btn');
    fdCta.dataset.wa = pb ? pb.dataset.wa : 'Hola, quiero información de Vita ' + name;
    fdCta.dataset.waEn = pb ? pb.dataset.waEn : 'Hi, I\'d like info about Vita ' + name;
    const col = pn.style.getPropertyValue('--lb').trim();
    if (mbLiq && col) mbLiq.style.setProperty('--c', col);
    applyWa();
  }
  $$('input[name="need"]').forEach((inp) => inp.addEventListener('change', () => {
    fdIdx = +inp.value;
    if (fdEmpty) fdEmpty.hidden = true;
    const was = fdOut.hidden;
    fdOut.hidden = false;
    if (!was) fdOut.classList.remove('is-on');
    renderFinder();
    requestAnimationFrame(() => requestAnimationFrame(() => fdOut.classList.add('is-on')));
  }));

  /* ==========================================================================
     A domicilio (acordeón)
     ========================================================================== */
  const dps = $$('.dp');
  function activateDp(dp, force) {
    if (dp.classList.contains('active') && !force) return;
    dps.forEach((o) => {
      const on = o === dp;
      o.classList.toggle('active', on);
      const b = $('.dp-h', o); if (b) b.setAttribute('aria-expanded', String(on));
      if (!on) o.classList.remove('drawing');
    });
    dp.classList.remove('drawing');
    void dp.offsetWidth;
    dp.classList.add('drawing');
  }
  dps.forEach((dp) => {
    const btn = $('.dp-h', dp);
    btn.addEventListener('click', () => activateDp(dp));
    btn.addEventListener('focus', () => activateDp(dp));
    if (finePointer) dp.addEventListener('pointerenter', () => { if (pinQuery.matches) activateDp(dp); });
    dp.addEventListener('pointermove', (e) => {
      const r = dp.getBoundingClientRect();
      dp.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      dp.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  /* ==========================================================================
     Cobertura (relleno por cruce con el centro)
     ========================================================================== */
  const cvNames = $$('.cv-name');
  function updateCoverage() {
    if (reduce) return;
    cvNames.forEach((n) => {
      const r = n.getBoundingClientRect();
      const p = clamp((innerHeight * 0.78 - r.top) / (innerHeight * 0.4), 0, 1);
      n.style.setProperty('--p', p.toFixed(3));
    });
  }

  /* Zonas de atención por ciudad: mismo desplegable animado que el FAQ (openFaq / closeFaq) */
  $$('.cv-d').forEach((d) => {
    $('summary', d).addEventListener('click', (e) => {
      e.preventDefault();
      if (d.classList.contains('is-open')) closeFaq(d); else openFaq(d);
      /* la página cambia de alto: reubica el tubo de progreso y el relleno de los nombres */
      setTimeout(() => { placeNodes(); requestUpdate(); }, 560);
    });
  });

  /* ==========================================================================
     Redes · tilt 3D
     ========================================================================== */
  if (finePointer && !reduce) {
    $$('.so-card').forEach((card) => {
      const inn = $('.so-in', card);
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        inn.style.setProperty('--ry', (((e.clientX - r.left) / r.width - 0.5) * 16).toFixed(1) + 'deg');
        inn.style.setProperty('--rx', ((0.5 - (e.clientY - r.top) / r.height) * 16).toFixed(1) + 'deg');
      });
      card.addEventListener('pointerleave', () => { inn.style.setProperty('--ry', '0deg'); inn.style.setProperty('--rx', '0deg'); });
    });
  }

  /* ==========================================================================
     FAQ animado
     ========================================================================== */
  const faqs = $$('.faq details');
  function openFaq(d) { d.open = true; requestAnimationFrame(() => requestAnimationFrame(() => d.classList.add('is-open'))); }
  function closeFaq(d) { d.classList.remove('is-open'); setTimeout(() => { if (!d.classList.contains('is-open')) d.open = false; }, 520); }
  faqs.forEach((d) => {
    if (d.open) d.classList.add('is-open');
    $('summary', d).addEventListener('click', (e) => {
      e.preventDefault();
      if (d.classList.contains('is-open')) closeFaq(d);
      else { faqs.forEach((o) => { if (o !== d && o.classList.contains('is-open')) closeFaq(o); }); openFaq(d); }
    });
  });

  /* ==========================================================================
     Formulario → WhatsApp
     ========================================================================== */
  const form = $('#cform');
  if (form) {
    const fields = $$('.fld', form);
    fields.forEach((f) => {
      const c = $('input,select,textarea', f);
      const sync = () => f.classList.toggle('filled', !!c.value);
      c.addEventListener('change', sync); c.addEventListener('input', () => { sync(); f.classList.remove('invalid'); });
    });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!WHATSAPP_NUMBER) return;
      const nameEl = $('#f-name'), city = $('#f-city'), place = $('#f-place'), formula = $('#f-formula');
      const name = nameEl.value.trim(), msg = $('#f-msg').value.trim();
      let ok = true;
      [[nameEl, !name], [city, !city.value]].forEach(([el, bad]) => {
        el.closest('.fld').classList.toggle('invalid', bad); if (bad) ok = false;
      });
      if (!ok) { const first = $('.fld.invalid input, .fld.invalid select', form); if (first) first.focus(); return; }
      const opt = (s) => (s.value ? s.options[s.selectedIndex].textContent.trim() : '');
      const cityT = opt(city), placeT = opt(place);
      const unknown = !formula.value || formula.value === 'Aún no lo sé';
      const formulaT = unknown ? '' : 'Vita ' + opt(formula);
      let text;
      if (lang === 'en') {
        text = `Hi, I'm ${name}. I'm in ${cityT}${placeT ? ` (${placeT})` : ''} and ${unknown ? "I'd like help choosing the right formula" : `I'm interested in ${formulaT}`}.${msg ? ' ' + msg : ''}`;
      } else {
        text = `Hola, soy ${name}. Estoy en ${cityT}${placeT ? ` (${placeT})` : ''} y ${unknown ? 'me gustaría que me orienten sobre qué fórmula elegir' : `me interesa ${formulaT}`}.${msg ? ' ' + msg : ''}`;
      }
      const url = waLink(text);
      const w = window.open(url, '_blank', 'noopener');
      if (!w) window.location.href = url;
      const sent = $('#sent');
      if (sent) {
        sent.hidden = false;
        const hide = () => { sent.hidden = true; form.reset(); fields.forEach((f) => f.classList.remove('filled')); };
        sent.onclick = hide;
        setTimeout(hide, 6500);
      }
    });
  }

  /* ==========================================================================
     Botones: magnético + ondulación
     ========================================================================== */
  $$('.btn').forEach((b) => {
    b.addEventListener('click', (e) => {
      if (reduce) return;
      const r = b.getBoundingClientRect();
      const s = Math.max(r.width, r.height);
      const sp = document.createElement('span');
      sp.className = 'rip';
      sp.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`;
      b.appendChild(sp);
      setTimeout(() => sp.remove(), 750);
    });
  });
  if (finePointer && !reduce) {
    $$('[data-magnetic]').forEach((b) => {
      b.addEventListener('pointermove', (e) => {
        const r = b.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width - 0.5) * 16, y = ((e.clientY - r.top) / r.height - 0.5) * 16;
        b.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
      });
      b.addEventListener('pointerleave', () => { b.style.transform = ''; });
    });
  }

  /* ==========================================================================
     Varios
     ========================================================================== */
  const toTop = $('#toTop');
  toTop && toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));
  setTimeout(() => { const l = $('#waLabel'); if (l) { l.classList.add('show'); setTimeout(() => l.classList.remove('show'), 7000); } }, 6000);

  /* ==========================================================================
     Un solo rAF por scroll
     ========================================================================== */
  let ticking = false;
  function update() {
    ticking = false;
    updateProgress();
    updateManifest();
    updateSteps();
    updateFm();
    updateCoverage();
    revealByGeometry();
  }
  function requestUpdate() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', () => {
    setupFm(); measureFm(); measureMarquee(); sizeFx(); placeNodes(); requestUpdate();
  });

  /* ==========================================================================
     Arranque
     ========================================================================== */
  function init() {
    initMarquees();
    captureSpanish();
    prepCounters();
    let pref = 'es';
    try { pref = localStorage.getItem('vita-lang') || 'es'; } catch (e) { /* nada */ }
    const q = new URLSearchParams(location.search).get('lang');
    if (q === 'en' || q === 'es') pref = q;
    applyLang(pref === 'en' ? 'en' : 'es', false);
    setupFm();
    pinQuery.addEventListener('change', () => { setupFm(); requestUpdate(); });
    initTilt(); initFx();
    const first = dps[0]; if (first) { first.classList.add('drawing'); }
    placeNodes(); measureMarquee();
    update();
    if (!reduce) requestAnimationFrame(mqLoop);
    if (!reduce) startLoader();
    else {
      if (loader) { loader.hidden = true; loader.style.display = 'none'; }
      root.classList.add('ready'); startCounters();
    }
    setTimeout(() => { revealByGeometry(); }, 2000);
    setTimeout(() => { revealByGeometry(); measureFm(); placeNodes(); measureMarquee(); update(); }, 3200);
    window.addEventListener('load', () => { measureFm(); placeNodes(); measureMarquee(); update(); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { measureFm(); measureMarquee(); placeNodes(); update(); });
  }
  init();
})();
