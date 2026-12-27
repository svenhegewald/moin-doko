// Regel-Engine: kennt weder Bildschirm noch Computergegner.
// Neuer Zustand = zug(alterZustand, Zug). Der alte Zustand bleibt unverändert.

export const FARBEN = ['kreuz', 'pik', 'herz', 'karo'];
export const WERTE = ['A', '10', 'K', 'D', 'B'];
export const AUGEN = { A: 11, 10: 10, K: 4, D: 3, B: 2 };
export const FARBNAME = { kreuz: 'Kreuz', pik: 'Pik', herz: 'Herz', karo: 'Karo' };
export const WERTNAME = { A: 'Ass', 10: '10', K: 'König', D: 'Dame', B: 'Bube' };

export const STANDARDREGELN = {
  hochzeit: 'fehl',      // 'fehl' | 'trumpf': welcher Stich in fremder Hand den Partner bestimmt
  fuchs: true,
  karlchen: true,
  doppelkopf: true,
  klopfen: 'karte5',     // 'aus' | 'karte5' | 'eigene' (vor der eigenen 1. Karte) | 'start' (vor der 1. Karte)
  schweinchen: 'stich',  // 'aus' | 'stich' (Ansage nach dem Stich) | 'gelegt' | 'beginn'
  koenige: true,         // mit fünf Königen darf man hinwerfen
  bock: false,           // Bockrunde: gewinnt Re nicht, zählen die nächsten 4 Spiele doppelt
  soloAusspiel: true,    // wer ein Solo ansagt, spielt auch aus
  'solo-damen': true, 'solo-buben': true, 'solo-grand': true, 'solo-karo': true,
  'solo-kreuz': true, 'solo-pik': true, 'solo-herz': true, 'solo-fleischlos': true,
};
// Fehlt eine Regel (alter Spielstand), gilt sie als ausgeschaltet
const an = wert => !!wert && wert !== 'aus';

export const kartenname = k => `${FARBNAME[k.f]}-${WERTNAME[k.w]}`;
export const deck = () =>
  FARBEN.flatMap(f => WERTE.flatMap(w => [0, 1].map(n => ({ id: `${f}-${w}-${n}`, f, w }))));

export const SOLI = ['damen', 'buben', 'grand', 'karo', 'kreuz', 'pik', 'herz', 'fleischlos'];
export const SOLONAME = {
  damen: 'Damen-Solo', buben: 'Buben-Solo', grand: 'Grand-Solo', karo: 'Karo-Solo',
  kreuz: 'Kreuz-Solo', pik: 'Pik-Solo', herz: 'Herz-Solo', fleischlos: 'Fleischlosen-Solo',
};

// Trümpfe im Normalspiel, von hoch nach niedrig
export const TRUMPFFOLGE = [
  'karo-10', 'kreuz-D', 'pik-D', 'herz-D', 'karo-D',
  'kreuz-B', 'pik-B', 'herz-B', 'karo-B', 'karo-A', 'karo-K',
];
const FEHLFOLGE = ['A', '10', 'K', 'D', 'B'];
const kurz = k => `${k.f}-${k.w}`;

// Trumpffolge je Spielart, von hoch nach niedrig. Beim Farb-Solo ersetzt die Farbe das Karo.
const bilder = w => FARBEN.map(f => `${f}-${w}`);
export const FOLGE = {
  normal: TRUMPFFOLGE,
  damen: bilder('D'), buben: bilder('B'), grand: [...bilder('D'), ...bilder('B')], fleischlos: [],
  ...Object.fromEntries(FARBEN.map(f => [f, [`${f}-10`, ...bilder('D'), ...bilder('B'), `${f}-A`, `${f}-K`]])),
};
/** Farbe, deren Asse Schweinchen sein können, oder null */
export const trumpffarbe = art => (art === 'normal' ? 'karo' : FARBEN.includes(art) ? art : null);

