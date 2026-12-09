const W = [
  ["África do Sul","Kumala","Merlot Pinotage","68,90"],
  ["Argentina","Los Cardos","Cabernet Sauvignon","71,90"],
  ["Argentina","Los Cardos","Malbec","71,90"],
  ["Argentina","Trapiche","Malbec · 375 ml","33,90"],
  ["Austrália","Hardy’s","Syrah Cabernet Sauvignon","76,90"],
  ["Chile","Los Vascos Reserva","Cabernet Sauvignon","93,90"],
  ["Chile","Undurraga U","Chardonnay · 375 ml","33,90"],
  ["Itália","Le Casine","Sangiovese","84,90"],
  ["Portugal","Quinta de Bons-Ventos","Lisboa","67,90"],
  ["Uruguai","Don Pascual Reserva","Tannat","86,90"]
];

const countries = ["Todos", ...new Set(W.map(w => w[0]))];
const tabs = document.getElementById("tabs");
const list = document.getElementById("wines");
let cur = "Todos";

const wsearch = document.getElementById("wsearch");
let wquery = "";
if (wsearch) {
  wsearch.addEventListener("input", () => {
    wquery = wsearch.value.trim().toLowerCase();
    drawWines();
  });
}

function drawWines() {
  if (!tabs || !list) return;
  tabs.innerHTML = "";
  countries.forEach(c => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = c;
    b.setAttribute("aria-pressed", String(c === cur));
    b.onclick = () => { cur = c; drawWines(); };
    tabs.appendChild(b);
  });
  list.innerHTML = "";
  const filtered = W.filter(w => {
    const matchCountry = cur === "Todos" || w[0] === cur;
    const matchText = !wquery || `${w[0]} ${w[1]} ${w[2]} ${w[3]}`.toLowerCase().includes(wquery);
    return matchCountry && matchText;
  });
  if (!filtered.length) {
    const empty = document.createElement("li");
    empty.className = "empty-msg";
    empty.textContent = "Nenhum vinho encontrado com esse filtro.";
    list.appendChild(empty);
    return;
  }
  filtered.forEach(w => {
    const li = document.createElement("li");
    const n = document.createElement("strong");
    const d = document.createElement("span");
    const p = document.createElement("div");
    n.textContent = w[1];
    d.textContent = `${w[0]} · ${w[2]}`;
    p.className = "p";
    p.textContent = `R$ ${w[3]}`;
    li.append(n, p, d);
    list.appendChild(li);
  });
}
drawWines();

const M = [
  ["Entradas", [
    ["Calabresa italiana", "", 40],
    ["Queijo coalho", "", 25],
    ["Batata frita", "", 25],
    ["Calabresa nanica", "Porção com 4 unidades, farofa e vinagrete", 16],
    ["Porção de torresmo", "", 12],
    ["Carne do sol", "", 30]
  ]],
  ["Frango", [
    ["Galetinho desossado", "Arroz, feijão, salada de legumes e farofa", 110],
    ["Frango à parmegiana", "Arroz e purê de batata", 100],
    ["Peito de frango grelhado", "Arroz, legumes e purê", 100]
  ]],
  ["Carnes", [
    ["Picanha argentina", "Feijão tropeiro, arroz, vinagrete e calabresa", 160],
    ["Picanha do sol", "Feijão tropeiro, arroz, vinagrete, salsa de maionese, pirão de aipim e calabresa", 150],
    ["Carne do sol", "Feijão tropeiro, arroz, vinagrete, salsa de maionese, pirão de aipim e calabresa", 125],
    ["Filé à parmegiana", "Purê de batata e arroz", 120],
    ["Filé chapeado com champignon", "Purê de batata, arroz e salada", 120],
    ["Filé com fritas", "Arroz e salada", 120],
    ["Filé com alcaparras", "Arroz e purê", 120],
    ["Maminha Angus na brasa", "Queijo coalho, feijão tropeiro, arroz, vinagrete e purê de aipim", 160],
    ["Paleta de cordeiro no bafo", "Feijão tropeiro, arroz, vinagrete e purê de abóbora", 180],
    ["Cupim grill no bafo", "Feijão tropeiro, arroz, vinagrete e purê de abóbora", 150],
    ["Costela", "Feijão tropeiro, arroz, vinagrete e purê de abóbora", 170],
    ["Picanha suína", "", 90],
    ["Mix de carnes", "", 210],
    ["Fraldinha na brasa", "", 130]
  ]],
  ["Frutos do mar", [
    ["Bobó de camarão", "Arroz e farofa", 140],
    ["Moqueca de camarão", "Arroz, farofa e pirão", 140],
    ["Ensopado de camarão", "Arroz, farofa e pirão", 140],
    ["Pescada amarela ao molho de camarão", "Arroz, farofa e pirão", 140],
    ["Pescada amarela na brasa com alcaparras", "Arroz, salada e purê", 140],
    ["Moqueca de pescada amarela", "Arroz, farofa e pirão", 140],
    ["Ensopado de pescada amarela", "Arroz, farofa e pirão", 140],
    ["Salmão grelhado com alcaparras", "Arroz, salada e purê", 150]
  ]]
];

const cats = ["Todos", ...M.map(c => c[0])];
const mtabs = document.getElementById("mtabs");
const mlist = document.getElementById("mlist");
let mcur = "Todos";

