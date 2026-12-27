// Spielfiguren zur Auswahl für den Menschen am Tisch, Rahmen 100 x 100
const auge = (x, y, r = 4.6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#1b1a1d"/><circle cx="${x - 1.4}" cy="${y - 1.6}" r="${r * 0.32}" fill="#fff"/>`;
const BILD = {
  fuchs: ['Fuchs', '#a9d3dc', `<path d="M16 104q0-34 34-36 34 2 34 36z" fill="#c95a1e"/><path d="M36 104q0-24 14-30 14 6 14 30z" fill="#fff6ea"/>
    <path d="M22 14l22 18-20 18zM78 14L56 32l20 18z" fill="#c95a1e"/><path d="M26 22l12 11-11 9zM74 22L62 33l11 9z" fill="#4a2413"/>
    <path d="M50 78Q22 66 21 44q8-18 29-18t29 18q-1 22-29 34z" fill="#e2702a"/><path d="M50 78Q26 68 21 47q18 0 25 14l4 9 4-9q7-14 25-14-5 21-29 31z" fill="#fff6ea"/>
    ${auge(38, 48)}${auge(62, 48)}<ellipse cx="50" cy="72" rx="5.5" ry="4.5" fill="#1b1a1d"/>`],
  papageitaucher: ['Papagei\u00adtaucher', '#f3d08c', `<path d="M16 104q0-38 34-40 34 2 34 40z" fill="#26262c"/><path d="M34 104q0-26 16-30 16 4 16 30z" fill="#fff"/>
    <circle cx="50" cy="44" r="27" fill="#26262c"/><path d="M50 26q-20 0-21 18 2 18 21 20 19-2 21-20-1-18-21-18z" fill="#f4f4f2"/><path d="M50 17q-9 0-8 24h16q1-24-8-24z" fill="#26262c"/>
    ${auge(38, 42, 4)}${auge(62, 42, 4)}<path d="M39 53q11-13 22 0-2 17-11 22-9-5-11-22z" fill="#e8622a"/><path d="M39 53q11-13 22 0l-1 5q-10-9-20 0z" fill="#4a5f86"/><path d="M41 62q9-7 18 0" stroke="#f5c451" stroke-width="2.5" fill="none"/>`],
  igel: ['Igel', '#b8d6a0', `<path d="M14 104q0-34 36-36t36 36z" fill="#5d4030"/><path d="M50 8l7 9 9-6 3 11 11-2-1 11 11 3-6 10 9 7-9 7 5 11-12 2 0 12-11-3-6 10H40l-6-10-11 3 0-12-12-2 5-11-9-7 9-7-6-10 11-3-1-11 11 2 3-11 9 6z" fill="#5d4030"/>
    <path d="M50 26q-26 2-26 28 4 24 26 26 22-2 26-26 0-26-26-28z" fill="#eccba2"/><path d="M50 26q-12 0-19 9l9 1 3 6 7-7 7 7 3-6 9-1q-7-9-19-9z" fill="#5d4030"/>
    ${auge(39, 52)}${auge(61, 52)}<ellipse cx="50" cy="63" rx="6" ry="5" fill="#1b1a1d"/><path d="M43 70q7 5 14 0" stroke="#8a5a3a" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="33" cy="63" r="4" fill="#e59a84" opacity=".6"/><circle cx="67" cy="63" r="4" fill="#e59a84" opacity=".6"/>`],
  krabbe: ['Krabbe', '#86c3cf', `<path d="M0 84q50-12 100 0v20H0z" fill="#ecd49c"/><path d="M24 74l-13 12M30 80l-8 13M76 74l13 12M70 80l8 13" stroke="#a82c20" stroke-width="5" stroke-linecap="round"/>
    <path d="M26 60Q10 56 12 38M74 60q16-4 14-22" stroke="#a82c20" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M12 42Q-1 28 10 14l5 12 9-9q5 18-12 25zM88 42q13-14 2-28l-5 12-9-9q-5 18 12 25z" fill="#d8402e"/>
    <path d="M40 48V30M60 48V30" stroke="#a82c20" stroke-width="4"/><circle cx="40" cy="28" r="8" fill="#fff"/><circle cx="60" cy="28" r="8" fill="#fff"/>${auge(41, 29, 4)}${auge(59, 29, 4)}
    <path d="M50 42q32 0 32 22-4 22-32 22T18 64q0-22 32-22z" fill="#d8402e"/><path d="M28 54q8-7 18-7" stroke="#f08a72" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M39 66q11 10 22 0" stroke="#5e130c" stroke-width="3" fill="none" stroke-linecap="round"/>`],
  katze: ['Katze', '#e9b9a4', `<path d="M18 104q0-36 32-38 32 2 32 38z" fill="#4b5058"/><path d="M38 104q0-22 12-27 12 5 12 27z" fill="#fff"/><path d="M21 12l22 15-19 20zM79 12L57 27l19 20z" fill="#4b5058"/><path d="M26 20l11 8-10 9zM74 20l-11 8 10 9z" fill="#e59a94"/>
    <path d="M50 22q-29 2-29 28 3 25 29 27 26-2 29-27 0-26-29-28z" fill="#4b5058"/><path d="M50 40q-6 12-19 17 3 18 19 20 16-2 19-20-13-5-19-17z" fill="#fff"/><path d="M44 24l2 10M50 23v12M56 24l-2 10" stroke="#30343a" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="37" cy="47" rx="6" ry="6.5" fill="#b9d64f"/><ellipse cx="63" cy="47" rx="6" ry="6.5" fill="#b9d64f"/><ellipse cx="37" cy="47" rx="2" ry="5.5" fill="#1b1a1d"/><ellipse cx="63" cy="47" rx="2" ry="5.5" fill="#1b1a1d"/>
    <path d="M45.5 57h9L50 62z" fill="#d9756c"/><path d="M50 62v4q-4 4-8 1M50 66q4 4 8 1" stroke="#4b5058" stroke-width="1.8" fill="none"/><path d="M34 62l-19-3M34 66l-18 3M66 62l19-3M66 66l18 3" stroke="#fff" stroke-width="1.4"/>`],
  eule: ['Eule', '#c9bfe0', `<path d="M16 104q0-44 34-46 34 2 34 46z" fill="#7a5433"/><path d="M34 104q0-26 16-30 16 4 16 30z" fill="#e8d3ac"/><path d="M42 84l4 4 4-4 4 4 4-4M40 93l5 4 5-4 5 4 5-4" stroke="#a37c50" stroke-width="2" fill="none"/>
    <path d="M22 14q14 8 28 8t28-8q4 14 2 32-4 28-30 30-26-2-30-30-2-18 2-32z" fill="#7a5433"/><circle cx="36" cy="46" r="15" fill="#f4e6c8"/><circle cx="64" cy="46" r="15" fill="#f4e6c8"/><circle cx="36" cy="46" r="9" fill="#f0a72e"/><circle cx="64" cy="46" r="9" fill="#f0a72e"/>
    ${auge(36, 46, 5.4)}${auge(64, 46, 5.4)}<path d="M50 50l6 7-6 9-6-9z" fill="#d98a1f"/><path d="M22 30q14-4 28 8 14-12 28-8" stroke="#543820" stroke-width="4" fill="none" stroke-linecap="round"/>`],
};
export const FIGUREN = Object.entries(BILD).map(([id, [name]]) => ({ id, name }));
let nr = 0;
export function figurSvg(id) {
  if (!id) return '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48" fill="#fffdf8"/><text x="50" y="70" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="58" fill="#a3322a">?</text></svg>';
  const [, grund, innen] = BILD[id] ?? BILD.fuchs, c = `f${nr++}`;
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><clipPath id="${c}"><circle cx="50" cy="50" r="48"/></clipPath><g clip-path="url(#${c})"><path d="M0 0h100v100H0z" fill="${grund}"/>${innen}</g></svg>`;
}

/** Ziegenbock für die Bockrunde */
export const bockSvg = () => `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48" fill="#a9d3dc"/><path d="M6 68q44-16 88 0a48 48 0 0 1-88 0z" fill="#5f9150"/>
  <path d="M39 30Q30 8 10 14q14 4 17 24zM61 30Q70 8 90 14q-14 4-17 24z" fill="#8a7358"/><path d="M34 27q-8-11-18-12M66 27q8-11 18-12" stroke="#5f4d38" stroke-width="2" fill="none"/>
  <path d="M31 42Q14 38 8 48q12 8 25 3zM69 42q17-4 23 6-12 8-25 3z" fill="#d9cdb8"/><path d="M50 24q-19 1-20 19 1 21 10 32 5 6 10 6t10-6q9-11 10-32-1-18-20-19z" fill="#f6efe2"/><path d="M50 24q19 1 20 19-1 21-10 32-5 6-10 6 12-26 0-57z" fill="#d9cdb8"/>
  <path d="M43 78q7 4 14 0-1 13-7 19-6-6-7-19z" fill="#8a7358"/><ellipse cx="40" cy="47" rx="5" ry="4.5" fill="#f2b632"/><ellipse cx="60" cy="47" rx="5" ry="4.5" fill="#f2b632"/><path d="M36.500 47h7M56.500 47h7" stroke="#1b1a1d" stroke-width="2.600"/>
  <path d="M34 40l11 3M66 40l-11 3" stroke="#5f4d38" stroke-width="2.600" stroke-linecap="round"/><path d="M45 68q5 4 10 0M46 66v-2M54 66v-2" stroke="#5f4d38" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`;