// Ordnung o = { art, schwein }: welche Spielart gilt und ob es Schweinchen gibt
const NORMAL = { art: 'normal', schwein: false };
// Einmal ausgerechnet statt bei jedem Vergleich: TAFEL[art][farbe][wert] = { trumpf, ass, klasse, rang }
const TAFEL = Object.fromEntries(Object.entries(FOLGE).map(([art, folge]) => [art, Object.fromEntries(FARBEN.map(f => [f,
  Object.fromEntries(WERTE.map(w => {
    const i = folge.indexOf(`${f}-${w}`);
    return [w, {
      trumpf: i >= 0, klasse: i >= 0 ? 'trumpf' : f, ass: w === 'A' && f === trumpffarbe(art),
      rang: i >= 0 ? folge.length - i : FEHLFOLGE.length - FEHLFOLGE.indexOf(w),
    }];
  }))]))]));
export const istTrumpf = (k, o = NORMAL) => TAFEL[o.art][k.f][k.w].trumpf;
/** Ass der Trumpffarbe: im Normalspiel der Fuchs */
export const istTrumpfass = (k, o = NORMAL) => TAFEL[o.art][k.f][k.w].ass;
/** Was muss bedient werden: 'trumpf' oder eine Fehlfarbe */
export const klasse = (k, o = NORMAL) => TAFEL[o.art][k.f][k.w].klasse;
/** Rang innerhalb der eigenen Klasse, größer = höher */
export const rang = (k, o = NORMAL) => {
  const t = TAFEL[o.art][k.f][k.w];
  return o.schwein && t.ass ? 99 : t.rang;
};

/** Schlägt b die bisher höchste Karte a? Bei Gleichstand gilt die zuerst gelegte. */
export function schlaegt(b, a, o) {
  if (klasse(a, o) === klasse(b, o)) return rang(b, o) > rang(a, o);
  return istTrumpf(b, o);
}
export const stichsieger = (karten, o) => karten.reduce((h, x) => (schlaegt(x.k, h.k, o) ? x : h)).p;
export const augen = karten => karten.reduce((s, x) => s + AUGEN[(x.k ?? x).w], 0);

export function sortiere(hand, o) {
  const n = { trumpf: 0, kreuz: 1, pik: 2, herz: 3, karo: 4 };
  return [...hand].sort((a, b) =>
    n[klasse(a, o)] - n[klasse(b, o)] || rang(b, o) - rang(a, o) || (a.id < b.id ? -1 : 1));
}

export function erlaubt(hand, stich, o) {
  if (!stich.length) return hand;
  const muss = klasse(stich[0].k, o);
  const passend = hand.filter(k => klasse(k, o) === muss);
  return passend.length ? passend : hand;
}

export function mische(zufall = Math.random) {
  const d = deck();
  for (let i = d.length - 1; i > 0; i--) {
    const j = Math.floor(zufall() * (i + 1));
    [d[i], d[j]] = [d[j], d[i]];
  }
  return [0, 1, 2, 3].map(p => d.slice(p * 10, p * 10 + 10));
}

const istAlte = k => k.f === 'kreuz' && k.w === 'D';

export function neuesSpiel({ geber = 3, regeln = STANDARDREGELN, haende = mische(), bock = false } = {}) {
  const alte = haende.map(h => h.filter(istAlte).length);
  const r = { ...STANDARDREGELN, ...regeln };
  const koenige = r.koenige ? haende.findIndex(h => h.filter(k => k.w === 'K').length >= 5) : -1;
  const s = {
    regeln: r,
    geber,
    haende: haende.map((h, p) => sortiere(h, { art: 'normal', schwein: an(r.schweinchen) && hatSau(h, 'normal') })),
    phase: 'koenige',        // 'koenige' -> ('geworfen' |) 'solo' -> 'ansage' -> 'spiel' -> 'ende'
    dran: koenige,
    stich: [],
    stiche: [],
    hochzeit: null,          // {spieler, status: 'offen'|'geklaert'|'allein'|'still', partner, stich}
    re: alte.map(n => n > 0),
    klopfer: [],             // wer geklopft hat
    bock: bock && an(r.bock), // zählt dieses Spiel doppelt?
    schwein: null,           // {spieler, offen}, steht mit Spielbeginn fest
    solo: null,              // {spieler, art}: angesagtes Solo
    ergebnis: null,
  };
  return koenige >= 0 ? s : zumSolo(s);
}

