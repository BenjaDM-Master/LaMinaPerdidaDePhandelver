/** Orden de fichas (puro, sin dependencias de Foundry → fácil de probar). */
const hasNum = v => v !== null && v !== undefined && v !== "" && Number.isFinite(Number(v));

/**
 * @param {object[]} list
 * @param {"name-asc"|"name-desc"|"cr-asc"|"cr-desc"|"order-asc"|"order-desc"} sort
 *   cr → dificultad (bestiario) · order → orden cronológico (historia)
 * @param {{isGM?: boolean, locale?: string}} opts
 *  - Para los jugadores, las fichas no descubiertas van SIEMPRE al final (así el orden no revela datos).
 *  - Por VD u orden cronológico, las fichas sin valor van al final en ambos sentidos; los empates, por nombre.
 */
export function sortEntries(list, sort, { isGM = false, locale = "es" } = {}) {
  const collator = new Intl.Collator(locale, { sensitivity: "base", numeric: true });
  const dir = sort.endsWith("desc") ? -1 : 1;
  const key = sort.startsWith("cr") ? "cr" : sort.startsWith("order") ? "order" : null;
  const rank = e => (!isGM && e.state !== "discovered" ? 1 : 0);

  return [...list].sort((a, b) => {
    if (rank(a) !== rank(b)) return rank(a) - rank(b);
    if (key) {
      const ha = hasNum(a[key]);
      const hb = hasNum(b[key]);
      if (ha !== hb) return ha ? -1 : 1;
      if (ha && Number(a[key]) !== Number(b[key])) return (Number(a[key]) - Number(b[key])) * dir;
      return collator.compare(a.name, b.name);
    }
    return collator.compare(a.name, b.name) * dir;
  });
}
