/**
 * Información de Campaña — versión web (solo lectura, sin registro).
 * Lee data/<c>.json (parámetro ?c=, por defecto «default») exportado desde el módulo de Foundry
 * con «Exportar para la web». Reutiliza las mismas constantes, textos y orden que el módulo.
 */
import { CATEGORIES, GROUPS, FIELDS, SORTS_BY_CATEGORY, defaultSort, normalizeEntry } from "./constants.mjs";
import { norm, groupKey, groupLabel, groupLabelOne, fieldLabel, categoryLabel, sizeLabel, crText } from "./text.mjs";
import { sortEntries } from "./sorting.mjs";

const params = new URLSearchParams(location.search);
const lang = (params.get("lang") || navigator.language || "es").toLowerCase().startsWith("en") ? "en" : "es";
const dict = await fetch(`lang/${lang}.json`).then(r => r.json());
const get = key => key.split(".").reduce((o, k) => o?.[k], dict) ?? key;
// Mismo contrato que usan text.mjs y el módulo: game.i18n.localize / format
globalThis.game = { i18n: { lang, localize: get, format: (k, d) => get(k).replace(/\{(\w+)\}/g, (_, x) => d?.[x] ?? "") } };
const L = get, F = game.i18n.format;
document.documentElement.lang = lang;

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const themeVar = (name, fallback) => getComputedStyle(document.querySelector(".bestiary-window") ?? document.body).getPropertyValue(name).trim() || fallback; // colores del tema (styles.css)
const PLACEHOLDER = "data:image/svg+xml;utf8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="${themeVar("--bz-panel-2", "#2c2418")}"/><circle cx="50" cy="38" r="16" fill="${themeVar("--bz-muted", "#a99d82")}"/><path d="M20 90c0-22 14-34 30-34s30 12 30 34z" fill="${themeVar("--bz-muted", "#a99d82")}"/></svg>`);
const imgOf = e => (/^(data:|https?:)/.test(e.img) ? e.img : PLACEHOLDER); // las rutas locales de Foundry no existen aquí
const isShown = e => e.state === "discovered";

const app = document.getElementById("app");
const state = { cat: "bestiary", views: {}, entries: [], campaign: "", error: "" };
const view = () => (state.views[state.cat] ??= { group: "all", sort: defaultSort(state.cat), search: "", selected: null });

function setData(data) {
  state.entries = (data?.entries ?? []).filter(e => e?.id && e.state !== "hidden").map(normalizeEntry);
  state.campaign = data?.campaign ?? "";
  state.error = "";
  document.title = state.campaign ? `${state.campaign} — ${L("BEST.Window.Title")}` : L("BEST.Window.Title");
}

