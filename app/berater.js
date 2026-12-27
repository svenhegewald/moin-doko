// Sucht die beste Karte für den Tipp: Die Regeln aus dem Buch (Kapitel 4.2 und 8) schlagen eine Karte vor,
// dann werden alle erlaubten Karten mit zufällig verteilten Restkarten durchgespielt. Die Buchkarte bleibt,
// solange keine andere deutlich besser abschneidet. Nutzt nur sicht(), kennt also keine verdeckten Karten.
import { AUGEN, augen, deck, einerAllein, erlaubt, istTrumpf, istTrumpfass, klasse, neuesSpiel, rang, schlaegt, sicht, zug } from './engine.js';
import { bewerte, fuchsBehalten, lage, preis, schone, waehle } from './bots.js';

const istAlte = k => k.f === 'kreuz' && k.w === 'D';
const PLAETZE = [0, 1, 2, 3];
const gleich = (a, b) => a.f === b.f && a.w === b.w;
const schweinAn = r => !!r.schweinchen && r.schweinchen !== 'aus';

// Was die Karo-Asse verraten, solange kein Schweinchen angesagt ist, gemessen am App-Tisch je Stufe der Gegner.
// Einen einzelnen Fuchs gibt niemand leichtfertig her (siehe fuchsBehalten), darum steckt hinter einem ausgespielten Ass meist ein Schweinchen.
// aus/ueber/unter/sticht: Ass ausgespielt / über einen Trumpf / unter einen höheren Trumpf / zum Stechen einer Fehlfarbe
// paar: Chance je Stich, dass zwei noch nicht gefallene Asse zusammen auf einer Hand sind
const VERDACHT = {
  leicht: { aus: 0.54, ueber: 0.47, unter: 0.29, sticht: 0.07, paar: [0.31, 0.28, 0.27, 0.24, 0.2, 0.16, 0.13, 0.07, 0.02] },
  mittel: { aus: 0.87, ueber: 0.92, unter: 0.42, sticht: 0.04, paar: [0.31, 0.3, 0.32, 0.36, 0.35, 0.25, 0.21, 0.08, 0.02] },
  schwer: { aus: 0.75, ueber: 0.75, unter: 0.38, sticht: 0.03, paar: [0.32, 0.31, 0.3, 0.3, 0.28, 0.26, 0.25, 0.2, 0.1] },
};
/** { spieler, q } für ein Ass im laufenden Stich, { paar } wenn beide Asse noch draußen sind, sonst null */
export function schweinVerdacht(v, offen) {
  if (!schweinAn(v.regeln) || v.regeln.schweinchen === 'beginn' || v.schwein || v.solo) return null;
  const w = VERDACHT[v.stufe] ?? VERDACHT.mittel, draussen = offen.filter(k => istTrumpfass(k, v.o)).length;
  if (draussen === 2) return { paar: w.paar[v.stiche.length] ?? 0 };
  const i = v.stich.findIndex(x => istTrumpfass(x.k, v.o));
  if (draussen !== 1 || i < 0 || v.regeln.schweinchen !== 'stich') return null;
  const vorher = v.stich.slice(0, i), hoch = vorher.reduce((a, b) => (a && !schlaegt(b.k, a.k, v.o) ? a : b), null);
  const q = !hoch ? w.aus : !schlaegt(v.stich[i].k, hoch.k, v.o) ? w.unter : istTrumpf(vorher[0].k, v.o) ? w.ueber : w.sticht;
  return { spieler: v.stich[i].p, q };
}
/** Sicht für Regeln und Begründung: Ein fast sicheres Schweinchen zählt schon jetzt als höchster Trumpf */
export function mitVerdacht(v) {
  const s = schweinVerdacht(v, lage(v).offen), genau = { ...v, genau: true };
  return s?.q >= 0.8 ? { ...genau, vermutet: true, o: { ...v.o, schwein: true }, schwein: { spieler: s.spieler, offen: true } } : genau;
}

