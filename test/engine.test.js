import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../app/engine.js';
import { ereignisse } from '../app/ereignisse.js';
import { ausZettel, eintragen, leer } from '../app/statistik.js';
import { hochzeitTipp, koenigeTipp, soloTipp, soloUrteil, tippMitGrund } from '../app/tipp.js';
import { SPIELE, einwand, naechste, spieleNaechste, uebungsspiel } from '../app/uebung.js';
import { bildschirme } from '../app/regelkunde.js';
import { verteile, zustand } from '../app/berater.js';
import { lage as lageVon } from '../app/bots.js';
import { STUFEN, gegnerAnsage, gegnerKarte, gegnerKlopft, gegnerSolo } from '../app/gegner.js';
import { berate, buchkarte, mitVerdacht, schweinVerdacht } from '../app/berater.js';
import { siegchance, soloWahl, waehle, willKlopfen, willWerfen } from '../app/bots.js';

const K = (t, n = 0) => { const [f, w] = t.split('-'); return { id: `${t}-${n}`, f, w }; };
const rng = a => () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const OHNE = Object.fromEntries(E.SOLI.map(a => [`solo-${a}`, false]));
const neuSpiel = (x = {}) => E.neuesSpiel({ ...x, regeln: { ...OHNE, ...x.regeln } });
const st = (sieger, ...ks) => ({ sieger, karten: ks.map((k, p) => ({ p, k: K(k) })) });

test('Blatt: 40 Karten, 240 Augen, 22 Trümpfe', () => {
  const d = E.deck();
  assert.equal(new Set(d.map(k => k.id)).size, 40);
  assert.equal(E.augen(d), 240);
  assert.equal(d.filter(k => E.istTrumpf(k)).length, 22);
});

test('Punktetabelle Seite 35', () => {
  for (const [re, ko, p, sieg] of [[150, 90, 1, 1], [210, 30, 3, 1], [90, 150, 2, 0], [161, 79, 2, 1], [240, 0, 5, 1], [0, 240, 6, 0], [35, 205, 4, 0], [120, 120, 1, 0]]) {
    const g = E.grundpunkte(re, ko);
    assert.equal(g.summe, p, `${re}:${ko}`);
    assert.equal(g.reSiegt, !!sieg);
  }
  assert.equal(E.grundpunkte(183, 57).summe, 3); // Beispiel Seite 34
});

test('Stichregeln', () => {
  const s = (...k) => E.stichsieger(k.map((x, p) => ({ p, k: K(x) })));
  assert.equal(s('pik-K', 'pik-A', 'herz-A', 'pik-A'), 1);
  assert.equal(s('pik-A', 'karo-K', 'karo-A', 'pik-10'), 2);
  assert.equal(s('karo-10', 'kreuz-D', 'karo-10', 'pik-D'), 0);
  assert.equal(s('karo-B', 'kreuz-A', 'herz-B', 'karo-A'), 2);
});

test('Bedienpflicht', () => {
  const h = [K('pik-A'), K('herz-D'), K('kreuz-K')];
  assert.deepEqual(E.erlaubt(h, [{ p: 0, k: K('pik-10') }]).map(k => k.id), ['pik-A-0']);
  assert.deepEqual(E.erlaubt(h, [{ p: 0, k: K('karo-10') }]).map(k => k.id), ['herz-D-0']);
  assert.equal(E.erlaubt(h, [{ p: 0, k: K('herz-K') }]).length, 3);
});

// Hochzeit gezielt durchspielen: Zustand direkt vor den Stichen setzen
function hochzeit(haende, regeln = {}) {
  let s = neuSpiel({ geber: 3, haende, regeln: { koenige: false, schweinchen: 'aus', ...regeln } });
  assert.equal(s.phase, 'ansage');
  return E.zug(s, { typ: 'ansage', hochzeit: true });
}
const spiele = (s, ...ids) => ids.reduce((x, id) => E.zug(x, { typ: 'karte', id }), s);

test('Hochzeit: erster Fehlstich in fremder Hand', () => {
  const s0 = hochzeit([
    [K('kreuz-D'), K('kreuz-D', 1), K('pik-A'), K('pik-K')], [K('pik-K', 1), K('pik-10')], [K('pik-A', 1), K('herz-K')], [K('pik-10', 1), K('herz-A')],
  ]);
  const s1 = spiele(s0, 'pik-A-0', 'pik-K-1', 'pik-A-1', 'pik-10-1');
  assert.equal(s1.hochzeit.status, 'offen');                 // Hochzeiter hat selbst gestochen
  const s2 = spiele(s1, 'pik-K-0', 'pik-10-0', 'herz-K-0', 'herz-A-0');
  assert.deepEqual([s2.hochzeit.status, s2.hochzeit.partner], ['geklaert', 1]);
  assert.deepEqual(s2.re, [true, true, false, false]);
});

test('Hochzeit: Trumpfvariante, und allein nach drei Stichen', () => {
  const h = () => [
    [K('kreuz-D'), K('kreuz-D', 1), K('karo-K')], [K('herz-B'), K('herz-B', 1), K('karo-10')],
    [K('pik-B'), K('pik-B', 1), K('karo-B')], [K('karo-A'), K('karo-A', 1), K('karo-K', 1)]];
  const t = spiele(hochzeit(h(), { hochzeit: 'trumpf' }), 'karo-K-0', 'karo-10-0', 'karo-B-0', 'karo-K-1');
  assert.equal(t.hochzeit.partner, 1);
  const a = spiele(hochzeit(h()), 'kreuz-D-0', 'herz-B-0', 'pik-B-0', 'karo-A-0', 'kreuz-D-1', 'herz-B-1', 'pik-B-1', 'karo-A-1',
    'karo-K-0', 'karo-10-0', 'karo-B-0', 'karo-K-1');
  assert.equal(a.hochzeit.status, 'allein');
  assert.deepEqual(a.re, [true, false, false, false]);
});

test('Sonderpunkte und Regelschalter', () => {
  const leer = Array.from({ length: 8 }, () => st(0, 'pik-K', 'pik-K', 'pik-K', 'pik-K'));
  const mk = (regeln, letzte) => E.abrechnung({
    re: [true, false, true, false], regeln: { ...E.STANDARDREGELN, ...regeln },
    stiche: [st(0, 'karo-10', 'karo-A', 'pik-A', 'pik-10'), ...leer, letzte],
  });
  const text = r => r.posten.map(p => p.text);
  const kg = st(1, 'kreuz-B', 'kreuz-D', 'karo-K', 'karo-K');
  let r = mk({}, kg);
  assert.ok(text(r).includes('Doppelkopf (Re)') && text(r).includes('Fuchs gefangen (Re)') && text(r).includes('Karlchen gefangen (Kontra)'));
  assert.equal(r.posten.at(-1).punkte, -1);
  r = mk({ fuchs: false, karlchen: false, doppelkopf: false }, kg);
  assert.ok(!text(r).some(t => /Fuchs|Karlchen|Doppelkopf/.test(t)));
  assert.ok(text(mk({}, st(0, 'kreuz-B', 'karo-K', 'karo-K', 'herz-B'))).includes('Karlchen (Re)'));
  // Partner übersticht Karlchen: kein Punkt
  assert.ok(!text(mk({}, st(2, 'kreuz-B', 'karo-K', 'kreuz-D', 'herz-B'))).some(t => t.includes('Karlchen')));
});

test('Computergegner nutzen kein verborgenes Wissen', () => {
  const z = rng(5);
  let s = neuSpiel({ haende: E.mische(z), regeln: { koenige: false } }); if (s.phase === 'ansage') s = E.zug(s, { typ: 'ansage', hochzeit: false });
  for (let i = 0; i < 20; i++) {
    const andere = structuredClone(s), p = s.dran;
    const [a, b] = [0, 1, 2, 3].filter(x => x !== p && s.haende[x].length === s.haende[(p + 1) % 4].length);
    if (b !== undefined) [andere.haende[a], andere.haende[b]] = [andere.haende[b], andere.haende[a]];
    assert.equal(waehle(E.sicht(s, p)).id, waehle(E.sicht(andere, p)).id);
    s = E.zug(s, { typ: 'karte', id: waehle(E.sicht(s, p)).id });
  }
});


const H = t => t.split(' ').map(x => { const [k, n] = x.split('/'); return K(k, +(n ?? 0)); });
// Spieler 0 hat beide Karo-Asse, Spieler 3 ist Geber
const sauHaende = () => [H('karo-A karo-A/1 pik-K'), H('karo-10 karo-B pik-A'), H('karo-10/1 kreuz-D pik-10'), H('kreuz-D/1 herz-B pik-10/1')];

test('Schweinchen: Rang, Zeitpunkt der Ansage, kein Fuchs', () => {
  for (const [wann, vorher, gelegt] of [['stich', false, false], ['gelegt', false, true], ['beginn', true, true]]) {
    let s = neuSpiel({ geber: 3, haende: sauHaende(), regeln: { schweinchen: wann } });
    assert.equal(!!E.sicht(s, 1).schwein, vorher);
    assert.ok(E.sicht(s, 0).schwein);
    s = spiele(s, 'karo-A-0');
    assert.equal(!!E.sicht(s, 1).schwein, gelegt);
    s = spiele(s, 'karo-10-0', 'karo-10-1', 'kreuz-D-1');
    assert.equal(s.stiche[0].sieger, 0);
    assert.ok(E.sicht(s, 1).schwein);
  }
  const aus = spiele(neuSpiel({ geber: 3, haende: sauHaende(), regeln: { schweinchen: 'aus' } }), 'karo-A-0', 'karo-10-0', 'karo-10-1', 'kreuz-D-1');
  assert.equal(aus.stiche[0].sieger, 1);
  assert.equal(aus.schwein, null);
});