const hatSau = (h, art) => h.filter(k => istTrumpfass(k, { art })).length === 2;
export const erlaubteSoli = r => SOLI.filter(a => r[`solo-${a}`]);
/** Ordnung des laufenden Spiels, wie sie wirklich gilt (nicht nur, wie Spieler sie kennen) */
const ordnung = s => ({ art: s.solo?.art ?? 'normal', schwein: !!s.schwein });

// Reihum ab dem Spieler nach dem Geber wird gefragt, der Erste mit Solo spielt es
function zumSolo(s) {
  if (!erlaubteSoli(s.regeln).length) return zurAnsage(s);
  s.phase = 'solo';
  s.dran = (s.geber + 1) % 4;
  return s;
}

function beginne(s) {
  const art = s.solo?.art ?? 'normal';
  const sau = an(s.regeln.schweinchen) ? s.haende.findIndex(h => hatSau(h, art)) : -1;
  s.schwein = sau >= 0 ? { spieler: sau, offen: s.regeln.schweinchen === 'beginn' } : null;
  s.haende = s.haende.map((h, p) => sortiere(h, { art, schwein: p === sau }));
  s.phase = 'spiel';
  s.dran = s.solo && s.regeln.soloAusspiel ? s.solo.spieler : (s.geber + 1) % 4;
  return s;
}

function zurAnsage(s) {
  const doppelt = s.haende.findIndex(h => h.filter(istAlte).length === 2);
  if (doppelt < 0) return beginne(s);
  s.phase = 'ansage';
  s.dran = doppelt;
  return s;
}

/** Darf Spieler p jetzt klopfen? Bei einer Hochzeit bis zur ersten Karte nach dem Klärungsstich. */
export function darfKlopfen(s, p) {
  const h = s.hochzeit, art = s.regeln.klopfen;
  if (s.phase !== 'spiel' || !an(art) || s.klopfer.includes(p)) return false;
  if (s.solo?.spieler === p || h?.spieler === p && (h.status === 'still' || h.status === 'allein')) return false; // Solo klopft automatisch
  const n = s.stiche.length * 4 + s.stich.length;
  if (h && h.status !== 'still' && (h.status === 'offen' || n <= h.stich * 4)) return true;
  if (art === 'start') return n === 0;
  if (art === 'eigene') return s.haende[p].length === 10;
  return n <= 4;
}

export function zug(alt, z) {
  // Kopie aller veränderlichen Teile; Karten und fertige Stiche ändern sich nie
  const s = {
    ...alt, haende: [...alt.haende], stich: [...alt.stich], stiche: [...alt.stiche], re: [...alt.re], klopfer: [...alt.klopfer],
    hochzeit: alt.hochzeit && { ...alt.hochzeit }, schwein: alt.schwein && { ...alt.schwein },
  };
  if (z.typ === 'klopfen') {
    if (!darfKlopfen(s, z.spieler)) throw new Error('Klopfen nicht möglich');
    s.klopfer.push(z.spieler);
    return s;
  }
  if (s.phase === 'koenige') {
    if (z.typ !== 'koenige') throw new Error('Zuerst entscheiden: hinwerfen oder spielen');
    if (!z.werfen) return zumSolo(s);
    s.phase = 'geworfen';
    return s;
  }
  if (s.phase === 'solo') {
    if (z.typ !== 'solo') throw new Error('Zuerst entscheiden: Solo oder nicht');
    if (z.art) {
      if (!erlaubteSoli(s.regeln).includes(z.art)) throw new Error('Dieses Solo ist nicht vereinbart');
      s.solo = { spieler: s.dran, art: z.art };
      s.re = s.re.map((_, p) => p === s.dran);
      return beginne(s);
    }
    if (s.dran === s.geber) return zurAnsage(s);
    s.dran = (s.dran + 1) % 4;
    return s;
  }
  if (s.phase === 'ansage') {
    if (z.typ !== 'ansage') throw new Error('Zuerst Hochzeit ansagen oder still spielen');
    s.hochzeit = { spieler: s.dran, status: z.hochzeit ? 'offen' : 'still', partner: null };
    return beginne(s);
  }
  if (s.phase !== 'spiel' || z.typ !== 'karte') throw new Error('Zug nicht möglich');
  const hand = s.haende[s.dran];
  const k = hand.find(x => x.id === z.id);
  if (!k) throw new Error('Karte nicht auf der Hand');
  const o = ordnung(s);
  if (!erlaubt(hand, s.stich, o).includes(k)) throw new Error('Bedienpflicht verletzt');
  s.haende[s.dran] = hand.filter(x => x !== k);
  s.stich.push({ p: s.dran, k });
  if (s.schwein && istTrumpfass(k, o) && s.regeln.schweinchen === 'gelegt') s.schwein.offen = true;
  if (s.stich.length < 4) {
    s.dran = (s.dran + 1) % 4;
    return s;
  }
  const sieger = stichsieger(s.stich, o);
  if (s.schwein && s.stich.some(x => istTrumpfass(x.k, o))) s.schwein.offen = true;
  s.stiche.push({ karten: s.stich, sieger });
  s.stich = [];
  s.dran = sieger;
  klaereHochzeit(s);
  if (s.stiche.length === 10) {
    s.phase = 'ende';
    s.ergebnis = abrechnung(s);
  }
  return s;
}

