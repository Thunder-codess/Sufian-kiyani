/* =========================================================
   SMOOTH SCROLL — Lenis
   ========================================================= */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduceMotion && window.Lenis) {
  const lenis = new Lenis({ duration: 1.05, easing: t => 1 - Math.pow(1 - t, 3), smoothWheel: true });

  if (window.gsap && window.ScrollTrigger) {
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(time => { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);
  } else {
    function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
  }

  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id.length > 1 && document.querySelector(id)) {
        e.preventDefault();
        lenis.scrollTo(id, { offset: -20 });
      }
    });
  });
}

/* =========================================================
   DATA
   ========================================================= */
const testimonials = [
  { name: "Marcus Feld", role: "Founder, FameTrap AI", text: "Shipped our avatar pipeline in six weeks flat — code quality that survived three funding rounds of scrutiny.", img: "https://i.pravatar.cc/80?img=12" },
  { name: "Aisha Noor", role: "CxR Systems, PM", text: "Rare combination — moves fast, still writes tests. Our uptime hasn't dropped below 99.9% since he joined.", img: "https://i.pravatar.cc/80?img=32" },
  { name: "Daniel Cho", role: "CTO, Orbix Crypto", text: "Rebuilt our matching engine under load without a single day of downtime during migration.", img: "https://i.pravatar.cc/80?img=15" },
  { name: "Sana Iqbal", role: "Head of Product, Manara", text: "Turned a rough Figma file into a shippable app in three weeks — pixel-accurate, zero drama.", img: "https://i.pravatar.cc/80?img=45" },
  { name: "Owen Blake", role: "Founder, Orion School", text: "Understood our admissions workflow better than we did. Cut processing time by 40%.", img: "https://i.pravatar.cc/80?img=53" },
  { name: "Priya Shah", role: "COO, Radiant AI", text: "He doesn't just ship features, he ships systems that don't page you at 3am.", img: "https://i.pravatar.cc/80?img=26" },
  { name: "Tom Reyes", role: "Indie founder", text: "Best freelance hire I've made. Communicative, fast, and the code reads like documentation.", img: "https://i.pravatar.cc/80?img=60" },
  { name: "Lea Fischer", role: "VP Eng, Speech Co", text: "Refactored our legacy MERN stack for scale without a rewrite. Textbook execution.", img: "https://i.pravatar.cc/80?img=48" },
];

const work = [
  {
    tag: "AI · Video", idx: "01", tint: "#2a2f1a",
    title: "FameTrap AI",
    desc: "AI avatar and ultra-realistic video replacement engine — training, inference and Stripe-metered billing for creators.",
    stack: ["Next.js", "FastAPI", "Stable Diffusion", "Runpod"],
    caseStudy: "#", site: "#", live: "#",
    img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
  },
  {
    tag: "Interior · Design", idx: "02", tint: "#1a2129",
    title: "Manara Design",
    desc: "Interior design studio site — mood boards, floor plans and a 3D visualization suite for modern workspaces.",
    stack: ["Nuxt", "Three.js", "Sanity CMS"],
    caseStudy: "#", site: "#",
    img: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&h=400&fit=crop",
  },
  {
    tag: "Edtech · SaaS", idx: "03", tint: "#291a29",
    title: "The Orion School",
    desc: "AI-assisted school management — admissions, academics and day-to-day operations in one console.",
    stack: ["React", "Node", "PostgreSQL", "Redis"],
    caseStudy: "#", site: "#",
    img: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&h=400&fit=crop",
  },
  {
    tag: "Fintech · CRM", idx: "04", tint: "#1a2926",
    title: "Radiant AI · CxR Systems",
    desc: "Alert-tuning automation and pattern-CRM that cut response overhead for a distributed ops team.",
    stack: ["Vue", "Django", "Celery", "AWS"],
    caseStudy: "#",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
  },
  {
    tag: "Web3 · Fintech", idx: "05", tint: "#291a1a",
    title: "Orbix Crypto",
    desc: "Custom trading engine and USD off-ramp — real-time order book, backed by investor Ali G.",
    stack: ["Solidity", "Go", "WebSockets"],
    caseStudy: "#", site: "#",
    img: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=600&h=400&fit=crop",
  },
];

const timeline = [
  { role: "Full Stack Developer", company: "Speech", date: "Remote · 2024 — Now",
    desc: "Delivered 50+ MERN-stack applications with $127K in lifetime billing. Built a custom real-time collaboration platform with MediaSoup, Yjs and MongoDB — sub-200ms sync at 300+ concurrent editors." },
  { role: "Product Head", company: "Digital XL, PK", date: "Islamabad · 2023 — 2024",
    desc: "Owned product roadmap for a 12-person studio. Shipped conversational commerce and multi-tenant checkout across three verticals, growing recurring client base 3x." },
  { role: "Senior Backend Developer", company: "CxR Systems", date: "Remote · 2022 — 2023",
    desc: "Designed alert-correlation architecture across Docker, Kafka, MongoDB and PostgreSQL. Cut mean-time-to-resolution by 34% for a distributed monitoring platform." },
  { role: "Frontend Engineer", company: "Manara Design", date: "Contract · 2022",
    desc: "Rebuilt the studio's marketing site and internal 3D visualization tool from Figma to production in three weeks." },
  { role: "Founding Engineer", company: "Orbix Crypto", date: "Remote · 2021 — 2022",
    desc: "Built the initial trading engine, wallet custody flow and compliance-friendly USD on/off ramp for a seed-stage exchange." },
];