/**
 * Wie wahrscheinlich ein Spieler mit diesen zehn Karten eine stille Hochzeit spielt, statt sie anzusagen.
 * Allein gegen drei traut man sich nur mit vielen Trümpfen. v.mensch: Platz des Menschen am App-Tisch,
 * die Computerspieler nur auf Schwer und nur mit sehr guten Karten (siehe gegnerAnsage). Fehlt die Angabe, kann es jeder sein.
 */
export function stilleHochzeit(v, p, blatt) {
  const n = blatt.filter(k => istTrumpf(k)).length;
  if (v.mensch !== undefined && p !== v.mensch) return v.stufe === 'schwer' ? [0, 0, 0, 0, 0, 0, 0, 0.03, 0.17, 0.6, 0.5][n] : 0;
  return [0.05, 0.05, 0.05, 0.05, 0.05, 0.05, 0.1, 0.25, 0.6, 0.8, 0.9][n];
}

/** Verteilt die unbekannten Karten zufällig, aber passend zu allem, was man schon weiß */
export function verteile(v, L, zufall) {
  const ich = v.platz, gespielt = PLAETZE.map(p => v.gespielt.filter(x => x.p === p).map(x => x.k));
  const andere = PLAETZE.filter(p => p !== ich), ass = k => istTrumpfass(k, v.o);
  // Vorab auslosen, ob es ein Schweinchen gibt, damit es so oft vorkommt wie am echten Tisch
  const verdacht = schweinVerdacht(v, L.offen), sau = verdacht && zufall() < (verdacht.q ?? verdacht.paar);
  for (let versuch = 0; versuch < 130; versuch++) {
    const streng = versuch < 120, haende = PLAETZE.map(p => (p === ich ? v.hand : [])), frei = [...v.anzahl];
    const offen = [...L.offen];
    for (let i = offen.length - 1; i > 0; i--) { const j = Math.floor(zufall() * (i + 1)); [offen[i], offen[j]] = [offen[j], offen[i]]; }
    // Wer eine Farbe nicht bedient hat, bekommt keine Karte dieser Farbe; schwer unterzubringende Karten zuerst
    const reihe = offen.map(k => [streng ? andere.filter(p => !L.blank[p].has(klasse(k, v.o))) : andere, k]).sort((a, b) => a[0].length - b[0].length);
    const passt = reihe.every(([wer, k]) => {
      const kann = wer.filter(p => frei[p] > 0);
      if (!kann.length) return false;
      let r = zufall() * kann.reduce((n, p) => n + frei[p], 0), p = kann[0];
      for (const q of kann) { r -= frei[q]; if (r < 0) { p = q; break; } }
      haende[p].push(k); frei[p]--;
      return true;
    });
    if (!passt) continue;
    if (streng) {
      const alle = p => [...haende[p], ...gespielt[p]];
      // Beide Kreuz-Damen ohne Ansage: Das kann nur eine stille Hochzeit sein. So eine Verteilung zählt so oft, wie sie vorkommt
      const beide = v.hochzeit || v.solo ? undefined : andere.find(p => alle(p).filter(istAlte).length === 2);
      if (beide !== undefined && zufall() >= stilleHochzeit(v, beide, alle(beide))) continue;
      // Ohne Ansage hat niemand (mehr) Schweinchen
      if (schweinAn(v.regeln) && !v.schwein?.offen && andere.some(p => alle(p).filter(ass).length === 2 && (gespielt[p].some(ass) || v.regeln.schweinchen === 'beginn'))) continue;
      if (verdacht && versuch < 90) {
        const paar = andere.find(p => alle(p).filter(ass).length === 2);
        if (sau ? paar === undefined || (verdacht.spieler ?? paar) !== paar : paar !== undefined) continue;
      }
      if (v.schwein?.offen && v.schwein.spieler !== ich && alle(v.schwein.spieler).filter(ass).length !== 2) continue;
    }
    return haende;
  }
  return null;
}