function render({ refocus = false } = {}) {
  const cat = state.cat, v = view();
  const visible = state.entries.filter(e => e.category === cat);
  const found = visible.filter(isShown).length;

  const counts = new Map();
  for (const e of visible) counts.set(groupKey(e), (counts.get(groupKey(e)) ?? 0) + 1);
  if (v.group !== "all" && !counts.has(v.group)) v.group = "all";
  const groups = [
    { id: "all", icon: "fa-solid fa-border-all", label: L("BEST.Window.AllTypes"), count: visible.length },
    ...GROUPS[cat].filter(g => counts.has(g.id)).map(g => ({ ...g, label: groupLabel(cat, g.id), count: counts.get(g.id) }))
  ];

  const term = norm(v.search);
  let list = visible.filter(e => v.group === "all" || groupKey(e) === v.group);
  if (term) list = list.filter(e => isShown(e) && norm(e.name).includes(term));
  list = sortEntries(list, v.sort, { isGM: false, locale: lang });
  if (!SORTS_BY_CATEGORY[cat].includes(v.sort)) v.sort = defaultSort(cat);
  const previous = v.selected;
  if (!list.some(e => e.id === v.selected)) v.selected = list[0]?.id ?? null;
  const sel = list.find(e => e.id === v.selected);

  const badge = e => (!isShown(e) ? "" : cat === "bestiary" ? `${L("BEST.Window.Difficulty")} ${crText(e.cr)}` : cat === "history" ? (e.fields.date ?? "") : "");
  const scale = e => `transform:scale(${Number(e.imgScale) || 1})`;
  const cards = list.map(e => {
    const s = isShown(e), b = badge(e);
    return `<li><button type="button" class="bestiary-card ${e.id === v.selected ? "selected" : ""} ${s ? "" : "is-unknown"}" data-action="select" data-id="${esc(e.id)}" ${s ? "" : `title="${esc(e.hint?.trim() || L("BEST.Window.UnknownHint"))}"`}>
      <img src="${esc(imgOf(e))}" alt="" loading="lazy" style="${scale(e)}">${s ? "" : '<i class="fa-solid fa-lock bestiary-card-lock"></i>'}${b ? `<span class="bestiary-card-cr">${esc(b)}</span>` : ""}
      <span class="bestiary-card-name">${esc(s ? e.name : "???")}</span></button></li>`;
  }).join("");

  const rows = items => (items.length ? `<dl class="bestiary-rows">${items.map(r => `<div class="bestiary-row"><dt>${esc(r.label)}</dt><dd>${esc(r.value)}</dd></div>`).join("")}</dl>` : "");
  let detail = `<p class="bestiary-empty">${L("BEST.Window.SelectOne")}</p>`;
  if (sel) {
    const s = isShown(sel);
    const tags = s ? [`<span class="bestiary-tag"><i class="fa-solid fa-tag"></i> ${esc(groupLabelOne(cat, groupKey(sel)))}</span>`] : [];
    if (s && cat === "bestiary") tags.push(`<span class="bestiary-tag"><i class="fa-solid fa-skull"></i> ${L("BEST.Window.Difficulty")} ${esc(crText(sel.cr))}</span>`);
    const fieldRows = s ? FIELDS[cat].map(k => ({ label: fieldLabel(cat, k), value: sel.fields[k] })).filter(r => String(r.value ?? "").trim()) : [];
    const extraRows = s ? sel.extras.filter(x => String(x.label ?? "").trim() || String(x.value ?? "").trim()).map(x => ({ label: x.label, value: x.value })) : [];
    const subtitle = s ? (cat === "bestiary" ? sizeLabel(sel.size) : sel.subtitle) : "—";
    detail = `<div class="bestiary-portrait ${s ? "" : "is-unknown"}"><img src="${esc(imgOf(sel))}" alt="" style="${scale(sel)}"></div>
      <h2 class="bestiary-name">${esc(s ? sel.name : "???")}</h2>
      ${subtitle ? `<p class="bestiary-size">${esc(subtitle)}</p>` : ""}
      ${tags.length ? `<p class="bestiary-tags">${tags.join("")}</p>` : ""}
      ${rows(fieldRows)}
      <div class="bestiary-desc ${s ? "" : "is-hint"}"><p>${esc(s ? (sel.description?.trim() || L("BEST.Window.NoDescription")) : (sel.hint?.trim() || L("BEST.Window.UnknownHint")))}</p></div>
      ${extraRows.length ? `<h3 class="bestiary-extras-title">${L("BEST.Window.Extras")}</h3>${rows(extraRows)}` : ""}`;
  }

  // Conserva el scroll al re-renderizar (la lista y el detalle se vuelven a dibujar enteros)
  const keep = { page: scrollY, grid: app.querySelector(".bestiary-grid")?.scrollTop ?? 0, detail: previous === v.selected ? (app.querySelector(".bestiary-detail")?.scrollTop ?? 0) : 0 };

  app.innerHTML = `<div class="bestiary-root">
    <header class="bestiary-head">
      <h1 class="bestiary-title"><i class="fa-solid fa-book-atlas"></i> ${esc(state.campaign || L("BEST.Window.Title"))}</h1>
      <div class="bestiary-progress"><span class="bestiary-progress-text">${F("BEST.Window.Progress", { found, total: visible.length })}</span>
        <span class="bestiary-progress-bar"><i style="width:${visible.length ? Math.round((found / visible.length) * 100) : 0}%"></i></span></div>
      <div class="bestiary-tools">
        <label class="bestiary-search-wrap"><i class="fa-solid fa-magnifying-glass"></i>
          <input type="search" class="bestiary-search" value="${esc(v.search)}" placeholder="${esc(L("BEST.Window.Search"))}" autocomplete="off"></label>
        <label class="bestiary-sort-wrap"><span>${L("BEST.Window.SortBy")}</span>
          <select class="bestiary-sort">${SORTS_BY_CATEGORY[cat].map(o => `<option value="${o}" ${o === v.sort ? "selected" : ""}>${esc(L(`BEST.Sort.${o}`))}</option>`).join("")}</select></label>
        <button type="button" class="icon fa-solid fa-folder-open" data-action="open" title="${esc(lang === "en" ? "Open a data file…" : "Abrir un archivo de datos…")}"></button>
      </div>
    </header>
    ${state.error ? `<p class="bw-note">${esc(state.error)}</p>` : ""}
    <nav class="bestiary-cats" role="tablist">${CATEGORIES.map(c => `<button type="button" role="tab" class="bestiary-cat ${c.id === cat ? "active" : ""}" data-action="cat" data-id="${c.id}"><i class="${c.icon}"></i> <span>${esc(categoryLabel(c.id))}</span> <em>${state.entries.filter(e => e.category === c.id).length}</em></button>`).join("")}</nav>
    <div class="bestiary-body">
      <nav class="bestiary-types">${groups.map(g => `<button type="button" class="bestiary-type ${g.id === v.group ? "active" : ""}" data-action="group" data-id="${g.id}"><i class="${g.icon}"></i><span class="bestiary-type-label">${esc(g.label)}</span><em>${g.count}</em></button>`).join("")}</nav>
      <section class="bestiary-grid"><p class="bestiary-count">${F("BEST.Window.Count", { shown: list.length })}</p>
        ${cards ? `<ul class="bestiary-cards">${cards}</ul>` : `<p class="bestiary-empty">${L(visible.length ? "BEST.Window.EmptyFilter" : "BEST.Window.EmptyAll")}</p>`}</section>
      <aside class="bestiary-detail">${detail}</aside>
    </div></div>`;

  app.querySelector(".bestiary-grid").scrollTop = keep.grid;
  app.querySelector(".bestiary-detail").scrollTop = keep.detail;
  scrollTo(0, keep.page);
  if (refocus) { const s = app.querySelector(".bestiary-search"); s.focus(); s.setSelectionRange(s.value.length, s.value.length); }
}