test('Klopfen: Fristen', () => {
  const blatt = [...Array(50).keys()].map(i => E.mische(rng(i))).find(h => neuSpiel({ haende: h }).phase === 'spiel');
  const neu = klopfen => neuSpiel({ geber: 3, haende: blatt, regeln: { klopfen } });
  const lauf = s => E.zug(s, { typ: 'karte', id: waehle(E.sicht(s, s.dran)).id });
  for (const [art, bis] of [['aus', -1], ['start', 0], ['karte5', 4]]) {
    let s = neu(art);
    for (let n = 0; n < 7; n++) { assert.equal(E.darfKlopfen(s, 2), n <= bis, `${art} ${n}`); s = lauf(s); }
  }
  let s = neu('eigene');
 
  s = lauf(s);
  assert.deepEqual([E.darfKlopfen(s, 0), E.darfKlopfen(s, 1)], [false, true]);
  s = E.zug(s, { typ: 'klopfen', spieler: 1 });
  assert.throws(() => E.zug(s, { typ: 'klopfen', spieler: 1 }));
  assert.throws(() => E.zug(s, { typ: 'klopfen', spieler: 0 }));
});

test('Klopfen bei Hochzeit: bis zur ersten Karte nach dem Klärungsstich', () => {
  let s = hochzeit([H('kreuz-D kreuz-D/1 pik-A pik-K karo-K'), H('pik-K/1 pik-10 karo-B'), H('pik-A/1 herz-K karo-B/1'), H('pik-10/1 herz-A herz-B')]);
  s = spiele(s, 'pik-A-0', 'pik-K-1', 'pik-A-1', 'pik-10-1', 'pik-K-0', 'pik-10-0', 'herz-K-0', 'herz-A-0');
  assert.equal(s.hochzeit.status, 'geklaert');
  assert.ok(E.darfKlopfen(s, 3));
  assert.ok(!E.darfKlopfen(spiele(s, 'karo-B-0'), 3));
});

test('Klopfen zählt für den Sieger; Solo klopft automatisch genau einmal', () => {
  const st10 = Array.from({ length: 10 }, () => st(0, 'pik-K', 'pik-K', 'pik-K', 'pik-K'));
  const r = (re, klopfer) => E.abrechnung({ re, klopfer, regeln: E.STANDARDREGELN, stiche: st10, schwein: null });
  assert.equal(r([true, false, true, false], [1, 0]).wert - r([true, false, true, false], []).wert, 2);
  assert.equal(r([true, false, false, false], []).wert, 7);   // 5 Stufen + Solo + Klopfen
  assert.equal(r([true, false, false, false], [0]).wert, 7);
});

test('Fünf Könige: hinwerfen oder weiterspielen', () => {
  const h = [H('karo-A'), H('kreuz-K kreuz-K/1 pik-K pik-K/1 herz-K'), H('kreuz-D kreuz-D/1'), H('pik-A')];
  const s = neuSpiel({ geber: 3, haende: h });
  assert.deepEqual([s.phase, s.dran], ['koenige', 1]);
  assert.equal(E.zug(s, { typ: 'koenige', werfen: true }).phase, 'geworfen');
  const w = E.zug(s, { typ: 'koenige', werfen: false });
  assert.deepEqual([w.phase, w.dran], ['ansage', 2]);
  assert.equal(neuSpiel({ geber: 3, haende: h, regeln: { koenige: false } }).phase, 'ansage');
});

test('4000 komplette Spiele: gültig, 240 Augen, Nullsumme; Bots schlagen Zufall', () => {
  const z = rng(1); let team = 0, hz = 0, allein = 0, kl = 0, klSieg = 0, sau = 0, wurf = 0;
  for (let n = 0; n < 4000; n++) {
    let s = neuSpiel({ geber: n % 4, haende: E.mische(z), regeln: { hochzeit: n % 2 ? 'fehl' : 'trumpf', schweinchen: ['stich', 'gelegt', 'beginn', 'aus'][n % 4] } });
    if (s.phase === 'koenige') { const w = willWerfen(E.sicht(s, s.dran)); s = E.zug(s, { typ: 'koenige', werfen: w }); if (w) { wurf++; continue; } }
    if (s.schwein) sau++;
    const zustand = JSON.stringify(s);
    if (s.phase === 'ansage') { hz++; const t = E.zug(s, { typ: 'ansage', hochzeit: true }); assert.equal(JSON.stringify(s), zustand); s = t; }
    while (s.phase === 'spiel') {
      if (willKlopfen(E.sicht(s, s.dran))) s = E.zug(s, { typ: 'klopfen', spieler: s.dran });
      const v = E.sicht(s, s.dran), l = E.erlaubt(v.hand, v.stich);
      E.teams(v).forEach((t, p) => { if (t && s.hochzeit?.status !== 'offen') assert.equal(t === 're', s.re[p]); });
      const k = s.dran % 2 ? l[Math.floor(z() * l.length)] : waehle(v);
      s = E.zug(s, { typ: 'karte', id: k.id });
    }
    const r = s.ergebnis;
    if (s.hochzeit?.status === 'allein') allein++;
    for (const p of s.klopfer) if (p % 2 === 0) { kl++; if (r.spieler[p] > 0) klSieg++; }
    assert.equal(r.reAugen + r.kontraAugen, 240);
    assert.equal(r.spieler.reduce((a, b) => a + b), 0);
    team += r.spieler[0] + r.spieler[2];
  }
  console.log(`Bots zusammen +${team} Punkte in 4000 Spielen; ${hz} Hochzeiten, ${allein} allein; ${kl} geklopft, davon ${klSieg} gewonnen; ${sau} Schweinchen; ${wurf} hingeworfen`);
  assert.ok(team > 2000);
});

test('Soli: Trümpfe und Rangfolgen', () => {
  const n = { damen: 8, buben: 8, grand: 16, karo: 22, kreuz: 22, pik: 22, herz: 22, fleischlos: 0 };
  for (const art of E.SOLI) assert.equal(E.deck().filter(k => E.istTrumpf(k, { art })).length, n[art], art);
  const s = (art, ...k) => E.stichsieger(k.map((x, p) => ({ p, k: K(x) })), { art });
  assert.equal(s('damen', 'karo-A', 'karo-10', 'karo-D', 'kreuz-B'), 2);
  assert.equal(s('damen', 'karo-B', 'karo-K', 'karo-10', 'kreuz-A'), 2);
  assert.equal(s('buben', 'herz-D', 'herz-K', 'karo-B', 'pik-B'), 3);
  assert.equal(s('grand', 'kreuz-B', 'karo-D', 'karo-10', 'pik-A'), 1);
  assert.equal(s('kreuz', 'kreuz-A', 'karo-10', 'kreuz-10', 'kreuz-D'), 2);
  assert.equal(s('fleischlos', 'pik-K', 'kreuz-A', 'pik-10', 'kreuz-D'), 2);
  // Bedienpflicht folgt der Spielart: Karo-Bube ist im Damen-Solo Fehl Karo
  assert.deepEqual(E.erlaubt([K('karo-B'), K('pik-D')], [{ p: 0, k: K('karo-A') }], { art: 'damen' }).map(k => k.id), ['karo-B-0']);
});

test('Solo-Abfrage: reihum, Vorrang, Ausspiel, Abrechnung', () => {
  const haende = E.mische(rng(12));
  const regeln = { koenige: false };
  const s = E.neuesSpiel({ geber: 1, haende, regeln });
  assert.deepEqual([s.phase, s.dran], ['solo', 2]);
  let a = E.zug(E.zug(s, { typ: 'solo', art: null }), { typ: 'solo', art: 'damen' });
  assert.deepEqual([a.phase, a.dran, a.solo], ['spiel', 3, { spieler: 3, art: 'damen' }]);
  assert.deepEqual(a.re, [false, false, false, true]);
  assert.ok(!E.darfKlopfen(a, 3) && E.darfKlopfen(a, 0));
  const b = E.zug(E.neuesSpiel({ geber: 1, haende, regeln: { ...regeln, soloAusspiel: false } }), { typ: 'solo', art: null });
  assert.equal(E.zug(b, { typ: 'solo', art: 'buben' }).dran, 2);
  assert.throws(() => E.zug(E.neuesSpiel({ geber: 1, haende, regeln: { ...regeln, 'solo-herz': false } }), { typ: 'solo', art: 'herz' }));
  const st10 = Array.from({ length: 10 }, () => st(1, 'pik-K', 'pik-K', 'pik-K', 'pik-K'));
  const r = E.abrechnung({ re: [true, false, false, false], solo: { spieler: 0, art: 'damen' }, klopfer: [], regeln: E.STANDARDREGELN, stiche: st10 });
  assert.equal(r.wert, 7);                       // 5 Stufen + Solo + automatisches Klopfen, kein "gegen die Alten"
  assert.deepEqual(r.spieler, [-21, 7, 7, 7]);
});

