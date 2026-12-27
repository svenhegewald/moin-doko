// Computergegner. Eingabe ist nur sicht(), also das, was auch ein Mensch auf dem Platz sieht.
import { AUGEN, FOLGE, augen, deck, einerAllein, erlaubt, erlaubteSoli, istTrumpf, istTrumpfass, klasse, neuesSpiel, rang, schlaegt, sicht, teams, trumpffarbe, zug } from './engine.js';

// Was es kostet, eine Karte herzugeben (hohe Trümpfe schonen: "Die Kleinen holen die Großen")
const TRUMPFPREIS = [11, 8, 7.5, 6, 5, 3.5, 3, 2.5, 2, 3, 1];
const BILDPREIS = [9, 8, 7, 6, 4, 3.5, 3, 2.5];
export function preis(k, o) {
  if (o.schwein && istTrumpfass(k, o)) return 13;
  if (istTrumpf(k, o)) return (trumpffarbe(o.art) ? TRUMPFPREIS : BILDPREIS)[FOLGE[o.art].indexOf(`${k.f}-${k.w}`)];
  return (trumpffarbe(o.art) ? { A: 5, 10: 2 } : { A: 7, 10: 4, K: 1 })[k.w] ?? 0;
}

/** Wahrscheinlichkeit, dass von n Karten keine zu den k gesuchten unter u unbekannten gehört */
function keine(k, u, n) {
  let p = 1;
  for (let i = 0; i < n; i++) p *= Math.max(0, (u - k - i) / Math.max(1, u - i));
  return p;
}

const DECK = deck();

export function lage(v) {
  const gesehen = new Set([...v.hand, ...v.gespielt.map(x => x.k)].map(k => k.id));
  const offen = DECK.filter(k => !gesehen.has(k.id));
  const blank = [0, 1, 2, 3].map(() => new Set());
  for (const st of [...v.stiche.map(t => t.karten), v.stich])
    for (const x of st.slice(1)) if (klasse(x.k, v.o) !== klasse(st[0].k, v.o)) blank[x.p].add(klasse(st[0].k, v.o));
  return { offen, blank, team: teams(v) };
}

/** Chance, dass Spieler p die Karte hoch noch übersticht */
function sticht(p, hoch, muss, v, { offen, blank }) {
  const n = v.anzahl[p], u = offen.length;
  if (!n || !u) return 0;
  const hatNicht = f => (blank[p].has(f) ? 1 : keine(offen.filter(k => klasse(k, v.o) === f).length, u, n));
  const hoehere = f => {
    if (blank[p].has(f)) return 0;
    // Nur für die Tipps (v.genau): Das zweite Schweinchen hat sicher der, der es angesagt hat
    const sau = v.genau && v.schwein && f === 'trumpf' && offen.some(k => istTrumpfass(k, v.o) && schlaegt(k, hoch, v.o));
    if (sau && v.schwein.spieler === p) return 1;
    return 1 - keine(offen.filter(k => klasse(k, v.o) === f && schlaegt(k, hoch, v.o) && !(sau && istTrumpfass(k, v.o))).length, u, n);
  };
  if (muss === 'trumpf') return hoehere('trumpf');
  const frei = hatNicht(muss);
  return (1 - frei) * (istTrumpf(hoch, v.o) ? 0 : hoehere(muss)) + frei * hoehere('trumpf');
}

