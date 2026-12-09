/** Utilidades de texto (localización, formato y búsqueda). */
import { TYPE_IDS, SIZES, GROUP_IDS } from "./constants.mjs";

export const L = key => game.i18n.localize(key);
export const F = (key, data) => game.i18n.format(key, data);

/** Minúsculas y sin acentos, para buscar «dragon» y encontrar «Dragón». */
export const norm = value =>
  String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

export const typeKey = type => (TYPE_IDS.includes(type) ? type : "other");
export const typeLabel = type => L(`BEST.Types.${typeKey(type)}`);       // plural (menú lateral)
export const typeLabelOne = type => L(`BEST.TypeOne.${typeKey(type)}`);  // singular (ficha)
export const sizeLabel = size => (SIZES.includes(size) ? L(`BEST.Sizes.${size}`) : "—");

export const categoryLabel = category => L(`BEST.Cat.${category}`);

/** Clave del grupo (menú lateral) de una ficha: el tipo de criatura en el bestiario, `group` en el resto. */
export function groupKey(entry) {
  if (entry.category === "bestiary") return typeKey(entry.type);
  return GROUP_IDS[entry.category]?.includes(entry.group) ? entry.group : "other";
}
export const groupLabel = (category, id) => (category === "bestiary" ? typeLabel(id) : L(`BEST.Groups.${category}.${id}`));
export const groupLabelOne = (category, id) => (category === "bestiary" ? typeLabelOne(id) : L(`BEST.GroupsOne.${category}.${id}`)); // singular
export const fieldLabel = (category, key) => L(`BEST.Fields.${category}.${key}`);

/** 0.125 → "1/8", 0.5 → "1/2", null → "—". */
export function crText(cr) {
  if (cr === null || cr === undefined || cr === "") return "—";
  const n = Number(cr);
  if (n === 0.125) return "1/8";
  if (n === 0.25) return "1/4";
  if (n === 0.5) return "1/2";
  return String(n);
}

/** Escapa HTML para insertarlo en mensajes/diálogos. */
export const esc = value => Handlebars.Utils.escapeExpression(String(value ?? ""));