test('Farb-Solo: Schweinchen in der Trumpffarbe', () => {
  const h = [H('kreuz-A kreuz-A/1 pik-K'), H('kreuz-10 karo-B pik-A'), H('kreuz-10/1 kreuz-D pik-10'), H('karo-A karo-A/1 pik-10/1')];
  let s = E.zug(E.neuesSpiel({ geber: 3, haende: h, regeln: { koenige: false } }), { typ: 'solo', art: 'kreuz' });
  assert.equal(s.schwein.spieler, 0);
  s = spiele(s, 'kreuz-A-0', 'kreuz-10-0', 'kreuz-10-1', 'karo-A-0');
  assert.equal(s.stiche[0].sieger, 0);
});

test('Beispielblätter aus dem Buch gewinnen meistens', () => {
  const B = {
    damen: 'kreuz-D kreuz-D/1 pik-D pik-D/1 herz-A herz-A/1 herz-10 pik-K pik-K/1 karo-K',
    buben: 'kreuz-B kreuz-B/1 herz-B herz-B/1 karo-B karo-A karo-A/1 karo-10 pik-K pik-K/1',
    grand: 'kreuz-D kreuz-D/1 pik-D karo-D karo-D/1 kreuz-B pik-B karo-B kreuz-A pik-K',
    karo: 'karo-10 karo-10/1 kreuz-D pik-D karo-D karo-D/1 kreuz-B pik-B karo-A pik-K',
    kreuz: 'kreuz-A kreuz-A/1 kreuz-10 kreuz-D pik-D karo-D karo-D/1 kreuz-B pik-B pik-K',
    pik: 'pik-A pik-A/1 kreuz-D pik-D karo-D karo-D/1 kreuz-B pik-B pik-K karo-A',
    herz: 'herz-10 herz-10/1 kreuz-D pik-D karo-D karo-D/1 kreuz-B pik-B karo-B karo-B/1',
    fleischlos: 'karo-A karo-A/1 karo-10 kreuz-A kreuz-A/1 pik-A pik-A/1 kreuz-B pik-B karo-B',
  };
  const c = Object.entries(B).map(([art, h]) => [art, siegchance(H(h), art, E.STANDARDREGELN, 0, 3, 200, rng(7))]);
  console.log('Buchblätter:', c.map(([a, x]) => `${a} ${Math.round(x * 100)}%`).join(', '));
  for (const [a, x] of c) assert.ok(x > 0.6, `${a} ${x}`);
});

test('600 Spiele mit Soli der Computergegner', () => {
  const z = rng(2); const zahl = {}; let g = 0, n = 0, ms = 0;
  for (let i = 0; i < 600; i++) {
    let s = E.neuesSpiel({ geber: i % 4, haende: E.mische(z), regeln: { koenige: false } });
    const t0 = performance.now();
    while (s.phase === 'solo') s = E.zug(s, { typ: 'solo', art: soloWahl(E.sicht(s, s.dran), z) });
    ms = Math.max(ms, performance.now() - t0);
    if (s.phase === 'ansage') s = E.zug(s, { typ: 'ansage', hochzeit: true });
    while (s.phase === 'spiel') s = E.zug(s, { typ: 'karte', id: waehle(E.sicht(s, s.dran)).id });
    assert.equal(s.ergebnis.reAugen + s.ergebnis.kontraAugen, 240);
    assert.equal(s.ergebnis.spieler.reduce((a, b) => a + b), 0);
    if (s.solo) { n++; zahl[s.solo.art] = (zahl[s.solo.art] ?? 0) + 1; if (s.ergebnis.reSiegt) g++; }
  }
  console.log(`Soli: ${n} von 600, ${g} gewonnen`, JSON.stringify(zahl), `längste Überlegung ${Math.round(ms)} ms`);
});

test('Im Solo kein Fuchs, kein Karlchen, kein "gegen die Alten"', () => {
  const mitte = Array.from({ length: 8 }, () => st(1, 'pik-K', 'pik-K', 'pik-K', 'pik-K'));
  const stiche = [st(1, 'karo-A', 'karo-10', 'pik-K', 'pik-K'), ...mitte, st(1, 'kreuz-B', 'kreuz-B', 'karo-K', 'karo-K')];
  stiche[9].karten[1].k = K('kreuz-D');
  const r = (re, solo) => E.abrechnung({ re, solo, klopfer: [], regeln: E.STANDARDREGELN, stiche }).posten.map(p => p.text).join();
  assert.match(r([true, false, true, false], null), /Alten.*Fuchs.*Karlchen/);
  for (const solo of [{ spieler: 0, art: 'karo' }, null])     // angesagt, und still allein
    assert.doesNotMatch(r([true, false, false, false], solo), /Alten|Fuchs|Karlchen/);
});

test('Beide Kreuz-Damen: Teams erst nach der Entscheidung bekannt', () => {
  const s = neuSpiel({ geber: 3, haende: [H('kreuz-D kreuz-D/1'), H('pik-K'), H('pik-A'), H('pik-10')], regeln: { koenige: false } });
  assert.deepEqual(E.teams(E.sicht(s, 0)), ['re', null, null, null]);
  const nach = hochzeit => E.teams(E.sicht(E.zug(s, { typ: 'ansage', hochzeit }), 0));
  assert.deepEqual(nach(false), ['re', 'kontra', 'kontra', 'kontra']);
  assert.deepEqual(nach(true), ['re', null, null, null]);
});

test('Tipps: jede sichere Aussage stimmt mit dem echten Spiel überein', () => {
  const z = rng(9), namen = ['Du', 'Hinnerk', 'Wiebke', 'Frauke'], zahl = {}; let sonst = 0, alle = 0;
  for (let i = 0; i < 260; i++) {
    let s = E.neuesSpiel({ geber: i % 4, haende: E.mische(z), regeln: { koenige: false, hochzeit: i % 5 ? 'fehl' : 'trumpf', schweinchen: ['stich', 'gelegt', 'beginn', 'aus'][i % 4] } });
    const art = i % 3 ? null : E.SOLI[(i / 3) % 8], wer = i % 2 ? 0 : 2;
    while (s.phase === 'solo') s = E.zug(s, { typ: 'solo', art: s.dran === wer ? art : null });
    if (s.phase === 'ansage') s = E.zug(s, { typ: 'ansage', hochzeit: i % 7 !== 0 || s.dran !== 0 });
    while (s.phase === 'spiel') {
      if (s.dran !== 0) { s = E.zug(s, { typ: 'karte', id: waehle(E.sicht(s, s.dran)).id }); continue; }
      const v = E.sicht(s, 0), t = tippMitGrund(v, namen, { runden: 16, zufall: z }), vor = s, team = E.teams(v);
      assert.ok(E.erlaubt(v.hand, v.stich, v.o).includes(t.k));
      assert.ok(!/undefined|NaN|null/.test(t.text) && t.text.length <= 190, t.text);
      zahl[t.art] = (zahl[t.art] ?? 0) + 1; alle++; if (t.art === 'sonst') sonst++;
      s = E.zug(s, { typ: 'karte', id: t.k.id });
      let e = s; while (e.stiche.length === vor.stiche.length) e = E.zug(e, { typ: 'karte', id: waehle(E.sicht(e, e.dran)).id });
      const st = e.stiche[vor.stiche.length], geheim = vor.schwein && !v.o.schwein, info = `${t.art}: ${t.text}`;
      if (['trumpfSicher', 'fehlSicher'].includes(t.art) || (['letzterHolt', 'fuchsHeim'].includes(t.art) && vor.stich.length === 3 && !/Eigentlich|es sei denn/.test(t.text))) assert.equal(st.sieger, 0, info);
      if (['spitze', 'spitzeAss', 'spitzeDrueber', 'ziehen'].includes(t.art) && !/Schweinchen/.test(t.text)) assert.equal(st.sieger, 0, info);
      if (/bekommst den Stich mit (\d+) Punkten/.test(t.text)) assert.equal(E.augen(st.karten), +t.text.match(/mit (\d+) Punkten/)[1], info);
      if (/Außer dir hat keiner mehr Trumpf|abstechen kann keiner/.test(t.text)) assert.ok(![1, 2, 3].some(p => vor.haende[p].some(k => E.istTrumpf(k, v.o))), info);
      if (/ihr spielt zusammen|mit dir zusammen|spielt zusammen/.test(t.text) && !/sucht noch einen|Wer (ihn|diesen)/.test(t.text) && team.includes(null) === false) {
        const n = namen.findIndex((x, p) => p && t.text.includes(x)); if (n > 0) assert.equal(vor.re[n], vor.re[0], info);
      }
      if (/Du hast kein (\S+) und kannst/.test(t.text)) assert.ok(!v.hand.some(k => E.klasse(k, v.o) === E.klasse(vor.stich[0].k, v.o)), info);
      if (/dein einziges|deinen Fuchs|dein Fuchs/.test(t.text) && /einziges/.test(t.text)) assert.equal(v.hand.filter(k => E.klasse(k, v.o) === E.klasse(t.k, v.o)).length, 1, info);
      if (t.art === 'staerke') assert.ok([1, 2, 3].every(p => vor.haende[p].every(k => !E.schlaegt(k, K('kreuz-D'), v.o))), info);
      if (geheim) assert.ok(!/angesagt|angemeldet/.test(t.text));
    }
  }
  if (process.env.ZEIG) console.log('~', JSON.stringify(zahl));
  assert.ok(sonst / alle < 0.06, `${sonst} von ${alle} ohne klare Begründung`);
});

