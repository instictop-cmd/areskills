/* Field Office: disclosure of one project at a time, keyboard friendly. */

const links = [...document.querySelectorAll(".project-link")];
const details = [...document.querySelectorAll(".project-detail")];

function openProject(id) {
  details.forEach((detail) => {
    detail.hidden = detail.id !== id;
  });
  links.forEach((link) => {
    const own = link.closest(".project").dataset.project;
    link.setAttribute("aria-expanded", String(own === id));
  });
}

links.forEach((link) => {
  const project = link.closest(".project");
  const id = project.dataset.project;
  link.setAttribute("aria-expanded", project.querySelector(".project-detail").hidden ? "false" : "true");
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const detail = project.querySelector(".project-detail");
    const isOpen = !detail.hidden;
    if (isOpen) {
      detail.hidden = true;
      link.setAttribute("aria-expanded", "false");
      history.replaceState(null, "", location.pathname);
    } else {
      openProject(id);
      history.replaceState(null, "", `#${id}`);
      detail.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    }
  });
});

if (location.hash) {
  const id = location.hash.slice(1);
  if (details.some((detail) => detail.id === id)) {
    openProject(id);
    document.getElementById(id)?.scrollIntoView({ block: "start" });
  }
}
