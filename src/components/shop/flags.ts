const nordic = (bg: string, cr: string, in2?: string) =>
  `<svg viewBox="0 0 22 16"><rect width="22" height="16" fill="${bg}"/><rect x="6" width="4" height="16" fill="${cr}"/><rect y="6" width="22" height="4" fill="${cr}"/>${in2 ? `<rect x="7" width="2" height="16" fill="${in2}"/><rect y="7" width="22" height="2" fill="${in2}"/>` : ""}</svg>`;
const h3 = (a: string, b: string, c: string) =>
  `<svg viewBox="0 0 3 3" preserveAspectRatio="none"><rect width="3" height="1" fill="${a}"/><rect y="1" width="3" height="1" fill="${b}"/><rect y="2" width="3" height="1" fill="${c}"/></svg>`;
const v3 = (a: string, b: string, c: string) =>
  `<svg viewBox="0 0 3 3" preserveAspectRatio="none"><rect width="1" height="3" fill="${a}"/><rect x="1" width="1" height="3" fill="${b}"/><rect x="2" width="1" height="3" fill="${c}"/></svg>`;

export const FLAGS: Record<string, { svg: string; note: string }> = {
  NO: { svg: nordic("#ba0c2f", "#fff", "#00205b"), note: "OSLO · HOME BASE" },
  SE: { svg: nordic("#006aa7", "#fecc00"), note: "SWEDEN" },
  DK: { svg: nordic("#c8102e", "#fff"), note: "DENMARK" },
  FI: { svg: nordic("#fff", "#002f6c"), note: "FINLAND" },
  IS: { svg: nordic("#02529c", "#fff", "#dc1e35"), note: "ICELAND" },
  DE: { svg: h3("#000", "#dd0000", "#ffce00"), note: "GERMANY" },
  NL: { svg: h3("#ae1c28", "#fff", "#21468b"), note: "EINDHOVEN · LIVA FOOD" },
  FR: { svg: v3("#002395", "#fff", "#ed2939"), note: "NICE · EKIP CAMPAIGN" },
  IT: { svg: v3("#009246", "#fff", "#ce2b37"), note: "ITALY" },
  IE: { svg: v3("#169b62", "#fff", "#ff883e"), note: "IRELAND" },
  BE: { svg: v3("#111", "#fdda24", "#ef3340"), note: "BELGIUM" },
  AT: { svg: h3("#c8102e", "#fff", "#c8102e"), note: "AUSTRIA" },
  EE: { svg: h3("#0072ce", "#000", "#fff"), note: "ESTONIA" },
  LT: { svg: h3("#fdb913", "#006a44", "#c1272d"), note: "LITHUANIA" },
  HU: { svg: h3("#ce2939", "#fff", "#477050"), note: "HUNGARY" },
  PL: { svg: `<svg viewBox="0 0 2 2" preserveAspectRatio="none"><rect width="2" height="1" fill="#fff"/><rect y="1" width="2" height="1" fill="#dc143c"/></svg>`, note: "POLAND" },
  UA: { svg: `<svg viewBox="0 0 2 2" preserveAspectRatio="none"><rect width="2" height="1" fill="#0057b7"/><rect y="1" width="2" height="1" fill="#ffd700"/></svg>`, note: "UKRAINE" },
  CH: { svg: `<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#da291c"/><rect x="13" y="4" width="4" height="12" fill="#fff"/><rect x="9" y="8" width="12" height="4" fill="#fff"/></svg>`, note: "SWITZERLAND" },
  JP: { svg: `<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="6" fill="#bc002d"/></svg>`, note: "JAPAN" },
  CZ: { svg: `<svg viewBox="0 0 30 20"><rect width="30" height="10" fill="#fff"/><rect y="10" width="30" height="10" fill="#d7141a"/><path d="M0 0L15 10L0 20z" fill="#11457e"/></svg>`, note: "CZECHIA" },
  ES: { svg: `<svg viewBox="0 0 4 4" preserveAspectRatio="none"><rect width="4" height="4" fill="#aa151b"/><rect y="1" width="4" height="2" fill="#f1bf00"/></svg>`, note: "SPAIN" },
  GR: { svg: `<svg viewBox="0 0 27 18"><rect width="27" height="18" fill="#0d5eaf"/>${[1, 3, 5, 7].map((i) => `<rect y="${i * 2}" width="27" height="2" fill="#fff"/>`).join("")}<rect width="10" height="10" fill="#0d5eaf"/><rect x="4" width="2" height="10" fill="#fff"/><rect y="4" width="10" height="2" fill="#fff"/></svg>`, note: "GREECE" },
  LV: { svg: `<svg viewBox="0 0 10 5" preserveAspectRatio="none"><rect width="10" height="5" fill="#9e3039"/><rect y="2" width="10" height="1" fill="#fff"/></svg>`, note: "LATVIA" },
  CO: { svg: h3("#fcd116", "#003893", "#ce1126"), note: "COLOMBIA" },
};

export const FLAG_ROWS = [
  ["SE", "DK", "FI", "IS", "EE", "LV", "LT", "DE", "NL", "BE"],
  ["FR", "IT", "IE", "AT", "PL", "CZ", "CH"],
  ["NO", "HU", "UA", "ES", "GR", "JP", "CO"],
];