test('Tipps kennen keine verdeckten Karten', () => {
  const z = rng(21), namen = ['Du', 'A', 'B', 'C'];
  for (let i = 0; i < 25; i++) {
    let s = neuSpiel({ geber: 3, haende: E.mische(z), regeln: { koenige: false, schweinchen: 'aus' } });
    if (s.phase === 'ansage') s = E.zug(s, { typ: 'ansage', hochzeit: true });
    if (s.hochzeit) continue;
    const t = structuredClone(s); [t.haende[1], t.haende[3]] = [t.haende[3], t.haende[1]];
    const a = tippMitGrund(E.sicht(s, 0), namen, { runden: 20, zufall: rng(i) }), b = tippMitGrund(E.sicht(t, 0), namen, { runden: 20, zufall: rng(i) });
    assert.deepEqual([a.k.id, a.text], [b.k.id, b.text]);
  }
});

test('Buchregeln: typische Lagen', () => {
  const spiel = (haende, x = {}) => { let s = neuSpiel({ geber: 3, haende, regeln: { koenige: false, schweinchen: 'aus' }, ...x }); if (s.phase === 'ansage') s = E.zug(s, { typ: 'ansage', hochzeit: false }); return s; };
  const rest = (h) => { const w = new Set(h.map(k => k.id)), r = E.deck().filter(k => !w.has(k.id)); return [h, r.slice(0, 10), r.slice(10, 20), r.slice(20)]; };
  // 8.2: einzelnes Ass vor dem Doppel-Ass
  let h = H('pik-A herz-A herz-A/1 kreuz-D pik-D karo-B karo-K herz-B pik-B karo-D');
  assert.equal(E.kartenname(buchkarte(E.sicht(spiel(rest(h)), 0)).k), 'Pik-Ass');
  // Phase 2: ohne Fehl-Ass einen kleinen Trumpf
  h = H('kreuz-D pik-D karo-B karo-K herz-B pik-B karo-D pik-K herz-K kreuz-K');
  assert.equal(buchkarte(E.sicht(spiel(rest(h)), 0)).regel, 'partnerZeigt');
  // 8.9: beide Karo-10, Kreuz-Dame und Fuchs
  h = H('karo-10 karo-10/1 kreuz-D karo-A karo-B herz-B pik-K herz-K kreuz-K pik-B');
  assert.equal(E.kartenname(buchkarte(E.sicht(spiel(rest(h)), 0)).k), 'Karo-Ass');
});

test('Die neuen Tipps spielen besser als ein Computergegner', () => {
  let neu = 0, alt = 0;
  for (let i = 0; i < 120; i++) for (const mit of [true, false]) {
    let s = neuSpiel({ geber: i % 4, haende: E.mische(rng(500 + i)), regeln: { koenige: false } }); const z = rng(i);
    if (s.phase === 'ansage') s = E.zug(s, { typ: 'ansage', hochzeit: true });
    while (s.phase === 'spiel') { const v = E.sicht(s, s.dran); s = E.zug(s, { typ: 'karte', id: (mit && s.dran === 0 ? berate(v, { runden: 24, zufall: z }).k : waehle(v)).id }); }
    if (mit) neu += s.ergebnis.spieler[0]; else alt += s.ergebnis.spieler[0];
  }
  console.log(`Mit Tipps ${neu}, ohne ${alt} Punkte in 120 Spielen`);
  assert.ok(neu > alt);
});

test('Statistik zählt Siege, Soli und das beste Spiel', () => {
  const z = rng(4); let t = leer(), n = 0, siege = 0, soli = 0, soloSiege = 0, best = 0, punkte = 0; const zettel = [];
  for (let i = 0; i < 300; i++) {
    let s = E.neuesSpiel({ geber: i % 4, haende: E.mische(z), regeln: { koenige: false } });
    while (s.phase === 'solo') s = E.zug(s, { typ: 'solo', art: s.dran === 0 && i % 6 === 0 ? 'grand' : null });
    if (s.phase === 'ansage') s = E.zug(s, { typ: 'ansage', hochzeit: i % 2 === 0 });
    while (s.phase === 'spiel') s = E.zug(s, { typ: 'karte', id: waehle(E.sicht(s, s.dran)).id });
    t = eintragen(t, s, '1.1.2027'); n++; const p = s.ergebnis.spieler[0], sieg = s.re[0] === s.ergebnis.reSiegt;
    zettel.push({ spieler: s.ergebnis.spieler }); punkte += p;
    if (sieg) { siege++; best = Math.max(best, p); }
    if (s.ergebnis.solo && s.re[0]) { soli++; if (sieg) soloSiege++; }
  }
  const su = Object.values(t.soli).reduce((a, b) => [a[0] + b[0], a[1] + b[1]], [0, 0]);
  assert.deepEqual([t.spiele, t.siege, t.punkte, t.bestes.punkte, ...su], [n, siege, punkte, best, soli, soloSiege]);
  assert.equal(t.re[0] + t.kontra[0] + soli, n);
  assert.ok(t.soli['Grand-Solo'][0] >= 40);
  const alt = ausZettel(zettel);
  assert.deepEqual([alt.spiele, alt.punkte, alt.bestes.punkte], [n, punkte, best]);
});

test('Tipps vor dem Spiel: Solo, Hochzeit, Fünf Könige', () => {
  const r = E.STANDARDREGELN, z = rng(6), v = (hand, geber = 3) => ({ hand: H(hand), platz: 0, geber, regeln: r });
  const damen = soloUrteil(v('kreuz-D kreuz-D/1 pik-D pik-D/1 herz-A herz-A/1 herz-10 pik-K pik-K/1 karo-K'), 'damen', z);
  assert.equal(damen.stufe, 'ja'); assert.match(damen.text, /4 Trümpfe \(Damen\).*mehr als 3/);
  const farbe = soloUrteil(v('karo-10 karo-10/1 kreuz-D pik-D karo-D karo-D/1 kreuz-B pik-B karo-A pik-K'), 'karo', z);
  assert.equal(farbe.stufe, 'ja'); assert.match(farbe.text, /Du hast 9 Trümpfe\. Nach der Faustregel sollten es mindestens 9 sein, das passt/);
  const nein = soloUrteil(v('karo-D pik-B herz-10 pik-K pik-K/1 karo-K kreuz-K kreuz-10 herz-K karo-10'), 'karo', z);
  assert.equal(nein.stufe, 'nein'); assert.match(nein.text, /nur 4 Trümpfe.*mindestens 9/);
  assert.equal(soloTipp(v('karo-A karo-A/1 karo-10 kreuz-A kreuz-A/1 pik-A pik-A/1 kreuz-B pik-B karo-B'), z).art, 'fleischlos');
  assert.equal(hochzeitTipp(v('kreuz-D kreuz-D/1 karo-B karo-K herz-B pik-K herz-K kreuz-K pik-10 herz-10'), z).ja, true);
  assert.equal(hochzeitTipp(v('kreuz-D kreuz-D/1 karo-10 karo-10/1 pik-D pik-D/1 herz-D herz-D/1 karo-D kreuz-A'), z).ja, false);
  assert.equal(koenigeTipp(v('kreuz-K kreuz-K/1 pik-K pik-K/1 herz-K herz-K/1 karo-K karo-B pik-10 herz-10'), z).ja, true);
  assert.equal(koenigeTipp(v('kreuz-K pik-K herz-K karo-K karo-K/1 karo-10 karo-10/1 kreuz-D pik-D pik-D/1'), z).ja, false);
  for (let i = 0; i < 40; i++) {
    const s = E.neuesSpiel({ geber: 3, haende: E.mische(z), regeln: { koenige: false } }), t0 = performance.now(), u = soloTipp(E.sicht(s, 0), z);
    if (process.env.ZEIG) console.log(`~ ${Math.round(performance.now() - t0)} ms ${E.SOLONAME[u.art]} ${u.stufe}: ${u.text}`);
    assert.ok(!/undefined|NaN/.test(u.text) && u.text.length < 210, u.text);
  }
});

test('Einblendungen: decken sich mit der Abrechnung und verraten keine Teams', () => {
  const z = rng(8), namen = ['Du', 'Hinnerk', 'Wiebke', 'Frauke'], zahl = {}, bsp = {};
  for (let i = 0; i < 1500; i++) {
    let s = E.neuesSpiel({ geber: i % 4, haende: E.mische(z), regeln: { koenige: false, fuchs: i % 9 !== 0, karlchen: i % 10 !== 0 } });
    while (s.phase === 'solo') s = E.zug(s, { typ: 'solo', art: s.dran === 1 && i % 8 === 0 ? 'karo' : null });
    if (s.phase === 'ansage') s = E.zug(s, { typ: 'ansage', hochzeit: i % 3 !== 0 || s.dran !== 0 });
    while (s.phase === 'spiel') {
      s = E.zug(s, { typ: 'karte', id: waehle(E.sicht(s, s.dran)).id });
      const v = E.sicht(s, 0), t = E.teams(v);
      for (const e of ereignisse(v, namen)) {
        assert.ok(!/undefined|null/.test(e.text));
        if (!bsp[e.id.split('-')[0] + e.art + (e.von === 0)]) bsp[e.id.split('-')[0] + e.art + (e.von === 0)] = e.text;
        if (e.art === 'fuchs') assert.ok(t[e.von]);
      }
    }
    const e = ereignisse(E.sicht(s, 0), namen);
    assert.ok(!e.some(x => x.art === 'fuchsOffen'));
    const art = { fuchs: 'Fuchs gefangen', karlchen: 'Karlchen', karlchenGefangen: 'Karlchen gefangen', doppelkopf: 'Doppelkopf' };
    assert.deepEqual(e.map(x => `${art[x.art]} ${x.von}`).sort(), s.ergebnis.posten.filter(p => p.von !== undefined).map(p => `${p.text.replace(/ \(.*/, '')} ${p.von}`).sort());
    e.forEach(x => { zahl[x.art] = (zahl[x.art] ?? 0) + 1; });
  }
  if (process.env.ZEIG) { console.log('~', JSON.stringify(zahl)); Object.values(bsp).forEach(x => console.log('~', x)); }
  assert.ok(zahl.fuchs > 50 && zahl.karlchen > 20 && zahl.doppelkopf > 5);
});