/** Vollständiger Spielzustand, wie er mit dieser Verteilung wäre */
export function zustand(v, haende) {
  const alle = p => [...haende[p], ...v.gespielt.filter(x => x.p === p).map(x => x.k)], h = v.hochzeit;
  // Beide Kreuz-Damen in einer Hand, aber nichts angesagt: stille Hochzeit, von der nur er selbst weiß
  const still = h || v.solo ? -1 : PLAETZE.findIndex(p => alle(p).filter(istAlte).length === 2);
  const re = PLAETZE.map(p => (v.solo ? p === v.solo.spieler : h ? p === h.spieler || p === h.partner : alle(p).some(istAlte)));
  const sau = schweinAn(v.regeln) ? PLAETZE.findIndex(p => alle(p).filter(k => istTrumpfass(k, v.o)).length === 2) : -1;
  return {
    regeln: v.regeln, geber: v.geber, haende, phase: 'spiel', dran: v.platz, stich: v.stich, stiche: v.stiche, hochzeit: still >= 0 ? { spieler: still, status: 'still', partner: null } : h, re,
    klopfer: v.klopfer, schwein: sau >= 0 ? { spieler: sau, offen: !!v.schwein?.offen } : null, solo: v.solo, ergebnis: null,
  };
}

// Spielpunkte, dazu ein wenig für jedes Auge, damit auch knappe Unterschiede zählen
function ertrag(s, p) {
  const e = s.ergebnis, a = s.re[p] ? e.reAugen : e.kontraAugen;
  return e.spieler[p] / (e.solo && s.re[p] ? 3 : 1) + (a - 120) / 40;
}

/** Spielt jede Karte in denselben Verteilungen durch. Merkt sich auch, wer den laufenden Stich bekommt. */
export function probe(v, karten, runden, zufall) {
  const L = lage(v), ich = v.platz, liste = karten.map(k => ({ k, werte: [], ich: 0, team: 0, partner: 0, sieg: 0 }));
  for (let i = 0; i < runden; i++) {
    const haende = verteile(v, L, zufall);
    if (!haende) continue;
    const s0 = zustand(v, haende);
    for (const x of liste) {
      let s = zug(s0, { typ: 'karte', id: x.k.id });
      while (s.phase === 'spiel') s = zug(s, { typ: 'karte', id: waehle(sicht(s, s.dran)).id });
      const holt = s.stiche[v.stiche.length].sieger;
      x.werte.push(ertrag(s, ich));
      if (holt === ich) x.ich++;
      else if (s.re[holt] === s.re[ich]) x.partner++;
      if (s.re[holt] === s.re[ich]) x.team++;
      if (s.re[ich] === s.ergebnis.reSiegt) x.sieg++;
    }
  }
  return liste;
}
const schnitt = a => a.reduce((n, x) => n + x, 0) / a.length;