const msearch = document.getElementById("msearch");
let mquery = "";
if (msearch) {
  msearch.addEventListener("input", () => {
    mquery = msearch.value.trim().toLowerCase();
    drawMenu();
  });
}

function drawMenu() {
  if (!mtabs || !mlist) return;
  mtabs.innerHTML = "";
  cats.forEach(c => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = c;
    b.setAttribute("aria-pressed", String(c === mcur));
    b.onclick = () => { mcur = c; drawMenu(); };
    mtabs.appendChild(b);
  });
  mlist.innerHTML = "";
  const items = [];
  M.forEach(([cat, rows]) => {
    if (mcur === "Todos" || mcur === cat) {
      rows.forEach(r => {
        const hay = `${cat} ${r[0]} ${r[1]}`.toLowerCase();
        if (!mquery || hay.includes(mquery)) {
          items.push({ cat, name: r[0], desc: r[1], price: r[2] });
        }
      });
    }
  });
  if (!items.length) {
    const empty = document.createElement("li");
    empty.className = "empty-msg";
    empty.textContent = "Nenhum prato encontrado com esse filtro.";
    mlist.appendChild(empty);
    return;
  }
  items.forEach(it => {
    const li = document.createElement("li");
    const n = document.createElement("strong");
    const d = document.createElement("span");
    const p = document.createElement("div");
    n.textContent = it.name;
    d.textContent = (mcur === "Todos" ? it.cat + (it.desc ? " · " : "") : "") + it.desc;
    p.className = "p";
    p.textContent = "R$ " + Number(it.price).toFixed(2).replace(".", ",");
    li.append(n, p, d);
    mlist.appendChild(li);
  });
}
drawMenu();

document.querySelectorAll("img[data-g]").forEach(img => {
  const idx = Number(img.dataset.g);
  if (Array.isArray(G) && G[idx] && G[idx].s) {
    img.src = G[idx].s;
    img.alt = G[idx].c || img.alt;
  }
  if (img.dataset.p) img.style.objectPosition = img.dataset.p;
});

const stage = document.getElementById("stage");
const th = document.getElementById("thumbs");
const pp = document.getElementById("pp");
const bar = document.getElementById("bar");
const slides = [];
const tb = [];
let gi = 0;
let playing = true;

if (Array.isArray(G) && G.length > 0 && stage && th) {
  G.forEach((g, i) => {
    const s = document.createElement("div");
    s.className = "slide";
    const im = document.createElement("img");
    im.src = g.s;
    im.alt = g.c || "";
    if (g.p) im.style.objectPosition = g.p;
    const c = document.createElement("div");
    c.className = "cap";
    c.textContent = g.c || "";
    s.append(im, c);
    stage.insertBefore(s, stage.firstChild);
    slides[i] = s;

    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", "Ver foto " + (i + 1));
    const t = document.createElement("img");
    t.src = g.s;
    t.alt = "";
    b.appendChild(t);
    b.onclick = () => { show(i); restart(); };
    th.appendChild(b);
    tb[i] = b;
  });

  function show(i) {
    gi = (i + G.length) % G.length;
    slides.forEach((s, k) => s.classList.toggle("on", k === gi));
    tb.forEach((b, k) => b.setAttribute("aria-current", String(k === gi)));
  }
  function restart() {
    if (!bar) return;
    bar.classList.remove("run");
    void bar.offsetWidth;
    if (playing) bar.classList.add("run");
  }
  if (bar) bar.addEventListener("animationend", () => { show(gi + 1); restart(); });
  const prevBtn = document.getElementById("prev");
  const nextBtn = document.getElementById("next");
  if (prevBtn) prevBtn.onclick = () => { show(gi - 1); restart(); };
  if (nextBtn) nextBtn.onclick = () => { show(gi + 1); restart(); };
  if (pp) {
    pp.onclick = () => {
      playing = !playing;
      pp.textContent = playing ? "Pausar" : "Reproduzir";
      pp.setAttribute("aria-label", playing ? "Pausar apresentação" : "Reproduzir apresentação");
      restart();
    };
  }
  stage.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") { show(gi - 1); restart(); }
    if (e.key === "ArrowRight") { show(gi + 1); restart(); }
  });
  show(0);
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => {
      if (es.some(e => e.isIntersecting)) { io.disconnect(); th.classList.add("in"); restart(); }
    }, { threshold: .3 });
    io.observe(stage);
  } else {
    th.classList.add("in");
    restart();
  }

  const hb = document.getElementById("hbg");
  const HP = ["50% 30%", "50% 22%", "50% 55%", "50% 30%", "50% 35%"];
  if (hb) {
    const hs = G.map((g, i) => {
      const m = document.createElement("img");
      m.src = g.s;
      m.alt = "";
      m.style.objectPosition = HP[i] || "50% 30%";
      hb.appendChild(m);
      return m;
    });
    let hi = 0;
    if (hs[0]) hs[0].classList.add("on");
    setInterval(() => {
      if (hs.length > 1) {
        hs[hi].classList.remove("on");
        hi = (hi + 1) % hs.length;
        hs[hi].classList.add("on");
      }
    }, 7000);
  }
}


const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    mainNav.classList.toggle("open", !expanded);
  });
  mainNav.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      mainNav.classList.remove("open");
    });
  });
}