test('Tipps: Fuchs geht an den bekannten Partner', () => {
  const namen = ['Du', 'Hinnerk', 'Wiebke', 'Frauke'];
  const z = rng(40); let n = 0, fuchs = 0;
  while (n < 25) {   // echte Lagen: Partner bekannt, er liegt vorn, du legst als Letzter und hast den Fuchs
    let s = neuSpiel({ geber: n % 4, haende: E.mische(z), regeln: { koenige: false } });
    if (s.phase === 'ansage') s = E.zug(s, { typ: 'ansage', hochzeit: true });
    while (s.phase === 'spiel') {
      const v = E.sicht(s, s.dran), t = E.teams(v), darf = E.erlaubt(v.hand, v.stich);
      if (s.dran === 0 && s.stich.length === 3 && !v.schwein && !mitVerdacht(v).vermutet && s.hochzeit?.status !== 'offen' && s.hochzeit?.status !== 'allein' && t[0] && darf.length > 1) {
        const hoch = E.stichsieger(s.stich), f = darf.find(k => k.f === 'karo' && k.w === 'A');
        if (f && t[hoch] === t[0] && !E.schlaegt(f, s.stich.find(x => x.p === hoch).k)) {
          const tipp = tippMitGrund(v, namen, { runden: 20, zufall: z }); n++;
          if (tipp.k === f) { fuchs++; assert.equal(tipp.art, 'fuchsGeben'); assert.ok(tipp.text.includes(namen[hoch])); }
        }
      }
      s = E.zug(s, { typ: 'karte', id: waehle(v).id });
    }
  }
  assert.ok(fuchs >= 22, `${fuchs} von ${n}`);
});

test('Tipps: ausgespieltes Karo-Ass gilt als Schweinchen, gestochenes nicht', () => {
  const namen = ['Du', 'Hinnerk', 'Wiebke', 'Frauke'];
  const w = new Set(), nimm = t => H(t).map(k => (w.add(k.id), k));
  const ich = nimm('karo-10 kreuz-D pik-D karo-B karo-K herz-B pik-K herz-K kreuz-K kreuz-10'), f = nimm('karo-A'), g = nimm('karo-A/1');
  const r = E.deck().filter(k => !w.has(k.id));
  const mk = (ass2) => [ich, [...r.slice(0, 10)], [...r.slice(10, 20 - (ass2 === 2 ? 1 : 0)), ...(ass2 === 2 ? g : [])], [...f, ...(ass2 === 3 ? g : []), ...r.slice(-(ass2 === 3 ? 8 : 9))]];
  for (const wo of [2, 3]) {
    let s = neuSpiel({ geber: 2, haende: mk(wo), regeln: { koenige: false } }); if (s.phase !== 'spiel') continue;
    s = spiele(s, 'karo-A-0');
    const v = E.sicht(s, 0), t = tippMitGrund(v, namen, { zufall: rng(2) });
    assert.ok(schweinVerdacht(v, E.deck().filter(k => !v.hand.some(x => x.id === k.id) && k.id !== 'karo-A-0')).q > 0.8);
    assert.ok(mitVerdacht(v).vermutet);
    assert.equal(t.art, 'schweinVermutet'); assert.notEqual(E.kartenname(t.k), 'Karo-10'); assert.match(t.text, /Frauke hat das Karo-Ass freiwillig/);
  }
});

test('Tipps: Vermutungen treffen am Tisch meistens zu', () => {
  const z = rng(33), namen = ['Du', 'Hinnerk', 'Wiebke', 'Frauke'], q = {}, bsp = {};
  for (let i = 0; i < 700; i++) {
    let s = neuSpiel({ geber: i % 4, haende: E.mische(z), regeln: { koenige: false } });
    if (s.phase === 'ansage') s = E.zug(s, { typ: 'ansage', hochzeit: true });
    while (s.phase === 'spiel') {
      const v = E.sicht(s, s.dran), heikel = s.dran === 0 && (s.stich.some(x => x.k.f === 'karo' && x.k.w === 'A') || v.hand.some(k => k.f === 'karo' && k.w === 'A') || v.schwein?.offen);
      if (!heikel) { s = E.zug(s, { typ: 'karte', id: waehle(v).id }); continue; }
      const t = tippMitGrund(v, namen, { runden: 16, zufall: z }), vor = s; s = E.zug(s, { typ: 'karte', id: t.k.id });
      let e = s; while (e.stiche.length === vor.stiche.length) e = E.zug(e, { typ: 'karte', id: waehle(E.sicht(e, e.dran)).id });
      const stimmt = { schweinVermutet: () => !!vor.schwein, fuchsGeben: () => vor.re[e.stiche[vor.stiche.length].sieger] === vor.re[0], schweinKommt: () => !!vor.schwein, schweinLocken: () => !!vor.schwein }[t.art];
      if (stimmt) { const x = q[t.art] ??= [0, 0]; x[0]++; if (stimmt()) x[1]++; (bsp[t.art] ??= []).push(`${E.kartenname(t.k)}: ${t.text}`); }
      if (/sicher zu Hause/.test(t.text) && t.art === 'fuchsGeben') assert.ok(stimmt(), t.text);
    }
  }
  if (process.env.ZEIG) { console.log('~', JSON.stringify(q)); for (const a in bsp) new Set(bsp[a].slice(0, 9)).forEach(x => console.log('~', a, x)); }
  assert.ok(q.schweinVermutet[1] / q.schweinVermutet[0] > 0.85); assert.ok(q.fuchsGeben[1] / q.fuchsGeben[0] > 0.75);
});

test('Bockrunde: verdoppelt das Ergebnis und zählt die Spiele richtig', () => {
  const stiche = Array.from({ length: 10 }, () => st(0, 'pik-K', 'pik-K', 'pik-K', 'pik-K')), regeln = { ...E.STANDARDREGELN, bock: true };
  for (const re of [[true, false, true, false], [true, false, false, false]]) {
    const a = E.abrechnung({ re, regeln, stiche }), b = E.abrechnung({ re, regeln, stiche, bock: true });
    assert.equal(b.wert, 2 * a.wert); assert.equal(b.einfach, a.wert);
    assert.deepEqual(b.spieler, a.spieler.map(n => 2 * n)); assert.equal(b.spieler.reduce((x, y) => x + y), 0);
  }
  // V = Re gewinnt nicht, G = Re gewinnt. Erwartet: welche Spiele doppelt zählen (x)
  const lauf = (an, folge) => {
    let offen = 0, zeigt = '';
    for (const f of folge) { const s = { regeln: { bock: an }, bock: an && offen > 0, ergebnis: { reSiegt: f === 'G' } }; zeigt += s.bock ? 'x' : '-'; offen = E.bockDanach(offen, s); }
    return zeigt + offen;
  };
  assert.equal(lauf(false, 'VVGG'), '----0');
  assert.equal(lauf(true, 'GVGGGGG'), '--xxxx-0');
  assert.equal(lauf(true, 'VGVGGGG'), '-xxxx--0');      // Niederlage in der Bockrunde ändert nichts
  assert.equal(lauf(true, 'VGGGVGG'), '-xxxx--0');      // auch nicht im letzten Bockspiel
  assert.equal(lauf(true, 'VVVVVVGGGG'), '-xxxx-xxxx0'); // danach kann eine neue beginnen
  assert.equal(E.neuesSpiel({ bock: true }).bock, false);        // Regel aus: nie doppelt
  assert.equal(E.neuesSpiel({ bock: true, regeln: { bock: true } }).bock, true);
  // 120:120 und verlorenes Solo sind Anlässe
  const halb = [...Array(5).fill(0), ...Array(5).fill(1)].map(p => st(p, 'pik-10', 'pik-10', 'pik-B', 'karo-B'));   // je Stich 24 Augen, zusammen 120 zu 120
  assert.equal(E.grundpunkte(120, 120).reSiegt, false); const remis = E.abrechnung({ re: [true, false, false, false], regeln, stiche: halb });
  assert.deepEqual([remis.reAugen, remis.kontraAugen, remis.reSiegt], [120, 120, false]);
});