const stackChips = [
  ["React", "frontend"], ["Next.js", "frontend"], ["TypeScript", "language"], ["Node.js", "backend"],
  ["Python", "language"], ["FastAPI", "backend"], ["PostgreSQL", "database"], ["MongoDB", "database"],
  ["Redis", "cache"], ["Docker", "infra"], ["AWS", "infra"], ["Stripe", "payments"],
  ["Tailwind", "styling"], ["GraphQL", "api"], ["Kafka", "messaging"], ["Vercel", "deploy"],
];

const proof = [
  { name: "Marcus Feld", role: "Top Rated · Full-Stack MERN + SaaS + AI", text: "Full-stack developer with $127K in lifetime billing and 50+ shipped MERN, SaaS and AI projects across finance, edtech and creator tooling.", img: "https://i.pravatar.cc/80?img=12" },
  { name: "Aisha Noor", role: "CxR Systems · PM", text: "Best engineer we've contracted this year. Documentation alone made onboarding trivial for the next hire.", img: "https://i.pravatar.cc/80?img=32" },
  { name: "Daniel Cho", role: "Orbix · CTO", text: "Handles ambiguity well — comes back with three options and a clear recommendation, every time.", img: "https://i.pravatar.cc/80?img=15" },
];

/* =========================================================
   RENDER
   ========================================================= */
function starRow() { return '★★★★★'; }

function renderTestimonials() {
  const track = document.getElementById('testiTrack');
  const set = [...testimonials, ...testimonials];
  track.innerHTML = set.map(t => `
    <div class="t-card">
      <div class="stars">${starRow()}</div>
      <p>&ldquo;${t.text}&rdquo;</p>
      <div class="t-who">
        <img src="${t.img}" alt="" loading="lazy">
        <div><div class="name">${t.name}</div><div class="role">${t.role}</div></div>
      </div>
    </div>`).join('');
}

function renderWork() {
  const list = document.getElementById('workList');
  list.innerHTML = work.map((w, i) => `
    <article class="work-card" data-reveal>
      <div class="wc-info">
        <div class="wc-top"><span class="wc-index">${w.idx}</span><span class="wc-tag">${w.tag}</span></div>
        <h3>${w.title}</h3>
        <p>${w.desc}</p>
        <div class="wc-links">
          <a href="${w.caseStudy}">Case study <i>→</i></a>
          ${w.site ? `<a href="${w.site}">Visit site ↗</a>` : ''}
          ${w.live ? `<a href="${w.live}">Live demo ↗</a>` : ''}
        </div>
        <div class="wc-stack">${w.stack.map(s => `<span>${s}</span>`).join('')}</div>
      </div>
      <div class="wc-media" style="--tint:${w.tint}">
        <img src="${w.img}" alt="${w.title}" class="wc-shot" loading="lazy">
      </div>
    </article>`).join('');
}

function renderTimeline() {
  const el = document.getElementById('timeline');
  el.innerHTML = timeline.map(t => `
    <div class="tl-item" data-reveal>
      <div class="tl-head">
        <span class="tl-role">${t.role}</span>
        <span class="tl-company">${t.company}</span>
        <span class="tl-date">${t.date}</span>
      </div>
      <p>${t.desc}</p>
    </div>`).join('');
}

function renderStack() {
  const mk = arr => arr.map(([n]) => `<div class="chip"><b>${n}</b></div>`).join('');
  document.getElementById('stackTrackA').innerHTML = mk([...stackChips, ...stackChips]);
  document.getElementById('stackTrackB').innerHTML = mk([...stackChips.slice().reverse(), ...stackChips.slice().reverse()]);
}

function renderProof() {
  const el = document.getElementById('proofGrid');
  el.innerHTML = proof.map(p => `
    <div class="p-card" data-reveal>
      <div class="stars">${starRow()}</div>
      <p>&ldquo;${p.text}&rdquo;</p>
      <div class="p-who">
        <img src="${p.img}" alt="" loading="lazy">
        <div><div class="name">${p.name}</div><div class="role">${p.role}</div></div>
      </div>
    </div>`).join('');
}

renderTestimonials();
renderWork();
renderTimeline();
renderStack();
renderProof();

/* =========================================================
   CONSOLE TYPING ANIMATION
   ========================================================= */