let timer;
app.addEventListener("input", ev => {
  if (!ev.target.matches(".bestiary-search")) return;
  view().search = ev.target.value;
  clearTimeout(timer);
  timer = setTimeout(() => render({ refocus: true }), 180);
});
app.addEventListener("change", ev => { if (ev.target.matches(".bestiary-sort")) { view().sort = ev.target.value; render(); } });
app.addEventListener("click", ev => {
  const t = ev.target.closest("[data-action]");
  if (!t) return;
  const { action, id } = t.dataset;
  if (action === "cat") { state.cat = id; render(); }
  else if (action === "group") { view().group = id; render(); }
  else if (action === "select") {
    view().selected = id;
    render();
    if (matchMedia("(max-width: 880px)").matches) app.querySelector(".bestiary-detail")?.scrollIntoView({ behavior: "smooth" });
  } else if (action === "open") document.getElementById("file").click();
});

// Abrir un archivo local (útil para probarlo antes de subirlo)
document.getElementById("file").addEventListener("change", async ev => {
  try {
    const data = JSON.parse(await ev.target.files[0].text());
    if (data?.format !== "campaign-info") throw new Error("formato");
    setData(data);
  } catch (_) { state.error = lang === "en" ? "That file is not a valid export." : "Ese archivo no es una exportación válida."; }
  ev.target.value = "";
  render();
});

const id = (params.get("c") || "default").replace(/[^a-z0-9-]/gi, "");
try {
  const res = await fetch(`data/${id}.json`, { cache: "no-cache" });
  if (!res.ok) throw new Error(res.status);
  setData(await res.json());
} catch (_) {
  state.error = lang === "en" ? `Could not load data/${id}.json` : `No se pudo cargar data/${id}.json`;
}
render();
