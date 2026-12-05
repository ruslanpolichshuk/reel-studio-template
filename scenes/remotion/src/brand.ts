// Бренд Saryarqa — копия brand/tokens.json.
export const C = {
  espresso: "#221A15", // фон «стол»
  paper: "#F2EADB", // карточки, текст на тёмном
  straw: "#CDB27E", // линии, подписи
  wormwood: "#8F9A7E", // второстепенные плашки
  dusk: "#56656F", // вечернее небо
  qyzyl: "#DC6343", // терракота: ровно ОДНО место в кадре
} as const;

export const FONT = {
  display: "Cormorant", // заголовки, 500–600, курсив для акцентов
  text: "Onest", // текст, цены, кнопки
  note: "Caveat", // пометки от руки, до 6 слов
} as const;

export const W = 1080;
export const H = 1920;

// Безопасная зона: без текста сверху 250 px, снизу 420 px, справа 170 px.
export const SAFE = { left: 90, right: W - 170, top: 250, bottom: H - 420 } as const;
export const SAFE_W = SAFE.right - SAFE.left; // 820
export const SAFE_CX = (SAFE.left + SAFE.right) / 2; // 500 — центр безопасной зоны