test('Stufen: gültige Züge, kein verborgenes Wissen, klare Reihenfolge', () => {
  assert.deepEqual(Object.keys(STUFEN), ['leicht', 'mittel', 'schwer']);
  const z = rng(71);
  for (const stufe of Object.keys(STUFEN)) for (let i = 0; i < 12; i++) {
    let s = neuSpiel({ geber: 3, haende: E.mische(z), regeln: { koenige: false, schweinchen: 'aus' } });
    if (s.phase === 'ansage') s = E.zug(s, { typ: 'ansage', hochzeit: true });
    if (s.hochzeit) continue;
    const t = structuredClone(s); [t.haende[1], t.haende[2]] = [t.haende[2], t.haende[1]];
    assert.equal(gegnerKarte(E.sicht(s, 0), stufe, rng(i)).id, gegnerKarte(E.sicht(t, 0), stufe, rng(i)).id);
    while (s.phase === 'spiel') s = E.zug(s, { typ: 'karte', id: gegnerKarte({ ...E.sicht(s, s.dran), stufe }, stufe, z).id });
    assert.equal(s.ergebnis.reAugen + s.ergebnis.kontraAugen, 240);
  }
  // Ein Platz spielt mit der Stufe, die anderen drei mittel: So zeigt sich die Stärke unverfälscht
  const punkte = stufe => { let n = 0; for (let i = 0; i < 150; i++) {
    let s = neuSpiel({ geber: i % 4, haende: E.mische(rng(900 + i)), regeln: { koenige: false } }); const y = rng(i);
    if (s.phase === 'ansage') s = E.zug(s, { typ: 'ansage', hochzeit: true });
    while (s.phase === 'spiel') s = E.zug(s, { typ: 'karte', id: gegnerKarte(E.sicht(s, s.dran), s.dran ? 'mittel' : stufe, y).id });
    n += s.ergebnis.spieler[0]; } return n / 150; };
  const [l, m, g] = ['leicht', 'mittel', 'schwer'].map(punkte);
  console.log(`Punkte pro Spiel auf einem Platz: leicht ${l.toFixed(2)}, mittel ${m.toFixed(2)}, schwer ${g.toFixed(2)}`);
  assert.ok(l < m && m < g);
  assert.equal(gegnerSolo({ hand: H('kreuz-D kreuz-D/1 pik-D pik-D/1 herz-A herz-A/1 herz-D herz-D/1 karo-D karo-D/1'), regeln: E.STANDARDREGELN, platz: 0, geber: 3 }, 'leicht'), null);
});

test('Schwer rechnet mit einer stillen Hochzeit', () => {
  const z = rng(88), alte = k => k.f === 'kreuz' && k.w === 'D';
  const haende = [H('kreuz-D kreuz-D/1 karo-10 pik-D herz-D karo-D kreuz-B pik-B herz-B kreuz-A')];
  const rest = E.deck().filter(k => !haende[0].some(x => x.id === k.id)); for (const p of [1, 2, 3]) haende.push(rest.filter((_, i) => i % 3 === p - 1));
  let s = neuSpiel({ geber: 3, haende, regeln: { koenige: false, schweinchen: 'aus' } });
  s = E.zug(s, { typ: 'ansage', hochzeit: false });
  const quote = (v, p) => { let n = 0; for (let i = 0; i < 400; i++) { const h = verteile(v, lageVon(v), z); assert.ok(h); const b = [...h[p], ...v.gespielt.filter(x => x.p === p).map(x => x.k)].filter(alte).length === 2; n += b; if (b) assert.deepEqual([zustand(v, h).hochzeit?.status, zustand(v, h).re.filter(Boolean).length], ['still', 1]); } return n / 400; };
  const blick = (p, mensch) => ({ ...E.sicht(s, p), mensch });
  // Der Mensch auf Platz 0 kann beide Kreuz-Damen haben, die Computerspieler sagen ihre Hochzeit auf Leicht und Mittel immer an
  assert.ok(quote(blick(1, 0), 0) > 0.005); assert.equal(quote(blick(1, 0), 2), 0); assert.equal(quote(blick(0, 0), 1), 0);
  // Auf Schwer kommt es auch bei ihnen vor, aber viel seltener
  { let n = 0; const v = { ...blick(1, 2), stufe: 'schwer' }; for (let i = 0; i < 6000; i++) { const h = verteile(v, lageVon(v), z); n += h[0].filter(alte).length === 2; } assert.ok(n > 0 && n < 60, `${n} von 6000`); }
  // Hat er eine Kreuz-Dame gelegt und spielt lange allein stark weiter, wird der Verdacht größer
  const frueh = quote(blick(1, 0), 0);
  s = E.zug(s, { typ: 'karte', id: 'kreuz-D-0' });
  assert.ok(quote(blick(1, 0), 0) > frueh);
  assert.equal(E.sicht(s, 1).hochzeit, null);     // verraten wird es niemandem
});

test('Schwer spielt mit sehr guten Karten manchmal eine stille Hochzeit', () => {
  const z = rng(515);
  const tisch = karten => {
    const haende = [null, H(karten)], rest = E.deck().filter(k => !haende[1].some(x => x.id === k.id));
    [0, 2, 3].forEach((p, i) => { haende[p] = rest.filter((_, n) => n % 3 === i); });
    return neuSpiel({ geber: 3, haende, regeln: { koenige: false, schweinchen: 'aus', fuchs: true, karlchen: true, doppelkopf: true } });
  };
  const still = (s, stufe, n) => { let x = 0; for (let i = 0; i < n; i++) x += !gegnerAnsage({ ...E.sicht(s, 1), stufe, mensch: 0 }, stufe, z); return x; };
  const stark = tisch('kreuz-D kreuz-D/1 karo-10 karo-10/1 pik-D herz-D karo-D kreuz-B kreuz-A pik-A'), schwach = tisch('kreuz-D kreuz-D/1 karo-K karo-K/1 karo-B herz-B karo-D pik-K herz-K kreuz-K');
  assert.equal(stark.phase, 'ansage');
  const n = still(stark, 'schwer', 40);
  assert.ok(n > 15 && n < 38, `still in ${n} von 40`);
  assert.deepEqual([still(schwach, 'schwer', 15), still(stark, 'mittel', 15), still(stark, 'leicht', 15)], [0, 0, 0]);
  // Verraten wird nichts, bis beide Kreuz-Damen gefallen sind. Danach gibt es keine Sonderpunkte für Fuchs und Karlchen
  for (let i = 0; i < 6; i++) {
    let s = E.zug(stark, { typ: 'ansage', hochzeit: false }), alte = 0;
    while (s.phase === 'spiel') {
      const v = E.sicht(s, s.dran), k = gegnerKarte({ ...v, stufe: 'schwer', mensch: 0 }, 'schwer', z);
      assert.equal(gegnerKlopft({ ...E.sicht(s, 1), stufe: 'schwer' }), false);
      alte += k.f === 'kreuz' && k.w === 'D';
      s = E.zug(s, { typ: 'karte', id: k.id });
      const w = E.sicht(s, 0);
      assert.equal(w.hochzeit, null);
      assert.equal(E.einerAllein(w), alte === 2);
      assert.deepEqual(E.teams(w), alte === 2 ? ['kontra', 're', 'kontra', 'kontra'] : ['kontra', alte ? 're' : null, null, null]);
      if (alte < 2) assert.ok(ereignisse({ ...w, stufe: 'schwer' }, ['Du', 'A', 'B', 'C']).every(e => e.art === 'doppelkopf' || !e.text.includes('Sonderpunkt')));
      if (alte === 2) assert.ok(ereignisse(w, ['Du', 'A', 'B', 'C']).every(e => e.art === 'doppelkopf'));
    }
    assert.ok(s.ergebnis.solo && s.ergebnis.spieler[1] === -3 * s.ergebnis.spieler[0]);
  }
});

test('Ohne bekannten Partner kommt niemand mit dem Fuchs raus', () => {
  const z = rng(404), start = karten => {
    const haende = [H(karten)], rest = E.deck().filter(k => !haende[0].some(x => x.id === k.id)); for (const p of [1, 2, 3]) haende.push(rest.filter((_, i) => i % 3 === p - 1));
    return E.sicht(neuSpiel({ geber: 3, haende, regeln: { koenige: false, schweinchen: 'aus' } }), 0);
  };
  // Blätter, bei denen "Schwer" früher den Fuchs ausgespielt hat
  for (const karten of ['karo-10 kreuz-D pik-D herz-D kreuz-B karo-A kreuz-10 pik-10 herz-10 herz-K', 'pik-D herz-D karo-B karo-A kreuz-10 kreuz-K pik-K pik-10 herz-10 herz-K', 'karo-10 pik-D karo-D karo-A karo-K pik-B kreuz-K pik-K pik-10 herz-10'])
    for (const stufe of ['leicht', 'mittel', 'schwer']) for (let i = 0; i < 8; i++) assert.ok(!E.istTrumpfass(gegnerKarte({ ...start(karten), stufe, mensch: 2 }, stufe, z)));
  // Ausnahme aus dem Buch: beide Karo-10 und eine Kreuz-Dame
  assert.equal(buchkarte(start('karo-10 karo-10/1 kreuz-D pik-D karo-D karo-B karo-A kreuz-10 pik-10 herz-K')).regel, 'staerke');
  // Ganze Spiele
  for (const [stufe, spiele] of [['leicht', 300], ['mittel', 300], ['schwer', 12]]) for (let i = 0; i < spiele; i++) {
    let s = neuSpiel({ geber: i % 4, haende: E.mische(z), regeln: { koenige: false } });
    if (s.phase === 'ansage') s = E.zug(s, { typ: 'ansage', hochzeit: true });
    while (s.phase === 'spiel') {
      const p = s.dran, v = E.sicht(s, p), k = gegnerKarte({ ...v, stufe, mensch: 0 }, stufe, z), t = E.teams(v);
      if (!v.stich.length && !v.schwein && E.istTrumpfass(k) && !t.some((x, q) => q !== p && x === t[p]) && v.hand.some(x => !E.istTrumpfass(x))) {
        const weg = new Set([...v.hand, ...v.gespielt.map(x => x.k)].map(x => x.id)), hoeher = E.deck().filter(x => !weg.has(x.id) && E.schlaegt(x, k, v.o)).length;
        const stark = v.hand.filter(x => x.f === 'karo' && x.w === '10').length === 2 && v.hand.some(x => x.f === 'kreuz' && x.w === 'D');
        assert.ok(stark || hoeher <= 3 || E.einerAllein(v), `${stufe}: ${v.hand.map(x => x.id).join(' ')}`);
      }
      s = E.zug(s, { typ: 'karte', id: k.id });
    }
  }
});

