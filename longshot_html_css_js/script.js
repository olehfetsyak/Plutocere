function scene(n, th) {
  const h = { Business: 225, Education: 265, Creative: 330 }[th] ?? 200,
    x = 60 + ((n * 7) % 180);
  const v = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice"><rect width="320" height="180" fill="hsl(${h},75%,72%)"/><circle cx="${x}" cy="55" r="30" fill="#ffe38a"/><path d="M0 130Q80 ${60 + (n % 50)} 170 125T320 100V180H0Z" fill="hsl(${h},60%,52%)"/><path d="M0 160Q110 ${105 + (n % 30)} 220 155T320 145V180H0Z" fill="hsl(${h},60%,34%)"/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(v)}") center/cover`;
}
const G = [];
[
  [
    "Business",
    ["Mobile bike repair van", 12000, 7800, 7, 4],
    ["Neighborhood bakery stall", 8000, 2500, 6, 3],
    ["Lawn care equipment", 6000, 5200, 7, 3],
    ["Coffee cart", 15000, 4000, 8, 5],
    ["Phone repair kiosk", 9000, 3100, 7, 4],
  ],
  [
    "Education",
    ["Commercial pilot certificate", 40000, 11000, 8, 8],
    ["Welding certification", 7000, 4900, 6, 4],
    ["Nursing degree", 22000, 9000, 6, 7],
    ["Coding bootcamp", 11000, 2000, 8, 4],
    ["Electrician apprenticeship tools", 3000, 1800, 5, 2],
  ],
  [
    "Creative",
    ["Children’s cookbook", 5000, 4100, 6, 3],
    ["Debut music album", 7500, 1200, 9, 4],
    ["Short documentary", 14000, 6000, 9, 5],
    ["Pottery studio kiln", 4500, 3900, 6, 3],
    ["Indie board game", 10000, 7200, 8, 3],
  ],
].forEach(([th, ...l]) =>
  l.forEach(([t, a, f, r, y]) => G.push({ th, t, a, f, r, y, p: "" })),
);
const D = {
  "Mobile bike repair van": [
    "🚲",
    "A van that fixes bikes at homes and offices.",
  ],
  "Neighborhood bakery stall": ["🥖", "Fresh bread at the weekend market."],
  "Lawn care equipment": ["🌿", "Mowers and tools to take on more yards."],
  "Coffee cart": ["☕", "A cart serving commuters near the train."],
  "Phone repair kiosk": ["📱", "Same-day screen and battery repairs."],
  "Commercial pilot certificate": [
    "✈️",
    "Flight hours and exams to fly for work.",
  ],
  "Welding certification": ["🔧", "Training toward a certified welding job."],
  "Nursing degree": ["🩺", "Tuition to become a registered nurse."],
  "Coding bootcamp": ["💻", "Intensive training for a developer role."],
  "Electrician apprenticeship tools": [
    "⚡",
    "Tools and boots to start an apprenticeship.",
  ],
  "Children’s cookbook": ["🍳", "Simple recipes kids can cook with family."],
  "Debut music album": ["🎵", "Recording and mixing ten original songs."],
  "Short documentary": ["🎬", "A film about local craftspeople."],
  "Pottery studio kiln": ["🏺", "A kiln to fire and sell handmade pieces."],
  "Indie board game": ["🎲", "A first print run of a family game."],
};
G.forEach((g) => ([g.icon, g.d] = D[g.t]));
let user = "";
function auth() {
  $("#out").hidden = !!user;
  $("#in").hidden = !user;
  $("#ps").hidden = !user;
  $("#who").textContent = user ? "Hi, " + user : "";
}
function ask(t) {
  $("#at").textContent = t;
  $("#dlg").showModal();
}
let term = "",
  theme = "";
function pick(t) {
  theme = t;
  draw();
  document.getElementById("goals").scrollIntoView();
}
const $ = (s) => document.querySelector(s),
  m = (n) => "$" + n.toLocaleString("en-US");
function el(tag, text, cls) {
  const e = document.createElement(tag);
  if (text) e.textContent = text;
  if (cls) e.className = cls;
  return e;
}
function draw() {
  const box = $("#goals");
  box.textContent = "";
  const bar = el("div", "", "tabs");
  ["", "Business", "Education", "Creative"].forEach((t) => {
    const b = el("button", t || "All themes", theme === t ? "" : "ghost");
    b.setAttribute("aria-pressed", theme === t);
    b.onclick = () => pick(t);
    bar.append(b);
  });
  box.append(bar);
  ["Business", "Education", "Creative"]
    .filter((t) => !theme || t === theme)
    .forEach((th) => {
      const h = el("h2", th);
      h.id = th.toLowerCase();
      const row = el("div", "", theme ? "row all" : "row");
      row.tabIndex = 0;
      const hit = G.filter(
        (g) =>
          g.th === th &&
          (g.t + " " + g.d + " " + g.th).toLowerCase().includes(term),
      );
      if (!hit.length) return;
      hit.forEach((g) => {
        const c = el("article"),
          pr = el("progress"),
          a = el("a", "Back on Wefunder", "btn");
        pr.max = g.a;
        pr.value = g.f;
        a.href = "https://wefunder.com";
        a.target = "_blank";
        a.rel = "noopener";
        let pic;
        if (g.src) {
          pic = el("img", "", "pic");
          pic.src = g.src;
          pic.alt = g.t;
        } else {
          pic = el("div", g.icon || "🎯", "pic");
          pic.style.background = scene(g.t.length, g.th);
        }
        a.onclick = (e) => {
          if (!user) {
            e.preventDefault();
            ask("Log in");
          }
        };
        const tag = el("button", g.th, "ghost tag");
        tag.onclick = () => pick(g.th);
        c.append(
          pic,
          tag,
          el("h3", g.t),
          el("p", g.d),
          el("p", g.r + "% a year", "rate"),
          el("p", `Repaid over ${g.y} years if successful`, "soft"),
        );
        if (g.p) c.append(el("p", "Success: " + g.p, "soft"));
        c.append(pr, el("p", `${m(g.f)} of ${m(g.a)} raised`), a);
        row.append(c);
      });
      const sc = el("section", "", "screen");
      sc.append(h, row);
      box.append(sc);
    });
  if (!box.querySelector(".screen"))
    box.append(
      el("p", "No postings match your search. Try another word.", "soft"),
    );
}
$("#f").onsubmit = (e) => {
  e.preventDefault();
  const form = e.target,
    file = $("#img").files[0];
  const add = (src) => {
    G.unshift({
      th: $("#th").value,
      t: $("#t").value,
      d: $("#d").value,
      src,
      a: +$("#a").value,
      f: 0,
      r: +$("#r").value,
      y: +$("#y").value,
      p: $("#p").value,
    });
    draw();
    form.reset();
    $("#msg").textContent =
      "Added first in its theme. This preview isn’t saved.";
  };
  if (!file) return add("");
  const fr = new FileReader();
  fr.onload = () => add(fr.result);
  fr.readAsDataURL(file);
};
document
  .querySelectorAll("[data-auth]")
  .forEach((b) => (b.onclick = () => ask(b.dataset.auth)));
