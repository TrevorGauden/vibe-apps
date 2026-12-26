const grid = document.querySelector("#app-grid");
const search = document.querySelector("#search");
const category = document.querySelector("#category");
const count = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");
const loadError = document.querySelector("#load-error");
let apps = [];

function makeCard(app) {
  const card = document.createElement("a");
  card.className = "app-card";
  card.href = app.path;
  card.target = "_blank";
  card.rel = "noopener noreferrer";
  card.setAttribute("aria-label", `Open ${app.name} in a new tab`);
  card.style.setProperty("--icon-bg", app.color || "#e4dfff");

  const top = document.createElement("div");
  top.className = "app-card-top";
  const icon = document.createElement("span");
  icon.className = "app-icon";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = app.icon || "✳";
  const tag = document.createElement("span");
  tag.className = "app-category";
  tag.textContent = app.category;
  top.append(icon, tag);

  const title = document.createElement("h3");
  title.textContent = app.name;
  const description = document.createElement("p");
  description.textContent = app.description;

  const bottom = document.createElement("div");
  bottom.className = "app-card-bottom";
  const date = document.createElement("span");
  date.className = "app-date";
  date.textContent = app.date || "A little experiment";
  const open = document.createElement("span");
  open.className = "app-open";
  open.innerHTML = 'Open app <span aria-hidden="true">↗</span>';
  bottom.append(date, open);

  card.append(top, title, description, bottom);
  return card;
}

function render() {
  const query = search.value.trim().toLowerCase();
  const selectedCategory = category.value;
  const visibleApps = apps.filter((app) => {
    const matchesText = `${app.name} ${app.description} ${app.category}`.toLowerCase().includes(query);
    const matchesCategory = selectedCategory === "all" || app.category === selectedCategory;
    return matchesText && matchesCategory;
  });

  grid.replaceChildren(...visibleApps.map(makeCard));
  count.textContent = `${String(visibleApps.length).padStart(2, "0")} ${visibleApps.length === 1 ? "APP" : "APPS"}`;
  emptyState.hidden = visibleApps.length > 0;
}

search.addEventListener("input", render);
category.addEventListener("change", render);
document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    search.focus();
  }
});

fetch("./data/apps.json")
  .then((response) => {
    if (!response.ok) throw new Error(`Could not load apps: ${response.status}`);
    return response.json();
  })
  .then((data) => {
    if (!Array.isArray(data)) throw new Error("The app catalog must be a JSON array.");
    apps = data;
    const categories = [...new Set(apps.map((app) => app.category).filter(Boolean))].sort();
    for (const name of categories) {
      const option = document.createElement("option");
      option.value = name;
      option.textContent = name;
      category.append(option);
    }
    render();
  })
  .catch((error) => {
    console.error(error);
    loadError.hidden = false;
  });
