// Gezeichnetes Kartenblatt (deutsche Indizes A, 10, K, D, B) und Mitspieler als SVG
const FORM = {
  herz: 'M12 21.5C5 15.5 1.8 12 1.8 7.6A5.3 5.3 0 0 1 12 6a5.3 5.3 0 0 1 10.2 1.600C22.2 12 19 15.5 12 21.500z',
  karo: 'M12 1.500Q15 7.5 20.5 12 15 16.5 12 22.5 9 16.5 3.5 12 9 7.5 12 1.500z',
  pik: 'M12 1.500C7 8 2.5 10.5 2.5 15a4.6 4.6 0 0 0 8.2 2.800C10.5 20 9.5 21.5 8 22.500h8c-1.5-1-2.5-2.5-2.7-4.700A4.6 4.6 0 0 0 21.5 15C21.5 10.5 17 8 12 1.500z',
  kreuz: 'M12 1.500a4.8 4.8 0 0 1 4.2 7.2 4.8 4.8 0 1 1-2.9 8.300c.2 2.6 1.2 4.3 2.7 5.500H8c1.5-1.2 2.5-2.9 2.7-5.500a4.8 4.8 0 1 1-2.9-8.300A4.8 4.8 0 0 1 12 1.500z',
};
const TINTE = { herz: '#c8202f', karo: '#c8202f', pik: '#1b1a1d', kreuz: '#1b1a1d' };
const KLEID = { kreuz: ['#1d6b4f', '#e9b63c'], pik: ['#27508a', '#e9b63c'], herz: ['#b8232f', '#f0c65a'], karo: ['#d9782a', '#27508a'] };
const HAAR = { kreuz: '#3b2417', pik: '#6d4020', herz: '#c98a2e', karo: '#e0b04c' };

export const zeichen = (f, x = 0, y = 0, g = 24, dreh = '') =>
  `<path transform="translate(${x} ${y}) scale(${g / 24}) ${dreh}" d="${FORM[f]}" fill="${TINTE[f]}"/>`;
export const farbsymbol = f => `<svg class="sym" viewBox="0 0 24 24" aria-hidden="true">${zeichen(f)}</svg>`;

