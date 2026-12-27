// Die sechs Probespiele des Lehrgangs, bei denen jede Karte feststeht. Du sitzt auf Platz 0.
// Die Erklärungen stehen im Skript (skript/teil1.md und teil2.md) und kommen über lehrtexte.js hierher.
import { SOLI, STANDARDREGELN, istTrumpf, neuesSpiel, zug } from './engine.js';
import { TEXTE } from './lehrtexte.js';
import { kuerzel } from './regelkunde.js';

// Je Stich: wer beginnt, dann die vier Karten in Spielreihenfolge
const STICHE_P = [
  [0, 'kreuz-A', 'kreuz-K', 'kreuz-K', 'kreuz-10'],
  [0, 'herz-A', 'herz-K', 'herz-10', 'karo-A'],
  [3, 'pik-A', 'pik-10', 'pik-K', 'pik-K'],
  [3, 'karo-B', 'karo-K', 'pik-B', 'herz-D'],
  [2, 'kreuz-A', 'karo-K', 'herz-B', 'kreuz-10'],
  [0, 'kreuz-B', 'karo-D', 'herz-B', 'pik-B'],
  [1, 'pik-A', 'pik-10', 'karo-10', 'herz-K'],
  [3, 'karo-B', 'herz-D', 'karo-D', 'kreuz-D'],
  [2, 'herz-A', 'kreuz-B', 'pik-D', 'herz-10'],
  [0, 'karo-10', 'karo-A', 'pik-D', 'kreuz-D'],
];
const STICHE_Z = [
  [1, 'herz-A', 'herz-K', 'herz-10', 'herz-K'],
  [1, 'kreuz-A', 'kreuz-10', 'kreuz-K', 'karo-A'],
  [0, 'karo-B', 'pik-B', 'herz-D', 'kreuz-D'],
  [3, 'pik-A', 'pik-10', 'pik-K', 'pik-10'],
  [3, 'kreuz-A', 'pik-K', 'kreuz-K', 'kreuz-10'],
  [3, 'herz-B', 'karo-10', 'herz-B', 'karo-D'],
  [0, 'karo-K', 'karo-10', 'karo-K', 'pik-B'],
  [1, 'pik-A', 'herz-10', 'karo-D', 'kreuz-B'],
  [3, 'karo-B', 'pik-D', 'kreuz-B', 'herz-D'],
  [0, 'kreuz-D', 'pik-D', 'herz-A', 'karo-A'],
];
const STICHE_D = [
  [2, 'pik-A', 'karo-B', 'pik-K', 'pik-K'],
  [3, 'herz-B', 'pik-B', 'kreuz-D', 'karo-K'],
  [1, 'herz-A', 'herz-10', 'herz-10', 'karo-A'],
  [0, 'kreuz-A', 'kreuz-K', 'kreuz-10', 'kreuz-K'],
  [0, 'karo-10', 'karo-A', 'karo-B', 'herz-B'],
  [0, 'pik-D', 'herz-K', 'karo-D', 'kreuz-D'],
  [3, 'pik-B', 'pik-D', 'pik-10', 'karo-D'],
  [0, 'karo-K', 'pik-10', 'herz-D', 'kreuz-B'],
  [2, 'herz-D', 'herz-K', 'karo-10', 'kreuz-A'],
  [0, 'kreuz-B', 'pik-A', 'herz-A', 'kreuz-10'],
];
const STICHE_H = [
  [0, 'kreuz-A', 'kreuz-K', 'kreuz-10', 'kreuz-K'],
  [0, 'pik-K', 'pik-A', 'pik-K', 'pik-10'],
  [1, 'karo-B', 'karo-D', 'karo-A', 'pik-D'],
  [3, 'karo-A', 'herz-B', 'pik-B', 'karo-B'],
  [3, 'kreuz-A', 'karo-10', 'kreuz-10', 'herz-K'],
  [0, 'kreuz-D', 'herz-B', 'karo-10', 'karo-D'],
  [2, 'herz-A', 'herz-K', 'herz-10', 'karo-K'],
  [1, 'pik-A', 'pik-10', 'herz-D', 'kreuz-D'],
  [0, 'karo-K', 'pik-D', 'kreuz-B', 'herz-D'],
  [1, 'pik-B', 'herz-10', 'herz-A', 'kreuz-B'],
];
const STICHE_S = [
  [0, 'kreuz-D', 'karo-D', 'herz-D', 'karo-D'],
  [0, 'kreuz-D', 'pik-D', 'karo-B', 'kreuz-B'],
  [0, 'herz-A', 'herz-K', 'herz-B', 'herz-B'],
  [0, 'herz-A', 'herz-K', 'herz-10', 'pik-K'],
  [0, 'herz-10', 'karo-B', 'karo-K', 'pik-K'],
  [0, 'kreuz-A', 'kreuz-K', 'kreuz-B', 'kreuz-10'],
  [0, 'pik-A', 'pik-B', 'pik-B', 'pik-10'],
  [0, 'karo-K', 'karo-A', 'karo-10', 'karo-10'],
  [1, 'kreuz-A', 'kreuz-K', 'pik-10', 'herz-D'],
  [0, 'pik-D', 'karo-A', 'kreuz-10', 'pik-A'],
];
const STICHE_K = [
  [0, 'kreuz-10', 'pik-B', 'karo-B', 'karo-B'],
  [0, 'kreuz-10', 'pik-B', 'karo-D', 'herz-B'],
  [0, 'kreuz-D', 'karo-D', 'herz-D', 'kreuz-B'],
  [0, 'herz-B', 'kreuz-D', 'kreuz-A', 'pik-D'],
  [1, 'pik-A', 'pik-K', 'pik-10', 'kreuz-A'],
  [0, 'pik-D', 'kreuz-K', 'karo-K', 'karo-K'],
  [0, 'herz-A', 'herz-K', 'herz-10', 'herz-K'],
  [0, 'herz-D', 'pik-K', 'karo-10', 'herz-10'],
  [0, 'kreuz-B', 'pik-10', 'karo-A', 'karo-10'],
  [0, 'kreuz-K', 'pik-A', 'herz-A', 'karo-A'],
];
const REGELN = { ...STANDARDREGELN, ...Object.fromEntries(SOLI.map(a => [`solo-${a}`, false])), fuchs: true, karlchen: true, doppelkopf: true, klopfen: 'karte5', schweinchen: 'aus', koenige: false, bock: false };