/** Was die Regeln im Buch in dieser Lage raten: { k, regel } */
export function buchkarte(sicht) {
  const v = mitVerdacht(sicht);
  const L = lage(v), ich = v.platz, h = v.hochzeit, suche = h?.status === 'offen', o = v.o;
  const wertung = bewerte(v), alle = erlaubt(v.hand, v.stich, o), behalten = fuchsBehalten(v, wertung).map(x => x.k), wahl = alle.filter(k => behalten.includes(k)), haelt = k => wertung.find(x => x.k === k).haelt;
  const spitze = k => !L.offen.some(x => klasse(x, o) === klasse(k, o) && schlaegt(x, k, o));
  if (alle.length === 1) return { k: alle[0], regel: 'einzige' };
  if (v.stich.length) return nachlegen(v, L, wahl, wertung, spitze);

  const trumpf = wahl.filter(k => istTrumpf(k, o)).sort((a, b) => rang(a, o) - rang(b, o)), fehl = wahl.filter(k => !istTrumpf(k, o));
  const klein = trumpf.filter(k => AUGEN[k.w] < 10), jeFarbe = f => fehl.filter(k => k.f === f).length;
  const billig = [...fehl].sort((a, b) => AUGEN[a.w] - AUGEN[b.w] || jeFarbe(a.f) - jeFarbe(b.f));
  const trumpfDraussen = L.offen.filter(k => istTrumpf(k, o)).length;

  if (suche && h.spieler === ich) {
    const suchkarten = (v.regeln.hochzeit === 'trumpf' ? klein : billig).filter(k => !spitze(k));
    if (suchkarten.length) return { k: suchkarten[0], regel: 'partnerSuchen' };
  }
  // 8.1 und 8.2: Fehl-Asse zuerst, einzelne vor doppelten
  const hoch = fehl.filter(k => spitze(k) && haelt(k) > 0.5)
    .sort((a, b) => fehl.filter(x => gleich(x, a)).length - fehl.filter(x => gleich(x, b)).length || haelt(b) - haelt(a));
  if (hoch.length) return { k: hoch[0], regel: 'fehlAss' };
  if (einerAllein(v)) {
    const allein = L.team[ich] === 're';
    if (allein && trumpfDraussen && trumpf.length) return { k: spitze(trumpf.at(-1)) ? trumpf.at(-1) : (klein[0] ?? trumpf[0]), regel: 'ziehen' };
    return { k: wertung[0].k, regel: 'sonst' };
  }
  const partner = PLAETZE.find(p => p !== ich && L.team[p] && L.team[p] === L.team[ich]);
  if (partner !== undefined) {
    // 8.4: Wer Trumpf beherrscht, zieht weiter Trumpf
    if (trumpfDraussen && trumpf.filter(spitze).length >= 2) return { k: trumpf.at(-1), regel: 'ziehen' };
    if (klein.length) return { k: klein[0], regel: 'kleineGrosse' };
  } else if (klein.length) {
    // 8.9: beide höchsten Trümpfe und eine Kreuz-Dame: mit dem Fuchs Stärke zeigen
    const fuchs = trumpf.find(k => istTrumpfass(k, o));
    if (fuchs && !o.schwein && trumpf.some(istAlte) && trumpf.filter(k => k.f === 'karo' && k.w === '10').length === 2) return { k: fuchs, regel: 'staerke' };
    return { k: klein[0], regel: 'partnerZeigt' };
  }
  return { k: (billig[0] ?? wertung[0].k), regel: 'sonst' };
}

// Regeln für die zweite, dritte und vierte Karte im Stich
function nachlegen(v, L, wahl, wertung, spitze) {
  const ich = v.platz, o = v.o, h = v.hochzeit, suche = h?.status === 'offen', haelt = k => wertung.find(x => x.k === k).haelt;
  const hoch = v.stich.reduce((a, b) => (schlaegt(b.k, a.k, o) ? b : a)), muss = klasse(v.stich[0].k, o);
  const sticht = wahl.filter(k => schlaegt(k, hoch.k, o)), gibt = wahl.filter(k => !sticht.includes(k));
  const letzter = v.stich.length === 3, liegt = augen(v.stich), findet = (muss === 'trumpf') === (v.regeln.hochzeit === 'trumpf');
  const billig = a => [...a].sort((x, y) => preis(x, o) - preis(y, o) || AUGEN[x.w] - AUGEN[y.w])[0];
  // Wenig Augen abgeben, aber keinen hohen Trumpf dafür opfern
  const abwurf = a => [...a].sort((x, y) => AUGEN[x.w] + preis(x, o) * 0.9 - AUGEN[y.w] - preis(y, o) * 0.9)[0];
  const partner = !suche && L.team[ich] && L.team[hoch.p] === L.team[ich];

  if (partner && gibt.length) {   // 8.8 und 8.3: Partner nicht überstechen, sondern schmieren
    const sicher = letzter || haelt(gibt[0]) > 0.65, fuchs = gibt.find(k => istTrumpfass(k, o));
    // Kann den Stich niemand mehr nehmen, ist der Fuchs beim Partner am besten aufgehoben
    if (fuchs && !o.schwein && (letzter || haelt(gibt[0]) > 0.9)) return { k: fuchs, regel: 'fuchsGeben' };
    const voll = gibt.filter(k => AUGEN[k.w] >= 10 && preis(k, o) < 8)
      .sort((x, y) => istTrumpfass(y, o) - istTrumpfass(x, o) || (spitze(x) && !istTrumpf(x, o)) - (spitze(y) && !istTrumpf(y, o)) || AUGEN[y.w] - AUGEN[x.w]);
    return sicher && voll.length ? { k: voll[0], regel: 'schmieren' } : { k: abwurf(gibt), regel: 'partnerLassen' };
  }
  if (suche && findet && h.spieler === ich && v.stiche.length === 2 && gibt.length) return { k: abwurf(gibt), regel: 'partnerSuchen' };
  if (!sticht.length) return { k: abwurf(gibt), regel: 'abwerfen' };
  if (letzter) {                  // Als Letzter so billig wie möglich holen, oder mit vielen Augen, die nichts kosten
    const voll = sticht.filter(k => AUGEN[k.w] >= 10 && preis(k, o) < 8), k = voll.sort((x, y) => AUGEN[y.w] - AUGEN[x.w])[0] ?? billig(sticht);
    return !gibt.length || liegt + AUGEN[k.w] >= preis(k, o) * 1.2 + 2 ? { k, regel: 'holen' } : { k: abwurf(gibt), regel: 'sparen' };
  }
  // Kräfteschonend: die billigste Karte, die fast so gute Aussichten hat wie die beste
  const top = Math.max(...sticht.map(haelt)), beste = billig(sticht.filter(k => haelt(k) >= top - 0.2));
  if (!gibt.length) return { k: beste, regel: 'holen' };
  // Noch nicht Letzter: stechen, wenn die Karte wohl hält und der Stich sie wert ist
  const lohnt = haelt(beste) * (liegt + AUGEN[beste.w] + 4) > preis(beste, o) * 1.1 + (1 - haelt(beste)) * AUGEN[beste.w];
  return lohnt || (suche && findet && h.spieler !== ich) ? { k: beste, regel: 'holen' } : { k: abwurf(gibt), regel: 'sparen' };
}