function klaereHochzeit(s) {
  const h = s.hochzeit;
  if (h?.status !== 'offen') return;
  const { karten, sieger } = s.stiche.at(-1);
  const trumpfstich = istTrumpf(karten[0].k);
  if (trumpfstich === (s.regeln.hochzeit === 'trumpf') && sieger !== h.spieler) {
    h.status = 'geklaert';
    h.partner = sieger;
    h.stich = s.stiche.length;
    s.re[sieger] = true;
  } else if (s.stiche.length === 3) {
    h.status = 'allein';
    h.stich = 3;
  }
}

/** Grundpunkte nach den Tabellen im Regelbuch (Stufen plus "gegen die Alten") */
export function grundpunkte(re, kontra, alte = true) {
  const reSiegt = re > 120;
  const verlierer = reSiegt ? kontra : re;
  const posten = [];
  for (const g of [120, 90, 60, 30]) if (verlierer < g) posten.push([`Keine ${g}`, 1]);
  if (verlierer === 0) posten.push(['Schwarz', 1]);
  if (!reSiegt && alte) posten.push(['Gegen die Alten', 1]);
  return { reSiegt, posten, summe: posten.length };
}

export function abrechnung(s) {
  const { re, regeln, stiche } = s;
  const summe = team => stiche.filter(t => re[t.sieger] === team).reduce((n, t) => n + augen(t.karten), 0);
  const reAugen = summe(true), kontraAugen = summe(false);
  const solo = re.filter(Boolean).length === 1;
  // Wer allein spielt (angesagt, still oder ohne Hochzeitspartner), spielt ohne "gegen die Alten", Fuchs und Karlchen
  const g = grundpunkte(reAugen, kontraAugen, !solo);
  const art = s.solo?.art ?? 'normal';
  const posten = g.posten.map(([text, punkte]) => ({ text, punkte }));
  if (solo) posten.push({ text: s.solo ? SOLONAME[art] : 'Solo', punkte: 1 });
  // Klopfen erhöht den Spielwert, egal wer gewinnt. Ein Solospieler klopft automatisch.
  if (an(regeln.klopfen)) {
    const klopfer = s.klopfer ?? [], allein = solo ? re.indexOf(true) : -1;
    for (const p of klopfer) posten.push({ text: 'Geklopft', spieler: p, punkte: 1 });
    if (solo && !klopfer.includes(allein)) posten.push({ text: 'Klopfen, beim Solo automatisch', punkte: 1 });
  }
  // Sonderpunkte zählen für das Team, das sie macht, also gegen den Spielwert, wenn der Verlierer sie holt
  const extra = (text, spieler) =>
    posten.push({ text: `${text} (${re[spieler] ? 'Re' : 'Kontra'})`, punkte: re[spieler] === g.reSiegt ? 1 : -1, von: spieler });
  stiche.forEach((t, i) => {
    if (regeln.doppelkopf && augen(t.karten) >= 40) extra('Doppelkopf', t.sieger);
    if (regeln.fuchs && !s.schwein && !solo)
      for (const x of t.karten)
        if (istTrumpfass(x.k) && re[x.p] !== re[t.sieger]) extra('Fuchs gefangen', t.sieger);
    if (regeln.karlchen && i === 9 && !solo)
      for (const x of t.karten)
        if (x.k.f === 'kreuz' && x.k.w === 'B') {
          if (x.p === t.sieger) extra('Karlchen', t.sieger);
          else if (re[x.p] !== re[t.sieger]) extra('Karlchen gefangen', t.sieger);
        }
  });
  const einfach = posten.reduce((n, p) => n + p.punkte, 0), bock = !!s.bock, wert = einfach * (bock ? 2 : 1);
  const spieler = re.map(r => (r === g.reSiegt ? 1 : -1) * wert * (solo && r ? 3 : 1));
  return { reAugen, kontraAugen, reSiegt: g.reSiegt, solo, posten, einfach, bock, wert, spieler };
}