function verteile(stiche) {
  const haende = [[], [], [], []], zahl = {};
  for (const [erster, ...karten] of stiche)
    karten.forEach((t, i) => { const [f, w] = t.split('-'), n = zahl[t] = (zahl[t] ?? -1) + 1; haende[(erster + i) % 4].push({ id: `${t}-${n}`, f, w }); });
  return haende;
}
export function uebungsspiel(nr) {
  const { stiche, solo, regeln } = SPIELE[nr];
  return neuesSpiel({ geber: (stiche[0][0] + 3) % 4, regeln: { ...REGELN, ...regeln, ...(solo && { [`solo-${solo}`]: true }) }, haende: verteile(stiche) });
}
/** Die Karte, die im Probespiel als Nächstes fällt */
export function naechste(s, nr) {
  const t = SPIELE[nr].stiche[s.stiche.length][1 + s.stich.length];
  return s.haende[s.dran].find(k => `${k.f}-${k.w}` === t);
}
export const spieleNaechste = (s, nr) => zug(s, { typ: 'karte', id: naechste(s, nr).id });

// Macht aus den Tabellenzeilen des Skripts die Schritte eines Spiels:
// 'sag' wartet auf Weiter, 'klopfen', 'hochzeit' und 'solo' auf ihren Knopf, 'karte' auf die nächste Karte des Spiels.
// 'frage' wartet auch auf die Karte, zeigt sie aber nicht. hilfe ist der Tipp, falsch sagt, was bei einer anderen Karte erscheint.
// 'auto' spielt deine Karte von selbst. nach: erscheint, solange dieser Stich noch liegt. karten/zeig: was hervorgehoben wird.
const EINWAND = { 'andere Karte': '', Trumpf: 'trumpf', 'anderer Trumpf': 'trumpf', Fehlfarbe: 'fehl', 'andere Dame': 'D' };
function schritte(zeilen, hand, art) {
  const liste = [], ende = [], trumpf = k => istTrumpf(k, { art });
  const namen = wahl => [...new Set(hand.filter(wahl).map(k => `${k.f}-${k.w}`))];
  const MARKE = { Trümpfe: trumpf, Fehlfarben: k => !trumpf(k), Damen: k => k.w === 'D', 'Kreuz-Dame': k => k.f === 'kreuz' && k.w === 'D' };
  zeilen.forEach(([nr, wann, text], i) => {
    const marke = wann.match(/^(.+) markiert$/)?.[1], stich = wann.match(/^Stich (\d+)(?: bis (\d+))?$/), nach = wann.match(/^nach Stich (\d+)$/);
    if (/^Abrechnung|^Ende/.test(wann)) return ende.push([wann, text]);
    if (marke) return liste.push({ art: 'sag', text, ...(marke === 'Spickzettel' ? { zeig: 'b-spick' } : { karten: namen(MARKE[marke]) }) });
    if (nach) return liste.push({ art: 'sag', nach: +nach[1], text });
    if (stich?.[2]) { for (let n = +stich[1]; n <= +stich[2]; n++) liste.push({ art: 'auto', text }); return; }
    if (stich) return liste.push(zeilen[i + 1]?.[0] === nr ? { art: 'frage', text, falsch: {} } : { art: 'karte', text });
    if (wann === 'Tipp') return liste.at(-1).hilfe = text;
    const knopf = { Klopfen: 'klopfen', 'Hochzeit ansagen': 'hochzeit', 'Solo ansagen': 'solo' }[wann];
    if (knopf) return liste.push({ art: knopf, text });
    if (/^Anfang|^nach de/.test(wann)) return liste.push({ art: 'sag', text });
    liste.at(-1).falsch[EINWAND[wann] ?? kuerzel(wann)] = text;
  });
  return { lektion: liste, ende };
}
const spiel = (teil, kurz, x) => ({ ...x, ...schritte(TEXTE[teil].spiele[kurz].schritte, verteile(x.stiche)[0], x.solo ?? 'normal') });
export const SPIELE = {
  1: spiel(1, 'P', { name: 'Erstes Probespiel', partner: 'Hinnerk', schlicht: true, stiche: STICHE_P }),   // schlicht: ohne Punkte und Parteien
  2: spiel(1, 'Z', { name: 'Zweites Probespiel', partner: 'Frauke', stiche: STICHE_Z }),
  3: spiel(1, 'D', { name: 'Drittes Probespiel', partner: 'Wiebke', stiche: STICHE_D }),
  4: spiel(2, 'H', { name: 'Erstes Probespiel', partner: 'Hinnerk', hochzeit: true, regeln: { schweinchen: 'stich' }, stiche: STICHE_H }),
  5: spiel(2, 'S', { name: 'Zweites Probespiel', solo: 'damen', stiche: STICHE_S }),
  6: spiel(2, 'K', { name: 'Drittes Probespiel', solo: 'kreuz', stiche: STICHE_K }),
};
/** Was gegen eine andere Karte spricht: genau diese Karte, sonst ihr Wert, sonst Trumpf oder Fehlfarbe, sonst allgemein */
export const einwand = (x, k, o) => { const f = x.falsch ?? {}; return f[`${k.f}-${k.w}`] ?? f[k.w] ?? f[istTrumpf(k, o) ? 'trumpf' : 'fehl'] ?? f['']; };