function figur(f, w) {
  const [k, z] = KLEID[f], h = HAAR[f];
  const kopf = `<rect x="45" y="46" width="10" height="11" fill="#e6b792"/><ellipse cx="50" cy="38" rx="10.5" ry="12.5" fill="#f5d0ae"/>
    <path d="M50 25.500a10.5 12.5 0 0 1 0 25z" fill="#e6b792" opacity=".55"/>
    <circle cx="46" cy="37" r="1.3" fill="#222"/><circle cx="54" cy="37" r="1.3" fill="#222"/>
    <path d="M43.5 33.500q2.5-1.6 4.6-.3M52 33.200q2.3-1.3 4.5.3M50 37.500l-1 4.500h2" fill="none" stroke="#7a4a30" stroke-width=".9"/>
    <path d="M47 45.500q3 2 6 0" fill="none" stroke="#b03038" stroke-width="1.5" stroke-linecap="round"/>`;
  const rumpf = `<path d="M23 75V68Q30 56 43 54h14q13 2 20 14v7z" fill="${k}"/><path d="M57 54q13 2 20 14v7H61z" fill="#000" opacity=".16"/>
    <path d="M43 54l7 21 7-21z" fill="${z}"/><path d="M43 54l7 21M57 54l-7 21" stroke="#fff" stroke-width="1.4"/>
    <path d="M30 61l5 14M70 61l-5 14" stroke="${z}" stroke-width="2.2"/>`;
  if (w === 'K') return `<path d="M37 34q-3 14 2 21h22q5-7 2-21z" fill="${h}"/>${rumpf}${kopf}
    <path d="M39.5 40q1 17 10.5 18 9.5-1 10.5-18-3 3.5-7 3-3.5-1.6-7 0-4 .5-7-3z" fill="${h}"/><path d="M47 46q3 1.6 6 0" stroke="#8a2430" stroke-width="1.4" fill="none"/>
    <path d="M36 30l-2-15 9 7 7-10 7 10 9-7-2 15z" fill="#e9b63c" stroke="#9a6a12" stroke-width=".9"/><path d="M36 27h28v4H36z" fill="${k}"/>
    <circle cx="50" cy="12.5" r="2.2" fill="${k}"/><path d="M27 75V46" stroke="#9a6a12" stroke-width="2.4"/><circle cx="27" cy="44" r="4" fill="#e9b63c" stroke="#9a6a12"/>`;
  if (w === 'D') return `<path d="M38 30q-8 16-4 31 8 5 16 1 8 4 16-1 4-15-4-31z" fill="${h}"/>${rumpf}${kopf}
    <path d="M38.5 38q0-13 11.5-14 11.5 1 11.5 14-5-9-11.5-10-6.5 1-11.5 10z" fill="${h}"/>
    <path d="M39 25q11-8 22 0l-2-8-4.5 4L50 14l-4.5 7-4.5-4z" fill="#e9b63c" stroke="#9a6a12" stroke-width=".8"/>
    <path d="M43 56q7 7 14 0" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray=".1 2.6" stroke-linecap="round"/>
    <path d="M71 75q3-10 0-17" stroke="#1d6b4f" stroke-width="1.6" fill="none"/><circle cx="71" cy="55" r="4.6" fill="#c8202f"/><path d="M69 55q2-3 4 0-2 3-4 0" fill="#f08a90"/>`;
  return `${rumpf}<path d="M38.5 33q-3 13 1 17h21q4-4 1-17z" fill="${h}"/>${kopf}
    <path d="M34 30q0-13 17-14 15 1 15 10 0 3-3 4-13-4-29 0z" fill="${k}"/><path d="M35.5 27.500q14-4 29 0v4q-15-4-29 0z" fill="${z}"/>
    <path d="M60 20q9-10 16-5-3 9-14 9z" fill="#fff" stroke="#999" stroke-width=".7"/><path d="M60 22q8-3 14-6" stroke="#999" stroke-width=".7" fill="none"/>
    <path d="M73 75V32" stroke="#7a4a20" stroke-width="2.2"/><path d="M73 22l3.5 10h-7z" fill="#b9bec4" stroke="#6b7076" stroke-width=".7"/>`;
}

let nr = 0;
export function karteSvg(k) {
  const t = TINTE[k.f];
  const ecke = `<text x="${k.w === '10' ? 14 : 13}" y="25" text-anchor="middle" font-family="'Alegreya Sans',Arial,sans-serif" font-weight="800" font-size="27" letter-spacing="${k.w === '10' ? -2 : 0}" fill="${t}">${k.w}</text>${zeichen(k.f, 4.5, 29, 17)}`;
  let mitte;
  if (k.w === 'A') mitte = zeichen(k.f, 27, 52, 46);
  else if (k.w === '10') {
    const halb = [[28, 17], [57, 17], [42.5, 33], [28, 50], [57, 50]].map(([x, y]) => zeichen(k.f, x, y, 15)).join('');
    mitte = `${halb}<g transform="rotate(180 50 75)">${halb}</g>`;
  } else {
    const c = `c${nr++}`;
    const halb = `<g clip-path="url(#${c})">${figur(k.f, k.w)}</g>`;
    mitte = `<clipPath id="${c}"><path d="M23 9h54v66H23z"/></clipPath><path d="M23 9h54v132H23z" fill="#fbf3dc"/>${halb}<g transform="rotate(180 50 75)">${halb}</g>
      <path d="M23 9h54v132H23zM23 75h54" fill="none" stroke="#27508a" stroke-width="1"/>`;
  }
  return `<svg viewBox="0 0 100 150" aria-hidden="true"><rect x=".7" y=".7" width="98.6" height="148.6" rx="7" fill="#fff" stroke="#b9ada3" stroke-width="1.4"/>${mitte}${ecke}<g transform="rotate(180 50 75)">${ecke}</g></svg>`;
}

