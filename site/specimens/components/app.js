/* Component sheet: demonstrate real states, not just pictures of them. */

const root = document.documentElement;
const $ = (selector) => document.querySelector(selector);
const status = $("[data-status]");
const announce = (message) => { if (status) status.textContent = message; };

/* Theme */
const themeButton = $("[data-theme-toggle]");
const themeLabel = $("[data-theme-label]");
function setTheme(theme) {
  root.dataset.theme = theme;
  themeButton.setAttribute("aria-pressed", String(theme === "bone"));
  themeLabel.textContent = theme === "carbon" ? "Bone mode" : "Carbon mode";
}
themeButton.addEventListener("click", () => setTheme(root.dataset.theme === "carbon" ? "bone" : "carbon"));

/* Loading button */
const loading = $("[data-loading]");
if (loading) {
  loading.addEventListener("click", () => {
    if (loading.dataset.busy === "true") return;
    loading.dataset.busy = "true";
    loading.disabled = true;
    loading.setAttribute("aria-busy", "true");
    announce("Syncing.");
    setTimeout(() => {
      loading.dataset.busy = "false";
      loading.disabled = false;
      loading.removeAttribute("aria-busy");
      announce("Sync complete.");
    }, 1600);
  });
}

/* Field validation: preserve input, show a specific fix */
const email = $("#email");
const emailError = $("#email-error");
email.addEventListener("input", () => {
  const invalid = email.value.length > 0 && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value);
  email.setAttribute("aria-invalid", String(invalid));
  email.setAttribute("aria-describedby", invalid ? "email-hint email-error" : "email-hint");
  emailError.hidden = !invalid;
});
$(".field-grid").addEventListener("submit", (event) => {
  event.preventDefault();
  const invalid = !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value);
  email.setAttribute("aria-invalid", String(invalid));
  emailError.hidden = !invalid;
  if (invalid) {
    email.focus();
    announce("Check the email address.");
  } else {
    announce("Changes saved.");
  }
});

/* Dialog: native focus handling, explicit return */
const dialog = $("[data-dialog]");
$("[data-open-dialog]").addEventListener("click", () => dialog.showModal());
document.querySelectorAll("[data-close-dialog]").forEach((button) => {
  button.addEventListener("click", () => {
    dialog.close();
    $("[data-open-dialog]").focus();
  });
});
dialog.addEventListener("close", () => $("[data-open-dialog]").focus());

/* Rail current section */
const links = [...document.querySelectorAll(".sheet-rail nav a")];
const railSections = links
  .map((link) => ({ link, section: document.querySelector(link.getAttribute("href")) }))
  .filter((entry) => entry.section);

function trackSheetRail() {
  if (!railSections.length) return;
  const line = 96;
  const measured = railSections.map((entry) => ({ ...entry, top: entry.section.getBoundingClientRect().top }));
  const above = measured.filter((entry) => entry.top <= line).sort((a, b) => b.top - a.top);
  const activeLink = (above[0] ?? measured.slice().sort((a, b) => a.top - b.top)[0]).link;
  links.forEach((link) => {
    if (link === activeLink) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

window.addEventListener("scroll", trackSheetRail, { passive: true });
window.addEventListener("resize", trackSheetRail);
trackSheetRail();