test('Niemand wirft seinen Fuchs weg', () => {
  const z = rng(808);
  for (const [stufe, spiele] of [['leicht', 1200], ['mittel', 1200], ['schwer', 25]]) {
    let frei = 0, weg = 0;
    for (let i = 0; i < spiele; i++) {
      let s = neuSpiel({ geber: i % 4, haende: E.mische(z), regeln: { koenige: false } }); const merk = [];
      if (s.phase === 'ansage') s = E.zug(s, { typ: 'ansage', hochzeit: true });
      while (s.phase === 'spiel') {
        const p = s.dran, v = E.sicht(s, p), k = gegnerKarte({ ...v, stufe, mensch: 0 }, stufe, z);
        if (E.istTrumpfass(k) && !v.schwein && !E.einerAllein(v) && v.stich.length && v.hand.length > 3 && E.erlaubt(v.hand, v.stich, v.o).some(x => !E.istTrumpfass(x))) {
          const t = E.teams(v), hoch = [...v.stich, { p, k }].reduce((a, b) => (E.schlaegt(b.k, a.k, v.o) ? b : a)), klar = v.hochzeit?.status !== 'offen' && t[p] && t[hoch.p] === t[p];
          // Als Letzter sieht man, wer den Stich bekommt: nur in den eigenen Stich oder den des Partners. Ausnahme: Der Hochzeiter findet so seinen Partner
          if (v.stich.length === 3) assert.ok(hoch.p === p || klar || v.hochzeit?.spieler === p, `${stufe}: ${v.hand.map(x => x.id).join(' ')}`);
          else merk.push([p, s.stiche.length]);
        }
        s = E.zug(s, { typ: 'karte', id: k.id });
      }
      for (const [p, n] of merk) { frei++; weg += s.re[s.stiche[n].sieger] !== s.re[p]; }
    }
    assert.ok(frei > 0 && weg / frei < (stufe === 'schwer' ? 0.4 : 0.15), `${stufe}: ${weg} von ${frei} Füchsen verloren`);
  }
});

test('Computergegner sparen ihre hohen Trümpfe', () => {
  const hoch = k => ['karo-10', 'kreuz-D', 'pik-D'].includes(`${k.f}-${k.w}`), z = rng(2026);
  for (const [stufe, spiele] of [['leicht', 400], ['mittel', 400], ['schwer', 12]]) {
    let drunter = 0, ausgespielt = 0;
    for (let i = 0; i < spiele; i++) {
      let s = neuSpiel({ geber: i % 4, haende: E.mische(z), regeln: { koenige: false } });
      if (s.phase === 'ansage') s = E.zug(s, { typ: 'ansage', hochzeit: true });
      while (s.phase === 'spiel') {
        const v = E.sicht(s, s.dran), k = gegnerKarte({ ...v, stufe }, stufe, z), frei = v.hochzeit?.status !== 'allein';
        if (hoch(k) && frei && v.hand.length > 5) {
          const klein = E.erlaubt(v.hand, v.stich, v.o).filter(x => !hoch(x) && E.AUGEN[x.w] < 10);
          const oben = v.stich.length && v.stich.reduce((a, b) => (E.schlaegt(b.k, a.k, v.o) ? b : a));
          // Erlaubt ist es nur, wenn bei den anderen kein höherer Trumpf mehr sein kann
          const weg = new Set([...v.hand, ...v.gespielt.map(x => x.k)].map(x => x.id)), hoeher = E.deck().some(x => !weg.has(x.id) && E.istTrumpf(x, v.o) && E.schlaegt(x, k, v.o));
          if (!v.stich.length) ausgespielt += hoeher && klein.some(x => E.istTrumpf(x, v.o));
          else if (!E.schlaegt(k, oben.k, v.o)) drunter += klein.length > 0;
        }
        s = E.zug(s, { typ: 'karte', id: k.id });
      }
    }
    assert.equal(drunter, 0, `${stufe}: hoher Trumpf unter eine höhere Karte geworfen`);
    assert.equal(ausgespielt, 0, `${stufe}: hohen Trumpf ausgespielt, den ein anderer überstechen könnte`);
  }
  // Beispiele aus echten Spielen, die einem erfahrenen Spieler aufgefallen sind
  const lage = (hand, stich) => { const v = E.sicht(neuSpiel({ geber: 3, haende: E.mische(rng(5)), regeln: { koenige: false, schweinchen: 'aus' } }), 0); return { ...v, phase: 'spiel', dran: 0, hochzeit: null, hand: H(hand), stich: stich.map((t, i) => ({ p: (4 - stich.length + i) % 4, k: K(t, 1) })), anzahl: [10, 10, 10, 10] }; };
  assert.ok(!hoch(waehle(lage('karo-10 karo-D karo-D/1 herz-B karo-B karo-K pik-A herz-A herz-10 herz-K', []))));
  assert.ok(!hoch(waehle(lage('kreuz-D pik-D herz-D herz-B kreuz-A kreuz-10 pik-A herz-A herz-K pik-K', ['karo-K', 'karo-10', 'karo-D']))));
});

test('Schweinchen-Vermutung nur, wo sie zur Stufe passt', () => {
  const v = E.sicht(neuSpiel({ geber: 3, haende: (() => { const ich = H('karo-10 kreuz-D pik-D karo-B karo-K herz-B pik-K herz-K kreuz-K kreuz-10'), w = new Set(ich.map(k => k.id)), r = E.deck().filter(k => !w.has(k.id)); return [ich, r.slice(0, 10), r.slice(10, 20), r.slice(20)]; })(), regeln: { koenige: false } }), 0);
  const w = { ...v, stich: [{ p: 3, k: K('karo-A') }], gespielt: [{ p: 3, k: K('karo-A') }], anzahl: [10, 10, 10, 9], schwein: null };
  assert.ok(mitVerdacht({ ...w, stufe: 'mittel' }).vermutet);
  for (const stufe of ['leicht', 'schwer']) assert.ok(!mitVerdacht({ ...w, stufe }).vermutet);
});

