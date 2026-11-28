import { deals } from "./data.js";
import { applyFilters, categories, parseHash, stateHash, stores } from "./filters.js";
import { dealPage, listPage, missingPage } from "./views.js";

const app = document.getElementById("app");
const search = document.getElementById("search");
const cats = document.getElementById("cats");
const storeSelect = document.getElementById("store");
const minSelect = document.getElementById("min");
const sortSelect = document.getElementById("sort");
const lowsToggle = document.getElementById("lows");
const filtersBar = document.getElementById("filters");

let state = parseHash(location.hash);

function syncControls() {
  search.value = state.q;
  storeSelect.value = state.store;
  minSelect.value = String(state.min);
  sortSelect.value = state.sort;
  lowsToggle.checked = state.lows;
  for (const button of cats.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button.dataset.cat === state.cat));
  }
}

function renderList() {
  const shown = applyFilters(deals, state);
  app.innerHTML = listPage(shown, deals.length, state);
  window.__shotReady = true;
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    filtersBar.hidden = true;
    if (found) {
      document.title = found.title + " | Bargain Beacon";
      const others = deals.filter((d) => d.group === found.group && d.id !== found.id);
      app.innerHTML = dealPage(found, others);
    } else {
      document.title = "Not found | Bargain Beacon";
      app.innerHTML = missingPage();
    }
  } else {
    filtersBar.hidden = false;
    document.title = "Bargain Beacon: Black Friday deal finder";
    renderList();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function pushState() {
  history.replaceState(null, "", stateHash(state));
}

function buildControls() {
  const catButton = (name) => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.cat = name;
    button.textContent = name;
    button.addEventListener("click", () => {
      state.cat = name;
      pushState();
      syncControls();
      renderList();
    });
    return button;
  };
  cats.appendChild(catButton("All"));
  for (const name of categories(deals)) cats.appendChild(catButton(name));
  for (const name of stores(deals)) {
    const option = document.createElement("option");
    option.value = name;
    option.textContent = name;
    storeSelect.appendChild(option);
  }
}

search.addEventListener("input", () => {
  state.q = search.value;
  pushState();
  renderList();
});

storeSelect.addEventListener("change", () => {
  state.store = storeSelect.value;
  pushState();
  renderList();
});

minSelect.addEventListener("change", () => {
  state.min = Number(minSelect.value);
  pushState();
  renderList();
});

sortSelect.addEventListener("change", () => {
  state.sort = sortSelect.value;
  pushState();
  renderList();
});

lowsToggle.addEventListener("change", () => {
  state.lows = lowsToggle.checked;
  pushState();
  renderList();
});

window.addEventListener("hashchange", () => {
  if (location.hash.startsWith("#/deal/") || !location.hash.includes("?")) {
    state = parseHash(location.hash);
    syncControls();
    render();
  }
});

buildControls();
syncControls();
render();
