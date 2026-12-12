const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const root = document.documentElement;
root.classList.add("js");
const EMAIL = "iamabiral007@gmail.com";

/* Theme */
const savedTheme = localStorage.getItem("theme");
if (savedTheme) root.dataset.theme = savedTheme;
else if (matchMedia("(prefers-color-scheme: light)").matches) root.dataset.theme = "light";
const toggleTheme = () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem("theme", root.dataset.theme);
};
$("#themeToggle").addEventListener("click", toggleTheme);

/* Pokhara local time */
const timeEl = $("#localTime");
const tick = () => {
  timeEl.textContent = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kathmandu",
  }).format(new Date());
};
tick(); setInterval(tick, 30_000);
$("#year").textContent = new Date().getFullYear();

/* Nav border + active link */
const nav = $(".nav");
addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 10), { passive: true });
const navLinks = $$(".nav nav a");
const sectionObs = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });
$$("main section[id]").forEach((s) => sectionObs.observe(s));

/* Reveal on scroll */
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); revealObs.unobserve(e.target); }
  });
}, { threshold: 0.12 });
$$(".reveal").forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 60}ms`;
  revealObs.observe(el);
});

/* Toast */
const toastEl = $("#toast");
let toastTimer;
const toast = (msg) => {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2000);
};

/* Copy email */
const copyEmail = async () => {
  try { await navigator.clipboard.writeText(EMAIL); toast("Email copied ✓"); }
  catch { toast(EMAIL); }
};
$("#copyEmail").addEventListener("click", copyEmail);

/* Placeholder links (fill in real URLs later) */
$$("[data-placeholder]").forEach((a) =>
  a.addEventListener("click", (e) => { e.preventDefault(); toast("Link coming soon"); })
);

/* Command palette */
const go = (id) => () => $(id).scrollIntoView({ behavior: "smooth" });
const commands = [
  { label: "Go to About", hint: "01", run: go("#about") },
  { label: "Go to Work", hint: "02", run: go("#work") },
  { label: "Go to Skills", hint: "03", run: go("#skills") },
  { label: "Go to Contact", hint: "04", run: go("#contact") },
  { label: "Copy email address", hint: "copy", run: copyEmail },
  { label: "Download résumé", hint: "pdf", run: () => { const a = document.createElement("a"); a.href = "assets/Abiral_Shrestha_Resume.pdf"; a.download = ""; a.click(); } },
  { label: "Toggle theme", hint: "dark / light", run: toggleTheme },
  { label: "Send an email", hint: "mailto", run: () => (location.href = `mailto:${EMAIL}`) },
];
const palette = $("#palette"), input = $("#paletteInput"), list = $("#paletteList");
let filtered = commands, sel = 0, lastFocus;

const render = () => {
  list.innerHTML = "";
  filtered.forEach((c, i) => {
    const li = document.createElement("li");
    li.setAttribute("role", "option");
    li.setAttribute("aria-selected", i === sel);
    li.innerHTML = `<span></span><span class="hint"></span>`;
    li.firstChild.textContent = c.label;
    li.lastChild.textContent = c.hint;
    li.addEventListener("mouseenter", () => { sel = i; render(); });
    li.addEventListener("click", () => exec(c));
    list.appendChild(li);
  });
  if (!filtered.length) list.innerHTML = `<li aria-disabled="true"><span>No matches</span></li>`;
};
const openPalette = () => {
  lastFocus = document.activeElement;
  palette.hidden = false; input.value = ""; filtered = commands; sel = 0; render(); input.focus();
};
const closePalette = () => { palette.hidden = true; lastFocus?.focus({ preventScroll: true }); };
const exec = (c) => { closePalette(); c.run(); };

$("#openPalette").addEventListener("click", openPalette);
palette.addEventListener("click", (e) => { if (e.target === palette) closePalette(); });
input.addEventListener("input", () => {
  const q = input.value.toLowerCase().trim();
  filtered = commands.filter((c) => c.label.toLowerCase().includes(q));
  sel = 0; render();
});
addEventListener("keydown", (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault(); palette.hidden ? openPalette() : closePalette(); return;
  }
  if (palette.hidden) return;
  if (e.key === "Escape") closePalette();
  else if (e.key === "ArrowDown") { e.preventDefault(); sel = (sel + 1) % Math.max(filtered.length, 1); render(); }
  else if (e.key === "ArrowUp") { e.preventDefault(); sel = (sel - 1 + filtered.length) % Math.max(filtered.length, 1); render(); }
  else if (e.key === "Enter" && filtered[sel]) { e.preventDefault(); exec(filtered[sel]); }
});