test('Probespiele: jeder Zug ist erlaubt, und die Erklärungen stimmen', () => {
  const soll = { 1: [122, 118, 1, 3], 2: [191, 49, 3, 0], 3: [45, 195, 8, 1], 4: [186, 54, 4, 3], 5: [205, 35, 5, 3], 6: [221, 19, 6, 3] };   // Re, Kontra, Wert, Geber
  const N = ['Du', 'Hinnerk', 'Wiebke', 'Frauke'], ohne = t => t.replace(/Buben/g, 'Bube');
  for (const nr of [1, 2, 3, 4, 5, 6]) {
    const { stiche, lektion, ende, partner, solo, hochzeit } = SPIELE[nr];
    let s = uebungsspiel(nr), eigene = 0;
    assert.equal(new Set(s.haende.flat().map(k => k.id)).size, 40); assert.ok(s.haende.every(h => h.length === 10));
    assert.equal(s.phase, solo ? 'solo' : hochzeit ? 'ansage' : 'spiel'); assert.equal(s.geber, soll[nr][3]);
    for (const x of lektion) {
      for (const t of [x.text, x.hilfe ?? '', ...Object.values(x.falsch ?? {})]) assert.ok(t.length <= 190, `${t.length}: ${t}`);
      if (x.karten) assert.ok(x.karten.length && x.karten.every(t => s.haende[0].some(k => `${k.f}-${k.w}` === t)));
      if (x.art === 'solo') { s = E.zug(s, { typ: 'solo', art: solo }); continue; }
      if (x.art === 'hochzeit') { s = E.zug(s, { typ: 'ansage', hochzeit: true }); continue; }
      if (x.art === 'klopfen') { s = E.zug(s, { typ: 'klopfen', spieler: 0 }); continue; }
      if (x.nach) { while (s.stiche.length < x.nach) s = spieleNaechste(s, nr); assert.equal(s.stich.length, 0); }
      else if (x.art !== 'sag') while (s.dran !== 0) s = spieleNaechste(s, nr);
      const zahl = x.nach && x.text.match(/(\d\d) Punkte/); if (zahl) assert.equal(E.augen(s.stiche.at(-1).karten), +zahl[1], x.text);
      // Wer laut Text den Stich bekommt, hat ihn auch
      const wer = x.nach && x.text.match(/^(Hinnerk|Wiebke|Frauke) bekommt den Stich/); if (wer) assert.equal(N[s.stiche.at(-1).sieger], wer[1], x.text);
      // Was die anderen laut Text gelegt haben, liegt wirklich da
      for (const [, n, k] of x.text.matchAll(/(Hinnerk|Wiebke|Frauke) (?:hat|legt) (?:wieder |noch )?(?:das|die|den|ein|eine|einen) ((?:Kreuz|Pik|Herz|Karo)-[\wö]+)/g))
        assert.ok([...s.stich, ...(s.stich.length ? [] : s.stiche.at(-1)?.karten ?? [])].some(y => N[y.p] === n && E.kartenname(y.k) === ohne(k)), x.text);
      if (x.art === 'auto') { s = spieleNaechste(s, nr); eigene++; continue; }
      if (!['karte', 'frage'].includes(x.art)) continue;
      const k = naechste(s, nr), v = E.sicht(s, 0), name = E.kartenname(k), andere = v.hand.filter(y => y.f !== k.f || y.w !== k.w), darf = E.erlaubt(v.hand, v.stich, v.o);
      assert.ok(darf.includes(k)); assert.ok(ohne(x.art === 'karte' ? x.text : x.hilfe).includes(name), `${name}: ${x.hilfe ?? x.text}`);
      if (x.art === 'frage') for (const y of andere) {
        const t = einwand(x, y, v.o);
        if (t && /darfst du (nicht )?legen/.test(t)) assert.equal(/nicht legen/.test(t), !darf.includes(y), `${E.kartenname(y)}: ${t}`);
        if (darf.includes(y)) assert.ok(t, `kein Einwand gegen ${E.kartenname(y)}: ${x.text}`);
      }
      s = spieleNaechste(s, nr); eigene++;
    }
    assert.equal(eigene, 10); assert.equal(s.phase, 'ende');
    stiche.forEach(([erster], i) => assert.equal(s.stiche[i].karten[0].p, erster));
    if (solo) assert.deepEqual(s.re, [true, false, false, false]); else assert.equal(s.re[N.indexOf(partner)], s.re[0]);
    const { reAugen, kontraAugen, wert, spieler, posten } = s.ergebnis, text = ende.map(x => x[1]).join(' ');
    assert.deepEqual([reAugen, kontraAugen, wert], soll[nr].slice(0, 3));
    if (nr > 1) { assert.ok(text.includes(`${s.re[0] ? reAugen : kontraAugen} Punkte`) && text.includes(`haben ${solo ? 'zusammen ' : ''}${s.re[0] ? kontraAugen : reAugen}`), text); assert.ok(text.includes(`${spieler[0]} Pluspunkte`) && text.includes(`${wert} Minuspunkte`), text); }
    if (nr === 2) assert.equal(posten.length, 3);   // ohne Extrapunkte
    if (nr === 3) for (const t of ['Geklopft', 'Doppelkopf (Kontra)', 'Fuchs gefangen (Kontra)', 'Karlchen (Kontra)', 'Gegen die Alten']) assert.ok(posten.some(p => p.text === t), t);
  }
  let s = uebungsspiel(1); while (s.phase !== 'ende') s = spieleNaechste(s, 1);   // darauf bauen die Seiten 18 bis 22
  assert.deepEqual([0, 1, 2, 3].map(p => s.stiche.filter(t => t.sieger === p).length), [4, 1, 2, 3]); assert.deepEqual(s.re, [false, false, true, true]);
});

test('Lehrgang: Fragen, Lösungen und Bilder stimmen mit den Regeln überein', () => {
  const N = ['Du', 'Hinnerk', 'Wiebke', 'Frauke'], ohne = t => t.replace(/Buben/g, 'Bube').replace(/Damen/g, 'Dame');
  const alle = [1, 2].flatMap(t => bildschirme(t, 'fuchs').map(x => ({ ...x, teil: t }))), fragen = alle.filter(x => x.frage);
  assert.deepEqual([1, 2].map(t => bildschirme(t, 'fuchs').at(-1).seite), [27, 14]); assert.deepEqual([1, 2].map(t => fragen.filter(x => x.teil === t).length), [33, 21]);
  assert.deepEqual(alle.filter(x => x.spiel).map(x => x.spiel), [1, 2, 3, 4, 5, 6]);
  assert.ok(alle.every(x => x.titel && x.text.length && x.text.every(Boolean) && !/undefined|NaN/.test(JSON.stringify(x))));
  for (const { teil, titel, text, frage: f } of fragen) {
    const o = { art: f.trumpf, schwein: teil === 2 && f.nr[0] === '2' }, ort = `Teil ${teil}, Frage ${f.nr}`, t = ohne(text[0]);
    const richtig = f.zeilen.flatMap((z, i) => (z.richtig ? [i] : [])), karten = f.zeilen.map((z, i) => z.karten[0] && K(z.karten[0], i));
    assert.ok(titel && f.zeilen.length >= 2 && richtig.length >= 1, ort); assert.equal(richtig.length > 1, !!f.fertig, ort);
    f.zeilen.forEach(z => assert.equal(/^Richtig/.test(z.text), !!z.richtig, `${ort}: ${z.text}`));
    const sieger = liegt => E.stichsieger(liegt, o);
    if (f.art === 'stich') {
      const liegt = f.zeilen.map((z, i) => ({ p: N.indexOf(z.name), k: karten[i] }));
      liegt.forEach((x, i) => { assert.equal(x.p, (liegt[0].p + i) % 4, ort); assert.ok(t.includes(E.kartenname(x.k)), `${ort}: ${E.kartenname(x.k)}`); });
      assert.equal(sieger(liegt), liegt[richtig[0]].p, ort);
    }
    if (f.liegt && f.nr !== '6.2') f.liegt.forEach(([p, k], i) => { assert.equal(p, (f.liegt[0][0] + i) % 4, ort); assert.ok(t.includes(E.kartenname(K(k))), `${ort}: ${k}`); });
    if (f.art === 'karte') {
      const liegt = f.liegt.map(([p, k]) => ({ p, k: K(k) }));
      assert.equal(f.liegt.at(-1)[0], 3, ort);
      if (teil === 2 && f.nr === '2.3') { assert.ok(E.erlaubt(karten, liegt, o).includes(karten[richtig[0]])); assert.ok(karten.every(k => sieger([...liegt, { p: 0, k }]) === 3)); }
      else if (f.nr === '17.1') karten.forEach((k, i) => assert.equal(sieger([...liegt, { p: 0, k }]) === 0, richtig.includes(i), ort));
      else assert.deepEqual(E.erlaubt(karten, liegt, o).map(k => karten.indexOf(k)), richtig, ort);
    }
  }
  const von = nr => fragen.find(x => x.frage.nr === nr).frage, loesung = nr => { const f = von(nr); return f.zeilen.find(z => z.richtig).name; };
  const stich = nr => von(nr).liegt.map(([p, k]) => ({ p, k: K(k) })), sieg = nr => N[E.stichsieger(stich(nr), { art: 'normal', schwein: false })];
  assert.equal(parseInt(loesung('20')), E.augen(von('20').hand.map((k, p) => ({ p, k: K(k) }))));
  von('26.1').zeilen.forEach(z => assert.equal(E.augen(z.karten.map((k, p) => ({ p, k: K(k) }))) >= 40, !!z.richtig));
  assert.ok(von('18.1').hand.includes('kreuz-D') && !von('18.2').hand.includes('kreuz-D') && von('18.1').hand.length === 10 && von('18.2').hand.length === 10);
  assert.deepEqual([sieg('24.1'), sieg('24.2'), sieg('25.1'), sieg('25.2')], ['Du', 'Hinnerk', 'Du', 'Wiebke']);
  assert.deepEqual([sieg('4.1'), sieg('4.2'), sieg('4.3')], ['Du', 'Wiebke', 'Wiebke']);
  assert.deepEqual([E.grundpunkte(155, 85).summe, E.grundpunkte(110, 130).summe, E.grundpunkte(190, 50).summe + 1, E.grundpunkte(122, 118).summe], [loesung('22.1'), loesung('22.2'), loesung('27.1'), '1'].map(x => parseInt(x)));
  assert.equal(von('6.1').hand.filter(t => E.istTrumpf(K(t))).length, 4); assert.equal(von('14.2').hand.filter(t => /-A$/.test(t)).length, 0);
  assert.deepEqual([...von('14.1').hand].sort(), uebungsspiel(5).haende[0].map(k => `${k.f}-${k.w}`).sort());   // dieses Blatt wird danach gespielt
  // Abrechnung: 1 bis 5 Punkte für keine 120, 90, 60, 30 und schwarz
  assert.deepEqual([119, 89, 59, 29, 0].map(n => E.grundpunkte(240 - n, n).summe), [1, 2, 3, 4, 5]);
  // Begriffe werden erklärt, bevor sie vorkommen
  const erste = w => alle.findIndex(x => JSON.stringify([x.titel, x.text, x.frage?.zeilen ?? '']).match(w));
  assert.ok(erste(/Trümpfe/) <= erste(/Trumpf\b/) && erste(/Rangfolge der Fehlfarben/) < erste(/bedien/) && erste(/bedien/) < erste(/absticht|abstechen/) && erste(/Re<\/b>/) < erste(/Kontra hat/) && erste(/Zählwert/) < erste(/abgerechnet/));
});

test('Die Versionsnummer ist überall gleich', async () => {
  const { readFileSync } = await import('node:fs'), lies = f => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');
  const { version } = JSON.parse(lies('package.json'));
  assert.ok(lies('app/index.html').includes(`Moin Doko ${version} · Sven Hegewald · © 2026`));
  assert.ok(lies('pwa/sw.js').includes(`'doppelkopf-${version}'`));
});
