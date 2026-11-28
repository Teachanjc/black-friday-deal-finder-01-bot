import { discountPercent } from "./views.js";

export function defaultState() {
  return { q: "", cat: "All", store: "All", min: 0, sort: "saving", lows: false };
}

export function parseHash(hash) {
  const state = defaultState();
  const mark = hash.indexOf("?");
  if (mark === -1) return state;
  const params = new URLSearchParams(hash.slice(mark + 1));
  if (params.get("q")) state.q = params.get("q");
  if (params.get("cat")) state.cat = params.get("cat");
  if (params.get("store")) state.store = params.get("store");
  const min = Number(params.get("min"));
  if (Number.isFinite(min) && min > 0) state.min = min;
  if (params.get("sort")) state.sort = params.get("sort");
  state.lows = params.get("lows") === "1";
  return state;
}

export function stateHash(state) {
  const params = new URLSearchParams();
  if (state.q) params.set("q", state.q);
  if (state.cat !== "All") params.set("cat", state.cat);
  if (state.store !== "All") params.set("store", state.store);
  if (state.min > 0) params.set("min", String(state.min));
  if (state.sort !== "saving") params.set("sort", state.sort);
  if (state.lows) params.set("lows", "1");
  const text = params.toString();
  return text ? "#/?" + text : "#/";
}

export function applyFilters(all, state) {
  const q = state.q.trim().toLowerCase();
  let shown = all.filter((d) => {
    if (state.lows && d.verdict !== "new-low") return false;
    if (state.cat !== "All" && d.category !== state.cat) return false;
    if (state.store !== "All" && d.store !== state.store) return false;
    if (discountPercent(d) < state.min) return false;
    if (q !== "") {
      const hay = (d.title + " " + d.store + " " + d.category).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  const bySaving = (a, b) => discountPercent(b) - discountPercent(a) || (b.was - b.price) - (a.was - a.price);
  const byDollars = (a, b) => (b.was - b.price) - (a.was - a.price);
  const byPrice = (a, b) => a.price - b.price;
  if (state.sort === "dollars") shown = shown.slice().sort(byDollars);
  else if (state.sort === "price") shown = shown.slice().sort(byPrice);
  else shown = shown.slice().sort(bySaving);
  return shown;
}

export function categories(all) {
  const seen = [];
  for (const d of all) {
    if (!seen.includes(d.category)) seen.push(d.category);
  }
  return seen.sort();
}

export function stores(all) {
  const seen = [];
  for (const d of all) {
    if (!seen.includes(d.store)) seen.push(d.store);
  }
  return seen.sort();
}