export function bewerte(v) {
  const L = lage(v), ich = v.platz, h = v.hochzeit;
  const suche = h?.status === 'offen';
  const binHochzeiter = suche && h.spieler === ich;
  const gewicht = p => {
    if (p === ich) return 1;
    if (suche) return binHochzeiter ? -0.1 : -0.4;
    if (!L.team[p]) return -0.35;
    return L.team[p] === L.team[ich] ? 1 : -1;
  };
  const kern = [1, 2, 3].map(i => (ich + i) % 4).slice(0, 3 - v.stich.length);
  return erlaubt(v.hand, v.stich, v.o).map(k => {
    const st = [...v.stich, { p: ich, k }];
    const hoch = st.reduce((a, b) => (schlaegt(b.k, a.k, v.o) ? b : a));
    const muss = klasse(st[0].k, v.o);
    let haelt = 1, verlust = 0;
    for (const p of kern) {
      const partner = gewicht(p) === 1;
      const w = haelt * sticht(p, hoch.k, muss, v, L) * (partner ? 0.35 : 0.8);
      verlust += w * gewicht(p);
      haelt -= w;
    }
    const wer = haelt * gewicht(hoch.p) + verlust;
    const wert = augen(st) + 4 * kern.length;
    const fuechse = v.regeln.fuchs && !v.schwein && !einerAllein(v) ? st.filter(x => istTrumpfass(x.k)).length : 0;
    let n = (wert + 6 * fuechse) * wer - preis(k, v.o) * Math.max(0.15, v.hand.length / 10);
    if (hoch.p === ich) n += 3 * haelt;                       // Ausspielrecht
    if (v.solo?.spieler === ich && !v.stich.length && muss === 'trumpf' && L.offen.some(x => istTrumpf(x, v.o)))
      n += 9 * haelt;                                         // Solo: den Gegnern die Trümpfe ziehen
    if (!v.solo && !v.stich.length && muss === 'trumpf' && AUGEN[k.w] < 10) {
      const partnerOffen = L.team.filter(t => t === L.team[ich]).length < 2;
      if (L.team[ich] === 're' && partnerOffen) n += 3;       // Partner suchen
      if (v.hand.filter(x => istTrumpf(x, v.o)).length >= 6) n += 2;       // Trumpf ziehen
    }
    if (suche) {
      const findet = (muss === 'trumpf') === (v.regeln.hochzeit === 'trumpf');
      const letzte = v.stiche.length === 2;
      if (binHochzeiter) {
        if (!findet) n -= !v.stich.length ? (letzte ? 60 : 6) : 0;
        else if (letzte && hoch.p === ich) n -= 60 * haelt;
      } else if (findet && hoch.p === ich) n += 8 * haelt;    // Partner des Hochzeiters werden
    }
    return { k, n, haelt };
  }).sort((a, b) => b.n - a.n);
}

/** Grobe Blattstärke aus Trümpfen, Fehl-Assen und kurzen Farben */
const BONUS = { 'karo-10': 2.5, 'kreuz-D': 1.5, 'pik-D': 1.2, 'herz-D': 0.8, 'karo-D': 0.6 };
export function staerke(hand, schwein) {
  let n = 0;
  for (const k of hand) {
    if (istTrumpf(k)) n += 1 + (BONUS[`${k.f}-${k.w}`] ?? 0) + (schwein && istTrumpfass(k) ? 3 : 0);
    else if (k.w === 'A') n += 1.2;
  }
  for (const f of ['kreuz', 'pik', 'herz']) n += [1, 0.4][hand.filter(k => klasse(k) === f).length] ?? 0;
  return n;
}
const KLOPFSCHWELLE = 14; // gewinnt im Bot-Spiel ab hier in rund 70 % der Fälle
// Beurteilt wird das Blatt vom Spielbeginn: eigene Hand plus eigene schon gespielte Karten
export const willKlopfen = v => v.darfKlopfen && !v.solo
  && staerke([...v.hand, ...v.gespielt.filter(x => x.p === v.platz).map(x => x.k)], v.schwein?.spieler === v.platz) >= KLOPFSCHWELLE;
export const willWerfen = v => v.hand.filter(k => istTrumpf(k)).length <= 5;

