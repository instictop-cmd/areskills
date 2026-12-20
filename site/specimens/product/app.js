/* Sable specimen: copy-to-clipboard with inline status. No other behavior needed. */

const button = document.querySelector("[data-copy]");
const label = document.querySelector("[data-copy-label]");
const status = document.querySelector("[data-copy-status]");
let timer;

if (button) {
  button.addEventListener("click", async () => {
    const value = button.dataset.copy;
    let ok = false;
    try {
      await navigator.clipboard.writeText(value);
      ok = true;
    } catch {
      const input = document.createElement("textarea");
      input.value = value;
      input.setAttribute("readonly", "");
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.append(input);
      input.select();
      ok = document.execCommand("copy");
      input.remove();
    }
    label.textContent = ok ? "COPIED" : "SELECT";
    status.textContent = ok ? "Install command copied." : "Copy unavailable; select the command manually.";
    clearTimeout(timer);
    timer = setTimeout(() => { label.textContent = "COPY"; }, 1600);
  });
}
