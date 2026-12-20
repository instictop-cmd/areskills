/* Field manual: signal switching, mode toggle, section tracking. */

const root = document.documentElement;
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const signalHex = {
  vermilion: { carbon: "#ff5a36", bone: "#b92a0b" },
  cobalt: { carbon: "#6b8aff", bone: "#2044c2" },
  acid: { carbon: "#cdf25a", bone: "#4a6500" },
  marigold: { carbon: "#ffb72b", bone: "#845000" },
  moss: { carbon: "#79cc91", bone: "#196a37" },
  rose: { carbon: "#ff7590", bone: "#ae1a43" },
  ice: { carbon: "#72d8e8", bone: "#006775" },
  clay: { carbon: "#f0966b", bone: "#8e3b16" },
};

const signalButtons = $$("[data-signal-option]");
function paintSwatches() {
  const mode = root.dataset.theme === "carbon" ? "carbon" : "bone";
  signalButtons.forEach((button) => {
    button.style.setProperty("--swatch", signalHex[button.dataset.signalOption][mode]);
  });
}

signalButtons.forEach((button) => {
  button.addEventListener("click", () => {
    root.dataset.signal = button.dataset.signalOption;
    signalButtons.forEach((other) => other.setAttribute("aria-pressed", String(other === button)));
    paintSwatches();
  });
});

const themeButton = $("[data-theme-toggle]");
const themeLabel = $("[data-theme-label]");
const modeLabel = $("[data-mode-label]");
function setTheme(theme) {
  root.dataset.theme = theme;
  themeButton.setAttribute("aria-pressed", String(theme === "bone"));
  themeLabel.textContent = theme === "bone" ? "Carbon mode" : "Bone mode";
  if (modeLabel) modeLabel.textContent = theme.toUpperCase();
  paintSwatches();
}
themeButton.addEventListener("click", () => setTheme(root.dataset.theme === "bone" ? "carbon" : "bone"));

const links = $$(".manual-toc nav a");
const railSections = links
  .map((link) => ({ link, section: document.querySelector(link.getAttribute("href")) }))
  .filter((entry) => entry.section);

function trackManualRail() {
  if (!railSections.length) return;
  const line = 96;
  const measured = railSections.map((entry) => ({ ...entry, top: entry.section.getBoundingClientRect().top }));
  const above = measured.filter((entry) => entry.top <= line).sort((a, b) => b.top - a.top);
  const activeLink = (above[0] ?? measured.slice().sort((a, b) => a.top - b.top)[0]).link;
  links.forEach((link) => {
    if (link === activeLink) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
}

window.addEventListener("scroll", trackManualRail, { passive: true });
window.addEventListener("resize", trackManualRail);
trackManualRail();

paintSwatches();