// Figuren ohne Hintergrund, für den Startbildschirm
const figuren = [''];
const rund = (grund, innen) => (figuren.push(innen.replace(/^<path[^>]*\/>/, '')), `<svg viewBox="0 0 100 100" aria-hidden="true"><clipPath id="r${++nr}"><circle cx="50" cy="50" r="48"/></clipPath><g clip-path="url(#r${nr})"><path d="M0 0h100v100H0z" fill="${grund}"/>${innen}</g></svg>`);
export const TIER = [
  '',
  rund('#8cc4d6', `<path d="M0 78q25-8 50 0t50 0v22H0z" fill="#2c7a93"/><path d="M18 104q-2-34 24-40h14q28 8 27 40z" fill="#8d979f"/><path d="M36 104q-2-26 6-42h16q9 16 7 42z" fill="#fff"/>
    <ellipse cx="50" cy="45" rx="20" ry="22" fill="#fff"/><path d="M50 23a20 22 0 0 1 8 42q9-20-8-42z" fill="#d8e2e6"/>
    <path d="M45 48q-18-2-29 6-2 5 3 6 14 0 26-3z" fill="#f2b632"/><path d="M17 57q14-1 28-3" stroke="#a87410" stroke-width="1.3" fill="none"/><circle cx="25" cy="57" r="2.6" fill="#c8202f"/>
    <circle cx="44" cy="41" r="4.2" fill="#f2d774"/><circle cx="43.5" cy="41" r="2.3" fill="#1b1a1d"/>
    <path d="M27 31q22-9 46 0l3-9q-26-14-52 0z" fill="#1c2a44"/><path d="M24 34q14-9 34-4l-2 5q-16-3-30 3z" fill="#0f182b"/><path d="M27 31q22-9 46 0" stroke="#e9b63c" stroke-width="2" fill="none"/>`),
  rund('#f0c987', `<path d="M0 74h100v26H0z" fill="#d9a55c"/><path d="M12 104q0-44 38-46 38 2 38 46z" fill="#68747c"/><ellipse cx="50" cy="47" rx="29" ry="27" fill="#7d8a93"/><path d="M50 20a29 27 0 0 1 8 53q14-28-8-53z" fill="#5f6b73" opacity=".6"/>
    <circle cx="38" cy="41" r="5.5" fill="#1b1a1d"/><circle cx="62" cy="41" r="5.5" fill="#1b1a1d"/><circle cx="36.3" cy="39" r="1.8" fill="#fff"/><circle cx="60.3" cy="39" r="1.8" fill="#fff"/>
    <ellipse cx="43" cy="57" rx="9" ry="7.5" fill="#c3ccd1"/><ellipse cx="57" cy="57" rx="9" ry="7.5" fill="#c3ccd1"/><path d="M44 49h12l-6 7z" fill="#1b1a1d"/>
    <path d="M37 57l-18-3M37 60l-17 4M63 57l18-3M63 60l17 4" stroke="#f5f5f5" stroke-width="1.3"/><path d="M26 82q24 12 48 0l3 10q-27 12-54 0z" fill="#c8202f"/><path d="M62 87l8 17 8-4-7-15z" fill="#a01824"/>`),
  rund('#a9c98a', `<path d="M0 72q50-16 100 0v28H0z" fill="#5f9150"/><g fill="#fbf7ec"><circle cx="50" cy="92" r="30"/><circle cx="24" cy="94" r="16"/><circle cx="76" cy="94" r="16"/></g>
    <path d="M24 44q-16-1-17 9 10 6 20-1zM76 44q16-1 17 9-10 6-20-1z" fill="#2c2628"/><path d="M31 38q0-10 19-10t19 10q0 38-19 40-19-2-19-40z" fill="#3a3235"/><path d="M50 28q19 0 19 10 0 38-19 40 14-20 0-50z" fill="#2c2628"/>
    <g fill="#fbf7ec"><circle cx="50" cy="24" r="12"/><circle cx="37" cy="28" r="9"/><circle cx="63" cy="28" r="9"/><circle cx="43" cy="18" r="9"/><circle cx="58" cy="18" r="9"/></g>
    <circle cx="41" cy="46" r="4.6" fill="#fff"/><circle cx="59" cy="46" r="4.6" fill="#fff"/><circle cx="42" cy="46.5" r="2.3" fill="#1b1a1d"/><circle cx="58" cy="46.5" r="2.3" fill="#1b1a1d"/>
    <path d="M46 65l4 3 4-3M50 68v4M44 73q6 3 12 0" stroke="#d9a7a0" stroke-width="1.8" fill="none" stroke-linecap="round"/>`),
];

