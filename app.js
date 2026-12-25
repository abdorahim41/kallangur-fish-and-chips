const $ = (s) => document.querySelector(s);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const slug = (s) => s.toLowerCase().replace(/\W+/g, "-");

// Bubbles
const hero = $(".hero");
if (hero && !calm)
  for (let i = 0; i < (innerWidth < 700 ? 9 : 16); i++) {
    const b = new Image(),
      size = 14 + Math.random() ** 2 * 60;
    b.src = `img/bub${i % 8}.webp`;
    b.alt = "";
    b.className = "bub";
    b.style.cssText = `left:${Math.random() * 95}%;width:${size}px;animation-duration:${7 + Math.random() * 9}s;animation-delay:-${Math.random() * 14}s`;
    hero.append(b);
  }

// Ticker
if ($("#tk"))
  $("#tk").innerHTML =
    "Fish & chips &nbsp;★&nbsp; Burgers &nbsp;★&nbsp; Hot seafood &nbsp;★&nbsp; Phone orders 3481 2999 &nbsp;★&nbsp; ".repeat(
      6,
    );

// Meals: pieces fall and stay where they land
const timers = {};
function build(id) {
  const stage = $("#" + id),
    cap = stage.nextElementSibling,
    parts = [...stage.children];
  (timers[id] || []).forEach(clearTimeout);
  parts.forEach((p) => {
    p.getAnimations().forEach((a) => a.cancel());
    p.style.opacity = 0;
  });
  timers[id] = parts.map((p, i) =>
    setTimeout(
      () => {
        p.style.opacity = 1;
        cap.textContent = p.dataset.n;
        if (!calm)
          p.animate(
            [
              { transform: `translateY(-${innerHeight * 0.7}px)`, opacity: 0 },
              { opacity: 1, offset: 0.15 },
              { transform: "none", offset: 0.7 },
              { transform: "translateY(-5%) scale(.98,1.02)", offset: 0.84 },
              { transform: "none" },
            ],
            { duration: 850, easing: "cubic-bezier(.45,0,.6,1)" },
          );
      },
      calm ? 0 : i * 700,
    ),
  );
}
const watch = new IntersectionObserver(
  (list) =>
    list.forEach((e) => {
      if (e.isIntersecting) {
        build(e.target.id);
        watch.unobserve(e.target);
      }
    }),
  { threshold: 0.6 },
);
document.querySelectorAll(".stage").forEach((s) => watch.observe(s));
document.querySelectorAll("[data-r]").forEach((b) => (b.onclick = () => build(b.dataset.r)));

// Home: category cards
if ($("#cards"))
  $("#cards").innerHTML = Object.entries(MENU)
    .map(([k, v]) => `<a href="menu.html#${slug(k)}">${k}<small>${v.length} choices</small></a>`)
    .join("");

// Menu page
if ($("#list")) {
  const draw = () => {
    const q = $("#q").value.trim().toLowerCase();
    $("#list").innerHTML =
      Object.entries(MENU)
        .map(([k, v]) => {
          const found = v.filter(([n]) => n.toLowerCase().includes(q));
          return found.length
            ? `<div class="group" id="${slug(k)}"><h2>${k}</h2><ul class="list">${found.map(([n, p, d]) => `<li>${n}<span>${p}</span>${d ? `<small>${d}</small>` : ""}</li>`).join("")}</ul></div>`
            : "";
        })
        .join("") || '<p class="sub">Nothing found. Call 3481 2999 and ask us.</p>';
  };
  Object.keys(MENU).forEach((k) => {
    const b = document.createElement("button");
    b.textContent = k;
    b.onclick = () => {
      $("#q").value = "";
      draw();
      [...$("#tabs").children].forEach((x) => x.setAttribute("aria-pressed", x === b));
      $("#" + slug(k)).scrollIntoView();
    };
    $("#tabs").append(b);
  });
  $("#q").oninput = draw;
  draw();
  if (location.hash) $(location.hash)?.scrollIntoView();
}

// Opening hours, Queensland time
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Australia/Brisbane" }));
const day = now.getDay(),
  mins = now.getHours() * 60 + now.getMinutes();
const time = (v) =>
  `${((Math.floor(v / 60) + 11) % 12) + 1}:${String(v % 60).padStart(2, "0")} ${v < 720 ? "am" : "pm"}`;
if ($("#hrs")) {
  $("#hrs").innerHTML = [2, 3, 4, 5, 6, 0, 1]
    .map(
      (d) =>
        `<tr class="${d === day ? "now" : ""}"><td>${DAYS[d]}</td><td>${WEEK[d].map(([a, b]) => time(a) + " – " + time(b)).join("<br>") || "Closed"}</td></tr>`,
    )
    .join("");
  const open = WEEK[day].find(([a, b]) => mins >= a && mins < b);
  $("#st").textContent = open
    ? "Open now until " + time(open[1])
    : "Closed now. See opening hours below";
  $("#st").classList.toggle("on", !!open);
}