const logLines = [
  ['$ git push origin main', ''],
  ['→ Running test suite...', ''],
  ['✓ 214 tests passed', 'ok'],
  ['→ Building production bundle', ''],
  ['✓ Build complete in 4.2s', 'ok'],
  ['→ Deploying to <span class="path">edge.sufiankiyani.dev</span>', ''],
  ['✓ Deployed — 99.98% uptime', 'ok'],
];

function typeConsole() {
  const body = document.getElementById('consoleBody');
  if (!body) return;
  body.innerHTML = '<span class="console-cursor">▊</span>';
  let i = 0;
  const cursor = () => body.querySelector('.console-cursor');
  function next() {
    if (i >= logLines.length) {
      setTimeout(() => { body.innerHTML = '<span class="console-cursor">▊</span>'; i = 0; next(); }, 2400);
      return;
    }
    const [text, cls] = logLines[i];
    const line = document.createElement('div');
    line.className = 'ln' + (cls ? ' ' + cls : '');
    line.innerHTML = text;
    body.insertBefore(line, cursor());
    i++;
    setTimeout(next, 420);
  }
  next();
}
typeConsole();

/* =========================================================
   COUNT-UP NUMBERS
   ========================================================= */
function countUp(el) {
  const target = parseFloat(el.dataset.count);
  const decimals = parseInt(el.dataset.decimal || '0');
  const prefix = el.dataset.prefix || '';
  const dur = 1400;
  const start = performance.now();
  function tick(now) {
    const p = Math.min(1, (now - start) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    const val = target * eased;
    el.textContent = prefix + val.toFixed(decimals);
    if (p < 1) requestAnimationFrame(tick);
    else el.textContent = prefix + target.toFixed(decimals);
  }
  requestAnimationFrame(tick);
}

/* =========================================================
   SCROLL REVEAL + NAV ACTIVE STATE + COUNT TRIGGER
   ========================================================= */
const revealEls = document.querySelectorAll('[data-reveal]');
const countEls = document.querySelectorAll('[data-count]');
const seenCounts = new WeakSet();

const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      if (entry.target.hasAttribute('data-count') && !seenCounts.has(entry.target)) {
        seenCounts.add(entry.target);
        countUp(entry.target);
      }
      entry.target.querySelectorAll?.('[data-count]')?.forEach(c => {
        if (!seenCounts.has(c)) { seenCounts.add(c); countUp(c); }
      });
    }
  });
}, { threshold: 0.2 });

revealEls.forEach(el => io.observe(el));
countEls.forEach(el => io.observe(el));

/* =========================================================
   NAV ACTIVE LINK ON SCROLL
   ========================================================= */
const sections = ['work', 'experience', 'stack', 'proof', 'contact']
  .map(id => document.getElementById(id)).filter(Boolean);
const links = document.querySelectorAll('.rail-link');
const navIO = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + entry.target.id));
    }
  });
}, { threshold: 0.4, rootMargin: '-30% 0px -50% 0px' });
sections.forEach(s => navIO.observe(s));

/* =========================================================
   MOBILE NAV ACTIVE STATE
   ========================================================= */
const mobLinks = document.querySelectorAll('.mob-link');
const mobIO = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      mobLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + entry.target.id));
    }
  });
}, { threshold: 0.4, rootMargin: '-30% 0px -60% 0px' });
sections.forEach(s => mobIO.observe(s));

/* =========================================================
   MAGNETIC BUTTON HOVER
   ========================================================= */
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.08}px, ${y * 0.08}px)`;
  });
  btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
});

/* =========================================================
   CURSOR GLOW
   ========================================================= */
(function() {
  const glow = document.getElementById('cursorGlow');
  if (!glow) return;
  let mouseX = -300, mouseY = -300, glowX = -300, glowY = -300;
  let isDesktop = window.matchMedia('(min-width: 721px)').matches;
  if (!isDesktop) { glow.style.display = 'none'; return; }

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX; mouseY = e.clientY;
    if (!glow.classList.contains('visible')) glow.classList.add('visible');
  });
  document.addEventListener('mouseleave', () => glow.classList.remove('visible'));

  (function animate() {
    glowX += (mouseX - glowX) * 0.08;
    glowY += (mouseY - glowY) * 0.08;
    glow.style.left = glowX + 'px';
    glow.style.top = glowY + 'px';
    requestAnimationFrame(animate);
  })();
})();

/* =========================================================
   HORIZONTAL SCROLL — SELECTED WORK
   ========================================================= */
if (!reduceMotion && window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);

  const workSection = document.querySelector('.work');
  const workList = document.querySelector('.work-list');

  if (workSection && workList) {
    const getDistance = () => workList.scrollWidth - window.innerWidth;

    gsap.to(workList, {
      x: () => -getDistance(),
      ease: 'none',
      scrollTrigger: {
        trigger: workSection,
        start: 'top top',
        end: () => '+=' + getDistance(),
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
      }
    });
  }
}