// Solo: Lohnt es sich? Die eigene Hand gegen zufällig verteilte Restkarten mehrmals probespielen.
// fünf Bilder, oder vier mit mindestens einem Kreuz-Bild und zwei Fehl-Assen
const bildstark = (h, w) => { const b = h.filter(k => k.w === w); return b.length >= 5 || (b.length === 4 && b.some(k => k.f === 'kreuz') && h.filter(k => k.w === 'A').length >= 2); };
const aussicht = {
  damen: h => bildstark(h, 'D'), buben: h => bildstark(h, 'B'),
  grand: h => h.filter(k => k.w === 'D' || k.w === 'B').length >= 7,
  fleischlos: h => h.filter(k => k.w === 'A' || k.w === '10').length >= 7,
};
export function siegchance(hand, art, regeln, platz, geber, proben = 24, zufall = Math.random, mindestens = 0) {
  const eigene = new Set(hand.map(k => k.id)), rest = DECK.filter(k => !eigene.has(k.id));
  let siege = 0;
  for (let n = 0; n < proben; n++) {
    for (let i = rest.length - 1; i > 0; i--) { const j = Math.floor(zufall() * (i + 1)); [rest[i], rest[j]] = [rest[j], rest[i]]; }
    const haende = [0, 1, 2, 3].map(p => (p === platz ? hand : null));
    [1, 2, 3].forEach(i => { haende[(platz + i) % 4] = rest.slice(i * 10 - 10, i * 10); });
    let s = neuesSpiel({ geber, haende, regeln: { ...regeln, koenige: false } });
    while (s.phase === 'solo') s = zug(s, { typ: 'solo', art: s.dran === platz ? art : null });
    while (s.phase === 'spiel') s = zug(s, { typ: 'karte', id: waehle(sicht(s, s.dran)).id });
    if (s.ergebnis.reSiegt) siege++;
    if (mindestens && siege + proben - n - 1 <= mindestens * proben) return 0;   // Ziel nicht mehr erreichbar
  }
  return siege / proben;
}
/** Bestes Solo für diese Hand, oder null, wenn keines sicher genug ist */
export function soloWahl(v, zufall) {
  let bestes = null, chance = 0.95; // streng: gegen Menschen ist die Gegenwehr besser als im Probespiel
  for (const art of erlaubteSoli(v.regeln)) {
    const lohnt = aussicht[art] ?? (h => h.filter(k => istTrumpf(k, { art })).length >= 9);
    if (!lohnt(v.hand)) continue;
    const c = siegchance(v.hand, art, v.regeln, v.platz, v.geber, 24, zufall, chance);
    if (c > chance) { bestes = art; chance = c; }
  }
  return bestes;
}

/** Die vier höchsten Trümpfe: Schweinchen, Karo-10, Kreuz- und Pik-Dame (in Farb-Soli entsprechend) */
const istHoch = (k, o) => istTrumpf(k, o) && ((o.schwein && istTrumpfass(k, o)) || FOLGE[o.art].indexOf(`${k.f}-${k.w}`) < 3);

/** Wie wahrscheinlich das eigene Team den Stich bekommt, wenn man k legt. Wer ihn überstechen kann, tut es auch. */
function heim(v, k, L) {
  const ich = v.platz, T = L.team, st = [...v.stich, { p: ich, k }], muss = klasse(st[0].k, v.o);
  const hoch = st.reduce((a, b) => (schlaegt(b.k, a.k, v.o) ? b : a)), andere = [0, 1, 2, 3].filter(p => p !== ich);
  const suche = v.hochzeit?.status === 'offen', klaert = suche && v.hochzeit.spieler === ich && (muss === 'trumpf') === (v.regeln.hochzeit === 'trumpf');
  const bekannt = !suche && andere.some(p => T[p] && T[p] === T[ich]), offen = andere.filter(p => !T[p]).length;
  // Solange der Partner nicht feststeht, ist es jeder der Unbekannten gleich wahrscheinlich
  const meins = p => (p === ich || klaert ? 1 : T[p] ? +(T[p] === T[ich]) : bekannt ? 0 : 1 / Math.max(1, offen));
  let bleibt = 1, n = 0;
  for (let i = 1; i <= 3 - v.stich.length; i++) {
    const p = (ich + i) % 4, w = bleibt * sticht(p, hoch.k, muss, v, L) * (meins(p) === 1 ? 0.5 : 1);
    n += w * meins(p); bleibt -= w;
  }
  return n + bleibt * meins(hoch.p);
}
/**
 * Den Fuchs gibt man nur her, wenn das eigene Team den Stich ziemlich sicher bekommt, egal ob beim Rauskommen, Dazulegen oder Abstechen.
 * Ausnahmen: Wer beide Karo-10 und eine Kreuz-Dame hat, zeigt dem Partner damit seine Stärke (Buch, 8.9). Und mit höchstens drei
 * Karten, wenn man diesen Stich mit keiner anderen bekommt: Dann spart man den besseren Trumpf für einen eigenen Stich.
 */
