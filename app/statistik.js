// Statistik des Menschen am Tisch. Bleibt über alle Runden bestehen.
import { SOLONAME } from './engine.js';

export const leer = () => ({
  spiele: 0, siege: 0, punkte: 0,
  re: [0, 0], kontra: [0, 0],         // [gespielt, gewonnen]
  soli: {},                           // Name -> [gespielt, gewonnen]
  bestes: null,                       // { punkte, was, datum }
  serie: 0, serieBest: 0, fuechse: 0, karlchen: 0, doppelkoepfe: 0,
});

/** Für Spielstände von früher: aus dem Punktezettel übernehmen, was dort steht */
export function ausZettel(zettel) {
  const t = leer();
  for (const { spieler: [p] } of zettel) {
    t.spiele++; t.punkte += p;
    if (p > 0) { t.siege++; t.serieBest = Math.max(t.serieBest, ++t.serie); } else t.serie = 0;
    if (p > (t.bestes?.punkte ?? 0)) t.bestes = { punkte: p, was: '', datum: '' };
  }
  return t;
}

export function eintragen(alt, s, datum) {
  const t = structuredClone(alt), e = s.ergebnis, re = s.re[0], sieg = re === e.reSiegt, p = e.spieler[0];
  const zaehle = z => { z[0]++; if (sieg) z[1]++; };
  t.spiele++; t.punkte += p;
  if (sieg) { t.siege++; t.serieBest = Math.max(t.serieBest, ++t.serie); } else t.serie = 0;
  const solo = e.solo && re ? (s.solo ? SOLONAME[s.solo.art] : s.hochzeit?.status === 'still' ? 'Stille Hochzeit' : 'Hochzeit ohne Partner') : null;
  if (solo) zaehle(t.soli[solo] ??= [0, 0]);
  else zaehle(re ? t.re : t.kontra);
  if (sieg && p > (t.bestes?.punkte ?? 0)) t.bestes = { punkte: p, was: `${solo ?? (re ? 'als Re' : 'als Kontra')}${e.bock ? ' in der Bockrunde' : ''}`, datum };
  for (const x of e.posten) if (x.von === 0) {
    if (x.text.startsWith('Fuchs')) t.fuechse++;
    if (x.text.startsWith('Karlchen (')) t.karlchen++;
    if (x.text.startsWith('Doppelkopf')) t.doppelkoepfe++;
  }
  return t;
}