const ruecken = (x, y, d) => `<g transform="translate(${x} ${y}) rotate(${d} 8 24)"><rect width="16" height="24" rx="2" fill="#fff" stroke="#b9ada3" stroke-width=".5"/><rect x="1.500" y="1.500" width="13" height="21" rx="1" fill="#27508a"/><path d="M8 4l4 8-4 8-4-8z" fill="none" stroke="#fff" stroke-width=".9"/><circle cx="8" cy="12" r="1.500" fill="#fff"/></g>`.replace(/(\.\d)00/g, '$1');
/** Die drei Mitspieler nebeneinander, jeder mit verdeckten Karten; unten von der Tischkante abgeschnitten */
export const runde = () => `<svg viewBox="0 0 330 112" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${[1, 2, 3].map(p =>
  `<g transform="translate(${(p - 1) * 112 + 3} ${p === 2 ? 2 : 10})">${figuren[p]}${[-24, -8, 8, 24].map((d, n) => ruecken(34 + n * 5, 80, d)).join('')}</g>`).join('')}</svg>`;
/** Küste mit rotem Felsen, breiter als jeder Bildschirm und mittig beschnitten */
export const kueste = () => `<svg viewBox="0 0 1600 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <path d="M0 0h1600v300H0z" fill="var(--himmel)"/><circle cx="712" cy="142" r="22" fill="var(--sonne)"/>
  <g fill="var(--wolke)"><path d="M250 120q8-24 34-18 14-22 40-8 28-6 30 26zM1180 92q8-24 34-18 14-22 40-8 28-6 30 26zM790 100q5-14 20-11 9-12 24-4 17-3 18 15z"/></g>
  <path d="M0 196h1600v104H0z" fill="var(--meer)"/><path d="M0 226q40-8 80 0t80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0v74H0z" fill="var(--welle)"/>
  <path d="M918 206l10-62q2-10 14-10h260q90 4 240 30l158 6v36z" fill="var(--fels)"/><path d="M928 146l6-10q4-6 12-6h256q92 4 242 30l156 6v10l-158-6q-150-26-240-30H942q-8 0-14 6z" fill="var(--gras)"/>
  <path d="M922 180l130 4 160-3 388 9M925 163l150 3 130-2 240 12 155 2" stroke="var(--felsdunkel)" stroke-width="4" fill="none"/><path d="M1000 137l-8 69h22l4-69zM1120 137l6 69h26l-10-69z" fill="var(--felsdunkel)" opacity=".5"/>
  <path d="M874 207l6-66q8-9 17 0l7 66z" fill="var(--fels)"/><path d="M880 141q8-9 17 0l1 6h-19z" fill="var(--gras)"/><path d="M890 140q8-2 7 1l7 66h-10z" fill="var(--felsdunkel)" opacity=".6"/><path d="M864 208q22-7 48 0z" fill="#fff" opacity=".8"/>
  <g fill="none" stroke="var(--vogel)" stroke-width="2.500" stroke-linecap="round"><path d="M770 128q6-7 11 0 6-7 11 0M812 146q4-5 8 0 4-5 8 0M560 118q6-7 11 0 6-7 11 0"/></g>
  <path d="M430 196l8 12h52l10-12zM464 190v-50l26 46zM460 190v-40l-18 36z" fill="#fff"/></svg>`;
export const faecher = () => [{ f: 'karo', w: '10' }, { f: 'kreuz', w: 'D' }, { f: 'karo', w: 'A' }, { f: 'kreuz', w: 'B' }].map(k => `<div>${karteSvg(k)}</div>`).join('');