/** Züge, die den Grundregeln widersprechen, brauchen einen deutlich größeren Vorsprung */
function gegenDieRegel(sicht, k) {
  const v = mitVerdacht(sicht);
  const team = lage(v).team, ich = v.platz, o = v.o;
  if (!v.stich.length && v.solo?.spieler === ich) {   // im Solo erst die sicheren Stiche holen
    const offen = lage(v).offen, spitze = x => !offen.some(y => klasse(y, o) === klasse(x, o) && schlaegt(y, x, o));
    if (!spitze(k) && v.hand.some(spitze)) return true;
  }
  if (!v.stich.length) return AUGEN[k.w] === 10 && !istTrumpf(k, o) && v.hand.filter(x => klasse(x, o) === klasse(k, o)).length > 1;
  const hoch = v.stich.reduce((a, b) => (schlaegt(b.k, a.k, o) ? b : a)), partner = v.hochzeit?.status !== 'offen' && team[ich] && team[hoch.p] === team[ich];
  const sticht = schlaegt(k, hoch.k, o);
  return partner ? sticht : !sticht && AUGEN[k.w] >= 10;
}

/** Beste Karte: { k, regel, buch, x, liste }. x sind die Zahlen der Probespiele zu k. */
export function berate(v, { runden = 40, zufall = Math.random} = {}) {
  // Hohe Trümpfe, die hier verschwendet wären, kommen gar nicht erst in Frage
  const nur = schone(v, bewerte(v)).map(x => x.k);
  let buch = buchkarte(v), wahl = erlaubt(v.hand, v.stich, v.o);
  wahl = wahl.filter(k => nur.includes(k));
  if (!wahl.some(k => gleich(k, buch.k))) buch = { k: nur[0], regel: 'sonst' };
  // Gleiche Karten nur einmal; eine Fehl-10 nie ausspielen, solange das Ass derselben Farbe auf der Hand ist
  const karten = wahl.filter((k, i) => wahl.findIndex(x => gleich(x, k)) === i).map(k => (gleich(k, buch.k) ? buch.k : k))
    .filter(k => k === buch.k || v.stich.length || k.w !== '10' || istTrumpf(k, v.o) || !v.hand.some(x => x.w === 'A' && x.f === k.f && !istTrumpf(x, v.o)));
  if (erlaubt(v.hand, v.stich, v.o).every(k => gleich(k, karten[0]))) return { k: karten[0], regel: 'einzige', buch: karten[0], x: null, liste: [] };
  // Erst alle kurz, dann nur die aussichtsreichen genauer
  const kurz = Math.ceil(runden * 0.3), erste = probe(v, karten, kurz, zufall);
  const gut = [...erste].sort((a, b) => schnitt(b.werte) - schnitt(a.werte)).slice(0, 3).map(x => x.k);
  if (!gut.includes(buch.k)) gut.push(buch.k);
  const mehr = probe(v, gut, runden - kurz, zufall);
  const liste = mehr.map(x => {
    const y = erste.find(e => e.k === x.k);
    return { k: x.k, werte: [...y.werte, ...x.werte], ich: y.ich + x.ich, partner: y.partner + x.partner, team: y.team + x.team, sieg: y.sieg + x.sieg };
  }).map(x => ({ ...x, n: x.werte.length, mittel: schnitt(x.werte) })).sort((a, b) => b.mittel - a.mittel);
  const b = liste.find(x => x.k === buch.k), a = liste[0];
  if (!b?.n) return { k: buch.k, regel: buch.regel, buch: buch.k, x: null, liste };
  // Abweichen nur, wenn der Vorsprung größer ist als der Zufall erklärt
  const d = a.werte.map((w, i) => w - b.werte[i]), m = schnitt(d), se = Math.sqrt(schnitt(d.map(w => (w - m) ** 2)) / d.length);
  // Beim Partner gilt die Regel nur, solange er den Stich voraussichtlich auch behält
  const haeltPartner = !['fuchsGeben', 'schmieren', 'partnerLassen'].includes(buch.regel) || b.team >= 0.6 * b.n;
  const huerde = !haeltPartner ? 0.25 : buch.regel === 'fuchsGeben' ? 1.5 : gegenDieRegel(v, a.k) ? 0.9 : 0.25;
  const wechsel = a !== b && m > huerde && m > 1.5 * se;
  return { k: wechsel ? a.k : buch.k, regel: wechsel ? 'probe' : buch.regel, buch: buch.k, x: wechsel ? a : b, liste };
}

