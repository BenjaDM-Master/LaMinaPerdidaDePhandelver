/** Constantes de Información de Campaña (antes «Bestiario de Campaña»; el id del módulo se mantiene para conservar los datos). */
export const MODULE_ID = "campaign-bestiary";
export const MENU_MODULE_ID = "campaign-start-menu";

/** Estados de una ficha (valen para todas las secciones). */
export const STATES = Object.freeze({
  DISCOVERED: "discovered", // se ve completa
  UNKNOWN: "unknown",       // visible como «???» con silueta y pista
  HIDDEN: "hidden"          // los jugadores no la ven
});

/** Subpestañas de la ventana, en orden. */
export const CATEGORIES = [
  { id: "bestiary", icon: "fa-solid fa-book-skull" },
  { id: "deities", icon: "fa-solid fa-hands-praying" },
  { id: "places", icon: "fa-solid fa-map-location-dot" },
  { id: "characters", icon: "fa-solid fa-user-group" },
  { id: "history", icon: "fa-solid fa-scroll" }
];
export const CATEGORY_IDS = CATEGORIES.map(c => c.id);

/** Tipos de criatura (orden canónico) con su icono. «other» recoge lo no reconocido. */
export const TYPES = [
  { id: "aberration", icon: "fa-solid fa-eye" },
  { id: "beast", icon: "fa-solid fa-paw" },
  { id: "celestial", icon: "fa-solid fa-dove" },
  { id: "construct", icon: "fa-solid fa-gears" },
  { id: "dragon", icon: "fa-solid fa-dragon" },
  { id: "elemental", icon: "fa-solid fa-wind" },
  { id: "fey", icon: "fa-solid fa-wand-magic-sparkles" },
  { id: "fiend", icon: "fa-solid fa-fire" },
  { id: "giant", icon: "fa-solid fa-mountain" },
  { id: "humanoid", icon: "fa-solid fa-person" },
  { id: "monstrosity", icon: "fa-solid fa-spider" },
  { id: "ooze", icon: "fa-solid fa-droplet" },
  { id: "plant", icon: "fa-solid fa-seedling" },
  { id: "undead", icon: "fa-solid fa-skull" },
  { id: "other", icon: "fa-solid fa-circle-question" }
];
export const TYPE_IDS = TYPES.map(t => t.id);

/**
 * Grupos del menú lateral de cada sección (el bestiario usa los tipos de criatura).
 * El texto de cada uno está en lang: BEST.Groups.<sección>.<id>
 */
export const GROUPS = {
  bestiary: TYPES,
  deities: [
    { id: "arcana", icon: "fa-solid fa-wand-sparkles" }, { id: "death", icon: "fa-solid fa-skull" },
    { id: "forge", icon: "fa-solid fa-hammer" }, { id: "grave", icon: "fa-solid fa-cross" },
    { id: "knowledge", icon: "fa-solid fa-book" }, { id: "life", icon: "fa-solid fa-heart-pulse" },
    { id: "light", icon: "fa-solid fa-sun" }, { id: "nature", icon: "fa-solid fa-leaf" },
    { id: "order", icon: "fa-solid fa-scale-balanced" }, { id: "peace", icon: "fa-solid fa-dove" },
    { id: "tempest", icon: "fa-solid fa-cloud-bolt" }, { id: "trickery", icon: "fa-solid fa-mask" },
    { id: "war", icon: "fa-solid fa-shield-halved" }, { id: "twilight", icon: "fa-solid fa-moon" },
    { id: "other", icon: "fa-solid fa-circle-question" }
  ],
  places: [
    { id: "region", icon: "fa-solid fa-earth-europe" }, { id: "city", icon: "fa-solid fa-city" },
    { id: "town", icon: "fa-solid fa-house" }, { id: "fortress", icon: "fa-solid fa-chess-rook" },
    { id: "dungeon", icon: "fa-solid fa-dungeon" }, { id: "ruin", icon: "fa-solid fa-monument" },
    { id: "wild", icon: "fa-solid fa-tree" }, { id: "temple", icon: "fa-solid fa-place-of-worship" },
    { id: "plane", icon: "fa-solid fa-infinity" }, { id: "other", icon: "fa-solid fa-circle-question" }
  ],
  characters: [
    { id: "ally", icon: "fa-solid fa-handshake" }, { id: "neutral", icon: "fa-solid fa-user" },
    { id: "rival", icon: "fa-solid fa-user-ninja" }, { id: "enemy", icon: "fa-solid fa-skull-crossbones" },
    { id: "patron", icon: "fa-solid fa-crown" }, { id: "companion", icon: "fa-solid fa-user-group" },
    { id: "other", icon: "fa-solid fa-circle-question" }
  ],
  history: [
    { id: "battle", icon: "fa-solid fa-fire-flame-curved" }, { id: "discovery", icon: "fa-solid fa-compass" },
    { id: "politics", icon: "fa-solid fa-landmark" }, { id: "disaster", icon: "fa-solid fa-burst" },
    { id: "prophecy", icon: "fa-solid fa-eye" }, { id: "legend", icon: "fa-solid fa-dragon" },
    { id: "era", icon: "fa-solid fa-hourglass-half" }, { id: "other", icon: "fa-solid fa-circle-question" }
  ]
};
export const GROUP_IDS = Object.fromEntries(Object.entries(GROUPS).map(([cat, list]) => [cat, list.map(g => g.id)]));

/**
 * Campos de texto sugeridos de cada sección (aparecen en el editor y, si están rellenos, en la ficha).
 * El texto de cada uno está en lang: BEST.Fields.<sección>.<clave>
 */
export const FIELDS = {
  bestiary: [],
  deities: ["pantheon", "alignment", "symbol", "followers", "rites"],
  places: ["region", "population", "ruler", "landmarks", "dangers"],
  characters: ["occupation", "species", "affiliation", "location", "motivation"],
  history: ["date", "place", "participants", "consequences"]
};

/** Opciones de orden de cada sección. */
export const SORTS_BY_CATEGORY = {
  bestiary: ["name-asc", "name-desc", "cr-asc", "cr-desc"],
  history: ["order-asc", "order-desc", "name-asc", "name-desc"],
  deities: ["name-asc", "name-desc"],
  places: ["name-asc", "name-desc"],
  characters: ["name-asc", "name-desc"]
};
export const defaultSort = category => SORTS_BY_CATEGORY[category]?.[0] ?? "name-asc";

/** Tamaños de dnd5e (claves de system.traits.size). */
export const SIZES = ["tiny", "sm", "med", "lg", "huge", "grg"];

/** Valores de desafío disponibles (null = sin definir). */
export const CRS = [null, 0, 0.125, 0.25, 0.5, ...Array.from({ length: 30 }, (_, i) => i + 1)];

export const DEFAULT_IMG = "icons/svg/mystery-man.svg";

/** Completa una ficha con todos los campos (las fichas antiguas del bestiario no tienen categoría). */
export const normalizeEntry = e => ({
  category: "bestiary",
  actorUuid: "",
  name: "",
  img: DEFAULT_IMG,
  imgScale: 1,
  size: "med",
  type: "beast",
  cr: null,
  group: "",
  subtitle: "",
  fields: {},
  extras: [],
  order: null,
  description: "",
  hint: "",
  state: STATES.UNKNOWN,
  ...e,
  fields: { ...(e?.fields ?? {}) },
  extras: Array.isArray(e?.extras) ? e.extras : []
});

export const newEntry = (data = {}) => normalizeEntry({ id: foundry.utils.randomID(), ...data });
