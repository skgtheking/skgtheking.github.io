const filters = document.querySelector(".filters");
const projects = document.querySelectorAll("[data-project]");
const results = document.querySelector("#filter-result");

if (filters && projects.length && results) {
  const buttons = filters.querySelectorAll("[data-filter]");
  filters.hidden = false;

  filters.addEventListener("click", (event) => {
    const selectedButton = event.target.closest("[data-filter]");
    if (!selectedButton) return;

    const category = selectedButton.dataset.filter;
    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button === selectedButton));
    }

    let visibleCount = 0;
    for (const project of projects) {
      project.hidden = category !== "all" && project.dataset.project !== category;
      if (!project.hidden) visibleCount += 1;
    }
    results.textContent = `${visibleCount} archive projects shown.`;
  });
}