/**
 * 5.7 Bockrunde: Hat Re nicht gewonnen (auch bei verlorenem Solo und 120:120), zählen die nächsten 4 Spiele doppelt.
 * Während dieser 4 Spiele löst nichts eine neue Bockrunde aus, erst danach wieder.
 * offen: ausstehende Bockspiele vor diesem Spiel, dieses eingeschlossen. Ergebnis: wie viele danach ausstehen.
 */
export function bockDanach(offen, s) {
  if (!an(s.regeln.bock)) return 0;
  if (s.bock) return Math.max(0, offen - 1);
  return s.ergebnis.reSiegt ? 0 : 4;
}

/** Alles, was der Spieler auf diesem Platz wissen darf, und nichts darüber hinaus. */
export function sicht(s, platz) {
  const hz = s.hochzeit;
  const oeffentlich = hz && (hz.status !== 'still' || hz.spieler === platz) ? { ...hz } : null;
  const schwein = s.schwein && (s.schwein.offen || s.schwein.spieler === platz) ? { ...s.schwein } : null;
  const gespielt = [...s.stiche.flatMap(t => t.karten), ...s.stich];
  return {
    platz, regeln: s.regeln, geber: s.geber, dran: s.dran,
    hand: s.haende[platz], stich: s.stich, stiche: s.stiche, gespielt,
    anzahl: s.haende.map(h => h.length),
    hochzeit: oeffentlich,
    klopfer: s.klopfer, darfKlopfen: darfKlopfen(s, platz),
    schwein, solo: s.solo ?? null, o: { art: s.solo?.art ?? 'normal', schwein: !!schwein },
    eigeneAlte: s.haende[platz].filter(istAlte).length + gespielt.filter(x => x.p === platz && istAlte(x.k)).length,
  };
}

/** Bekannte Teams aus Sicht eines Spielers: 're' | 'kontra' | null je Platz */
export function teams(v) {
  const t = [null, null, null, null];
  const h = v.hochzeit;
  if (v.solo) return t.map((_, p) => (p === v.solo.spieler ? 're' : 'kontra'));
  if (h && h.status !== 'still') {
    if (h.status !== 'offen') t.fill('kontra');
    t[h.spieler] = 're';
    if (h.partner !== null) t[h.partner] = 're';
    return t;
  }
  t[v.platz] = v.eigeneAlte ? 're' : 'kontra';
  if (v.eigeneAlte === 2 && !h) return t;   // Hochzeit oder still allein ist noch nicht entschieden
  let bekannt = v.eigeneAlte;
  for (const x of v.gespielt)
    if (istAlte(x.k) && x.p !== v.platz) { t[x.p] = 're'; bekannt++; }
  return bekannt === 2 ? t.map(x => x ?? 'kontra') : t;
}

/** Spielt für alle erkennbar einer allein? Eine stille Hochzeit steht erst fest, wenn einer beide Kreuz-Damen gelegt hat */
export function einerAllein(v) {
  if (v.solo || ['still', 'allein'].includes(v.hochzeit?.status)) return true;
  const alte = v.hochzeit ? [] : v.gespielt.filter(x => istAlte(x.k));
  return alte.length === 2 && alte[0].p === alte[1].p;
}
