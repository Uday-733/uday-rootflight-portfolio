/* ================= EDIT YOUR CONTENT HERE ================= */
// i = short text in the icon tile, n = name, d = description, p = level (0-100)
const languages = [
  {i:"HT", n:"HTML",       d:"Semantic, accessible markup",  p:85},
  {i:"CS", n:"CSS",        d:"Flexbox, grid, responsive",    p:80},
  {i:"JS", n:"JavaScript", d:"ES6+, async code, the DOM",    p:75},
  {i:"Py", n:"Python",     d:"Scripts and automation",       p:65},
  {i:"SQL",n:"SQL",        d:"Queries, joins, schemas",      p:65},
  {i:"C",  n:"C",          d:"Logic and memory basics",      p:60}
];
const stack = [
  {i:"Re", n:"React",        d:"Hooks and reusable components", p:75},
  {i:"No", n:"Node.js",      d:"Server-side JavaScript",        p:70},
  {i:"Ex", n:"Express.js",   d:"REST APIs and middleware",      p:70},
  {i:"Tw", n:"Tailwind CSS", d:"Utility-first styling",         p:80},
  {i:"Mo", n:"MongoDB",      d:"Document database",             p:65},
  {i:"My", n:"MySQL",        d:"Relational data modelling",     p:65}
];
const tools = [
  {i:"Gt", n:"Git",      d:"Branches and clean commits",  p:75},
  {i:"GH", n:"GitHub",   d:"Pull requests and hosting",   p:75},
  {i:"VS", n:"VS Code",  d:"Fast, focused editing",       p:85},
  {i:"Pm", n:"Postman",  d:"Testing API endpoints",       p:70},
  {i:"Dv", n:"DevTools", d:"Debugging in the browser",    p:75},
  {i:"Fg", n:"Figma",    d:"Reading design files",        p:55}
];
const projects = [
  {
    title: "Personal Portfolio",
    text: "A responsive portfolio with scroll animations and SVG graphics.",
    tags: "HTML, CSS, JavaScript",
    link: "https://github.com/Uday-733/Uday-733.github.io"
  }
];

// ---- Skill cards with progress rings ----
const skillCard = s => `
  <div class="skill">
    <div class="tile" aria-hidden="true">${s.i}</div>
    <div class="meta"><b>${s.n}</b><span>${s.d}</span></div>
    <svg class="ring" viewBox="0 0 44 44" role="img" aria-label="${s.n}: ${s.p} percent">
      <circle class="trk" cx="22" cy="22" r="19"/>
      <circle class="bar" cx="22" cy="22" r="19" data-v="${s.p}"/>
      <text x="22" y="26" text-anchor="middle">${s.p}%</text>
    </svg>
  </div>`;
document.getElementById("langs").innerHTML = languages.map(skillCard).join("");
document.getElementById("stack").innerHTML = stack.map(skillCard).join("");
document.getElementById("tools").innerHTML = tools.map(skillCard).join("");

const ringObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.querySelectorAll(".bar").forEach(b => {
      b.style.strokeDashoffset = 119.4 * (1 - b.dataset.v / 100);
    });
    ringObserver.unobserve(e.target);
  });
}, {threshold: .3});
document.querySelectorAll(".skill").forEach(c => ringObserver.observe(c));

const list = document.getElementById("projectList");
if (projects.length === 0) {
  list.innerHTML = `
    <div class="empty">
      <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 44V22"/><path d="M24 26c-9 0-13-6-13-13 9 0 13 5 13 13z"/><path d="M24 22c0-7 5-12 13-12 0 8-5 12-13 12z"/></svg>
      <h3>First project is growing</h3>
      <p>Check back soon. I’m planting my first build right now.</p>
    </div>`;
} else {
  list.innerHTML = projects.map(p => `
    <article class="card project">
      <h3>${p.title}</h3>
      <p class="muted">${p.text}</p>
      <p class="muted mt-2">${p.tags}</p>
      <a class="inline-block mt-3" href="${p.link}" target="_blank" rel="noopener">View project</a>
    </article>`).join("");
}

// ---- CV packet: sprout grows when it scrolls into view ----
const packet = document.getElementById("packet");
new IntersectionObserver((entries, obs) => {
  entries.forEach(e => { if (e.isIntersecting) { packet.classList.add("in"); obs.disconnect(); } });
}, {threshold: .4}).observe(packet);

// ---- Navigation rail ----
const icons = {
  home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
  code:'<path d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 4l-4 16"/>',
  folder:'<path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>',
  cap:'<path d="M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
  download:'<path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'
};
const pages = [
  ["home","home","Home"],["skills","code","Skills"],["projects","folder","Projects"],
  ["education","cap","Education"],["about","user","About"],["cv","download","Download CV"],["contact","mail","Contact"]
];
const rail = document.getElementById("rail");
rail.innerHTML = pages.map(([id, ic, label]) =>
  `<a href="#${id}" data-id="${id}" title="${label}" aria-label="${label}"><svg viewBox="0 0 24 24" aria-hidden="true">${icons[ic]}</svg></a>`
).join("");

const navObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    rail.querySelectorAll("a").forEach(a => a.classList.toggle("on", a.dataset.id === e.target.id));
  });
}, {rootMargin: "-40% 0px -55% 0px"});
pages.forEach(([id]) => navObserver.observe(document.getElementById(id)));

// ---- Bird flying across the screen ----
const flight = document.getElementById("flight");
const track = flight.parentElement;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const speed = 60;          // chinna number = nemmadi, pedda number = fast
let x = 0, dir = 1, last = performance.now();

// bird daari ni screen antha width ki penchuthundi
function fitTrack() {
  track.style.maxWidth = "none";
  track.style.marginLeft = "0";
  track.style.marginLeft = `${-track.getBoundingClientRect().left}px`;
  track.style.width = `${document.documentElement.clientWidth}px`;
}

function fly(now) {
  const dt = Math.min(now - last, 50) / 1000;
  last = now;
  const min = -flight.offsetWidth;     // edama vaipu screen bayata
  const max = track.clientWidth;       // kudi vaipu screen bayata
  x += dir * speed * dt;
  if (x >= max) { x = max; dir = -1; flight.classList.add("rev"); }
  else if (x <= min) { x = min; dir = 1; flight.classList.remove("rev"); }
  flight.style.transform = `translate(${x}px, ${Math.sin(now / 450) * 6}px)`;
  requestAnimationFrame(fly);
}

if (!reduce) {
  fitTrack();
  x = -flight.offsetWidth;             // screen bayata nundi start
  addEventListener("resize", fitTrack);
  requestAnimationFrame(fly);
}

// ---- Background plants (ferns) ----
function fern() {
  let leaves = "";
  for (let i = 0; i < 9; i++) {
    const y = 285 - i * 29, w = 34 - i * 2.8, h = 10 - i * .7;
    leaves += `<ellipse cx="${80 - w * .8}" cy="${y}" rx="${w}" ry="${h}" transform="rotate(-28 ${80 - w * .8} ${y})"/>`
            + `<ellipse cx="${80 + w * .8}" cy="${y - 10}" rx="${w}" ry="${h}" transform="rotate(28 ${80 + w * .8} ${y - 10})"/>`;
  }
  return `<svg viewBox="0 0 160 320" fill="currentColor" aria-hidden="true">
    <path d="M80 320C74 220 88 110 80 18" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>${leaves}</svg>`;
}
document.querySelectorAll(".plant").forEach(p => p.innerHTML = fern()); 