/**
 * Spielt das eigene Blatt mit zufällig verteilten Restkarten komplett durch.
 * was: Name eines Solos, 'normal' (Hochzeit wird angesagt) oder 'still' (beide Kreuz-Damen verschweigen)
 */
export function blattProbe(v, was, runden, zufall = Math.random) {
  const ich = v.platz, eigene = new Set(v.hand.map(k => k.id)), rest = deck().filter(k => !eigene.has(k.id));
  const art = ['normal', 'still'].includes(was) ? null : was, e = { siege: 0, punkte: 0, gegnerStiche: 0, volle: 0, runden };
  for (let n = 0; n < runden; n++) {
    for (let i = rest.length - 1; i > 0; i--) { const j = Math.floor(zufall() * (i + 1)); [rest[i], rest[j]] = [rest[j], rest[i]]; }
    const haende = PLAETZE.map(p => (p === ich ? v.hand : rest.slice(((p - ich + 4) % 4 - 1) * 10, ((p - ich + 4) % 4) * 10)));
    let s = neuesSpiel({ geber: v.geber, haende, regeln: { ...v.regeln, koenige: false } });
    while (s.phase === 'solo') s = zug(s, { typ: 'solo', art: s.dran === ich ? art : null });
    if (s.phase === 'ansage') s = zug(s, { typ: 'ansage', hochzeit: s.dran !== ich || was !== 'still' });
    while (s.phase === 'spiel') s = zug(s, { typ: 'karte', id: waehle(sicht(s, s.dran)).id });
    if (s.re[ich] === s.ergebnis.reSiegt) e.siege++;
    e.punkte += s.ergebnis.spieler[ich] / runden;
    for (const t of s.stiche) {
      if (s.re[t.sieger] !== s.re[ich]) e.gegnerStiche += 1 / runden;
      else e.volle += t.karten.filter(x => x.p === ich && AUGEN[x.k.w] >= 10).length / runden;
    }
  }
  return e;
}