export function fuchsBehalten(v, liste) {
  const o = v.o, fuchs = k => istTrumpfass(k, o);
  if (o.art !== 'normal' || v.schwein || liste.length < 2 || !liste.some(x => fuchs(x.k)) || einerAllein(v)) return liste;
  const zahl = n => v.hand.filter(k => `${k.f}-${k.w}` === n).length;
  if (!v.stich.length && !v.hochzeit && zahl('karo-10') === 2 && zahl('kreuz-D') === 1 && !v.gespielt.some(x => x.k.f === 'kreuz' && x.k.w === 'D')) return liste;
  const rest = liste.filter(x => !fuchs(x.k)), n = v.hand.length;
  if (!rest.length) return liste;
  if (v.stich.length && n <= 3) {
    const oben = v.stich.reduce((a, b) => (schlaegt(b.k, a.k, o) ? b : a)).k;
    if (rest.every(x => (n === 2 ? istTrumpf(x.k, o) : istHoch(x.k, o)) && !schlaegt(x.k, oben, o))) return liste;
  }
  return heim(v, liste.find(x => fuchs(x.k)).k, lage(v)) >= 0.75 ? liste : rest;
}

/**
 * Hohe Trümpfe spart man sich auf. Streicht aus der Bewertung (siehe bewerte) hohe Trümpfe, mit denen man
 * jetzt nichts Gutes erreicht, sofern es eine vernünftige andere Karte gibt.
 */
export function schone(v, alle) {
  const liste = fuchsBehalten(v, alle);
  const o = v.o, hoch = liste.filter(x => istHoch(x.k, o));
  if (!hoch.length || hoch.length === liste.length || v.hand.length < 2) return liste;
  const L = lage(v), ich = v.platz, rest = liste.filter(x => !istHoch(x.k, o));
  const spitze = k => !L.offen.some(x => klasse(x, o) === klasse(k, o) && schlaegt(x, k, o));
  let weg;
  if (!v.stich.length) {
    if (einerAllein(v)) return liste;       // allein zieht man Trumpf
    // "Die Kleinen holen die Großen": hohe Trümpfe nur ausspielen, wenn man Trumpf beherrscht oder das Spiel zu Ende geht
    const partner = [0, 1, 2, 3].some(p => p !== ich && L.team[p] && L.team[p] === L.team[ich]);
    const beherrscht = hoch.filter(x => spitze(x.k)).length >= 2 && (partner || v.hand.length <= 4) && v.hand.filter(k => istTrumpf(k, o)).length >= 4;
    const klein = rest.some(x => (istTrumpf(x.k, o) ? AUGEN[x.k.w] < 10 : x.k.w !== '10' || spitze(x.k)));
    weg = x => klein && !(spitze(x.k) && (beherrscht || v.hand.length <= 3));
  } else {
    const oben = v.stich.reduce((a, b) => (schlaegt(b.k, a.k, o) ? b : a)), letzter = v.stich.length === 3, liegt = augen(v.stich);
    const sticht = x => schlaegt(x.k, oben.k, o), drunter = rest.filter(x => !sticht(x)), drueber = liste.filter(sticht);
    const partner = v.hochzeit?.status !== 'offen' && L.team[ich] && L.team[oben.p] === L.team[ich];
    const billig = drunter.some(x => AUGEN[x.k.w] < 10);
    weg = x => {
      // unter eine höhere Karte gibt man keinen hohen Trumpf
      if (!sticht(x)) return partner ? drunter.length > 0 : billig;
      // eine niedrigere Karte reicht genauso
      if (drueber.some(y => rang(y.k, o) < rang(x.k, o) && istTrumpf(y.k, o) && y.haelt >= x.haelt - (letzter ? 0 : 0.12))) return true;
      // der Partner bekommt den Stich wahrscheinlich ohnehin
      if (partner && drunter.length) return letzter || drunter[0].haelt > 0.6;
      // der Stich ist den hohen Trumpf nicht wert
      if (!billig || v.hand.length <= 2) return false;
      const w = letzter ? 1 : x.haelt, a = AUGEN[x.k.w];
      return w * (liegt + a + 4 * (3 - v.stich.length)) <= preis(x.k, o) * 1.15 + (1 - w) * a;
    };
  }
  const bleibt = liste.filter(x => !istHoch(x.k, o) || !weg(x));
  return bleibt.length ? bleibt : liste;
}

export const waehle = v => schone(v, bewerte(v))[0].k;