$("#af").onsubmit = () => {
  user = $("#nm").value.trim() || "there";
  auth();
};
$("#x").onclick = () => $("#dlg").close();
$("#bye").onclick = () => {
  user = "";
  auth();
};
let wantPost = false;
const toPost = () => $("#post").scrollIntoView();
$("#start").onclick = () => {
  if (user) toPost();
  else {
    wantPost = true;
    ask("Sign up");
  }
};
$("#af").addEventListener("submit", () => {
  if (wantPost) {
    wantPost = false;
    setTimeout(toPost, 50);
  }
});
$("#x").addEventListener("click", () => {
  wantPost = false;
});
$("#sq").onclick = () => {
  const b = $("#sb"),
    open = b.hidden;
  b.hidden = !open;
  $("#sq").setAttribute("aria-expanded", open);
  if (open) b.focus();
  else {
    b.value = "";
    term = "";
    draw();
  }
};
$("#sb").oninput = (e) => {
  term = e.target.value.trim().toLowerCase();
  draw();
  $("#goals").scrollIntoView();
};
function plan() {
  const a = Math.max(0, +$("#pa").value),
    r = Math.max(0, +$("#pr").value) / 100,
    y = Math.max(1, +$("#py").value),
    f = Math.min(100, Math.max(0, +$("#pf").value)) / 100;
  const tot = Math.round(
    (r ? ((a * r) / (1 - Math.pow(1 + r, -y))) * y : a) * (1 - f),
  );
  $("#po").textContent =
    `You would get back about ${m(tot)} in total, ${tot >= a ? "a gain of " + m(tot - a) : "a loss of " + m(a - tot)}.`;
}
$("#plan").oninput = plan;
plan();
let wantInvest = false;
const toGoals = () => $("#goals").scrollIntoView();
$("#si").onclick = () => {
  if (user) toGoals();
  else {
    wantInvest = true;
    ask("Sign up");
  }
};
$("#af").addEventListener("submit", () => {
  if (wantInvest) {
    wantInvest = false;
    setTimeout(toGoals, 50);
  }
});
$("#dlg").addEventListener("close", () =>
  setTimeout(() => {
    wantInvest = wantPost = false;
  }, 0),
);
["Business", "Education", "Creative"].forEach(
  (t) =>
    (document.querySelector(
      'header a[href="#' + t.toLowerCase() + '"]',
    ).onclick = (e) => {
      e.preventDefault();
      pick(t);
    }),
);
$("#fp").onclick = (e) => {
  if (!user) {
    e.preventDefault();
    ask("Log in");
  }
};
draw();

function illo(parent, n, th, before) {
  const d = document.createElement("div");
  d.className = "illo";
  d.setAttribute("aria-hidden", "true");
  d.style.background = scene(n, th);
  parent.insertBefore(d, before || null);
}
illo(document.querySelector(".how>div"), 11, "Business");
illo(document.querySelector("#planner>div"), 23, "Education");
document
  .querySelectorAll(".why li")
  .forEach((li, i) =>
    illo(
      li,
      7 + i * 13,
      ["Business", "Education", "Creative"][i],
      li.firstChild,
    ),
  );
const io = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("on");
        io.unobserve(e.target);
      }
    }),
  { threshold: 0.12 },
);
[
  [".how>div", "lf"],
  [".how li", "rt"],
  ["#goals h2", "lf"],
  ["#goals .row", "up"],
  ["#ps", "up"],
  ["#planner>div", "lf"],
  ["#plan", "rt"],
  ["#promise h2", "lf"],
  [".art", "zm"],
  ["#promise .cols>div", "up"],
  [".why h2", "zm"],
  [".why li", "up"],
  ["footer .in>div", "up"],
].forEach(([q, c]) =>
  document.querySelectorAll(q).forEach((e, i) => {
    e.classList.add("rv", c);
    e.style.transitionDelay = (i % 4) * 90 + "ms";
    io.observe(e);
  }),
);
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
addEventListener(
  "scroll",
  () => {
    const d = document.documentElement;
    document.getElementById("bar").style.width =
      (100 * scrollY) / Math.max(1, d.scrollHeight - innerHeight) + "%";
    if (!still && scrollY < innerHeight)
      document.querySelector(".hero .bg").style.transform =
        `translateY(${scrollY * 0.15}px)`;
  },
  { passive: true },
);
// test
