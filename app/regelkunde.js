// Lehrgang: ordnet die Texte aus lehrtexte.js auf Bildschirme und gibt ihnen Schaubilder, Stiche und Spickzettel.
// Die Sätze selbst stehen in skript/teil1.md und skript/teil2.md.
import { figurSvg } from './figuren.js';
import { TIER, farbsymbol, karteSvg } from './karten.js';
import { TEXTE } from './lehrtexte.js';

const zerlegt = t => { const [f, w] = t.split('-'); return { f, w }; };
const karte = (t, kl = '', unter = '') => `<div class="k ${kl}">${karteSvg(zerlegt(t))}${unter === '' ? '' : `<b>${unter}</b>`}</div>`;
const folge = (...ks) => ks.map(k => karte(k)).join('<em>›</em>');      // von hoch nach niedrig
const reihe = (...ks) => ks.map(k => karte(k)).join('');
const ruecken = '<svg viewBox="0 0 100 150" aria-hidden="true"><rect x="1.500" y="1.500" width="97" height="147" rx="9" fill="#fffdf8" stroke="#cdbdb4" stroke-width="2"/><rect x="9" y="9" width="82" height="132" rx="5" fill="#2f5f9e"/><path d="M50 30l22 45-22 45-22-45z" fill="none" stroke="#dbe7f5" stroke-width="5"/></svg>';
const FARBEN = [['kreuz', 'Kreuz'], ['pik', 'Pik'], ['herz', 'Herz'], ['karo', 'Karo']], WERTE = ['A', '10', 'K', 'D', 'B'];
const alleKarten = kl => `<div class="alle">${FARBEN.map(([f]) => WERTE.map(w => karte(`${f}-${w}`, kl(f, w))).join('')).join('')}</div>`;
const NAMEN = ['Du', 'Hinnerk', 'Wiebke', 'Frauke'];
/** "Karo-König" wird zu "karo-K" */
export const kuerzel = name => { const [f, w] = name.split('-'); return `${f.toLowerCase()}-${w === '10' ? '10' : w[0]}`; };

/** Die beiden Teile des Lehrgangs mit ihren Probespielen (Nummern aus uebung.js, Buchstaben aus dem Skript) */
export const TEILE = {
  1: { name: 'Grundlagen', spiele: { P: 1, Z: 2, D: 3 }, nach: { 17: ['P'], 22: ['Z'], 27: ['D'] } },
  2: { name: 'Schweinchen, Hochzeit und Soli', spiele: { H: 4, S: 5, K: 6 }, nach: { 6: ['H'], 14: ['S', 'K'] } },
};

// Was bei einer Frage schon auf dem Tisch liegt: [Spieler, Karte] in der Reihenfolge, in der gelegt wurde
const LIEGT = {
  1: {
    '15.1': [[3, 'pik-B']], '15.2': [[3, 'kreuz-A']], '15.3': [[2, 'pik-A'], [3, 'pik-K']], '15.4': [[2, 'karo-K'], [3, 'herz-B']],
    '15.5': [[1, 'herz-A'], [2, 'herz-K'], [3, 'herz-10']], '15.6': [[1, 'kreuz-A'], [2, 'kreuz-10'], [3, 'karo-B']],
    '15.7': [[2, 'herz-A'], [3, 'herz-K']], '15.8': [[1, 'karo-B'], [2, 'pik-B'], [3, 'karo-D']],
    '17.1': [[1, 'kreuz-A'], [2, 'kreuz-10'], [3, 'kreuz-K']], '17.3': [[3, 'pik-B']],
    '18.4': [[0, 'karo-B'], [1, 'herz-B'], [2, 'pik-B'], [3, 'kreuz-D']],
    '24.1': [[0, 'kreuz-D'], [1, 'karo-A'], [2, 'herz-B'], [3, 'karo-K']], '24.2': [[1, 'pik-D'], [2, 'karo-B'], [3, 'herz-D'], [0, 'karo-A']],
    '25.1': [[2, 'karo-B'], [3, 'herz-A'], [0, 'kreuz-B'], [1, 'pik-B']], '25.2': [[0, 'kreuz-B'], [1, 'pik-B'], [2, 'karo-D'], [3, 'herz-K']],
  },
  2: {
    '2.3': [[3, 'karo-A']],
    '4.1': [[0, 'kreuz-A'], [1, 'kreuz-K'], [2, 'kreuz-10'], [3, 'kreuz-K']], '4.2': [[0, 'pik-K'], [1, 'pik-10'], [2, 'pik-A'], [3, 'pik-K']],
    '4.3': [[0, 'karo-B'], [1, 'herz-B'], [2, 'karo-10'], [3, 'karo-D']], '6.2': [[3, 'kreuz-D'], [3, 'kreuz-D']],
    '9.3': [[1, 'pik-B'], [2, 'pik-10'], [3, 'pik-A']],
  },
};
// Karten auf der Hand, die zu einer Frage gehören
const HAND = {
  1: {
    '17.3': ['herz-A', 'kreuz-10', 'pik-K'],
    '18.1': ['karo-10', 'kreuz-D', 'herz-D', 'pik-B', 'karo-B', 'karo-K', 'kreuz-A', 'pik-10', 'pik-K', 'herz-K'],
    '18.2': ['karo-10', 'pik-D', 'pik-D', 'herz-D', 'kreuz-B', 'karo-A', 'kreuz-A', 'kreuz-K', 'pik-A', 'herz-10'],
    20: ['herz-A', 'herz-10', 'herz-K', 'herz-10'],
  },
  2: {
    '2.2': ['karo-10', 'kreuz-D', 'herz-D', 'pik-B', 'karo-A', 'karo-K', 'kreuz-A', 'pik-10', 'pik-K', 'herz-K'],
    '6.1': ['kreuz-D', 'kreuz-D', 'herz-B', 'karo-K', 'kreuz-A', 'kreuz-K', 'pik-10', 'pik-K', 'herz-10', 'herz-K'],
    '14.1': ['kreuz-D', 'kreuz-D', 'pik-D', 'herz-D', 'herz-A', 'herz-A', 'herz-10', 'kreuz-A', 'pik-A', 'karo-K'],
    '14.2': ['pik-D', 'karo-D', 'pik-B', 'karo-K', 'kreuz-10', 'kreuz-K', 'pik-10', 'pik-K', 'herz-10', 'herz-K'],
  },
};
// Welche Trümpfe bei einer Frage gelten, wenn es nicht die normalen sind
export const TRUMPF = { 2: { 9: 'damen', 10: 'buben', 11: 'grand', 12: 'fleischlos', '13.1': 'kreuz', '13.2': 'herz' } };
// Was auf dem Spickzettel zu einer Frage steht. Ohne Eintrag: die Rangfolge der Karten
const SPICK = { 1: { 18: 'partei', 20: 'werte', 21: 'gewinn', 22: 'stufen', 24: 'extra', 25: 'extra', 26: 'werte', 27: 'klopfen' }, 2: { 2: 'schweinchen', 4: 'hochzeit', 6: 'hochzeit', 7: 'solo', 8: 'dreifach', 14: 'faustregel' } };
const zu = (liste, teil, f, seite) => liste[teil]?.[f] ?? liste[teil]?.[seite];

// Lange Listen im Text ersetzt die App durch ein Bild der Karten
const kurz = t => t.replace(/^Das sind deine Karten: .+?\. /, 'Das sind deine Karten. ').replace(/^Diesmal hast du Karo-10.+?\. /, 'Diesmal hast du diese Karten. ');

/** Bilder je Seite. Mehrere Einträge heißen: Die Seite läuft über mehrere Bildschirme. t: welche Absätze dort stehen */
const bilder = (figur, x) => {
  const wer = p => `${p ? TIER[p] : figurSvg(figur)}<b>${NAMEN[p]}</b>`;
  const platz = (p, ort) => `<div class="${ort} platz">${wer(p)}<span>${p ? ruecken.repeat(3) : ['karo-10', 'herz-D', 'pik-A'].map(k => karteSvg(zerlegt(k))).join('')}</span></div>`;
  const kopf = (p, partei, dame) => `<div class="kopf ${partei}">${wer(p)}${dame ? karte('kreuz-D') : ''}<i>${partei === 're' ? 'Re' : 'Kontra'}</i></div>`;
  const tafel = (t, kl = '') => `<div class="tafel ${kl}">${t}</div>`;
  const leiter = (titel, ...rs) => `<p><b>${titel}</b></p>${rs.map((r, i) => `<div>${folge(...r)}${i < rs.length - 1 ? '<em>›</em>' : ''}</div>`).join('')}`;
  const alle = w => FARBEN.map(([f]) => `${f}-${w}`);
  const viertel = (ks, sieg) => `<div class="stich">${ks.map(([p, k], i) => karte(k, i === sieg ? 'sieg' : '', NAMEN[p])).join('')}</div>`;
  const wert = ks => `<div class="werte">${ks.map(([k, n]) => karte(k, '', n)).join('')}</div>`;
  const bed = (liegt, ...hand) => tafel(`<div class="bed"><span>Ausgespielt</span>${karte(liegt)}</div><div class="bed"><span>Deine Karten</span>${hand.map(([k, geht]) => karte(k, geht ? 'sieg' : 'aus')).join('')}</div>`);
  const allein = tafel(`${kopf(0, 're')}<em>gegen</em>${[1, 2, 3].map(p => kopf(p, 'kontra')).join('')}`, 'allein');
  const stufen = (x.tabelle ?? []).slice(1);
  return {
    1: {
      1: tafel(`${platz(2, 'oben')}${platz(1, 'links')}${platz(3, 'rechts')}${platz(0, 'unten')}`, 'tisch'),
      2: tafel(FARBEN.map(([f, n]) => `<div>${farbsymbol(f)}<b>${n}</b></div>`).join(''), 'zeichen'),
      3: tafel(`<div class="werte namen">${[['A', 'Ass'], ['10', '10'], ['K', 'König'], ['D', 'Dame'], ['B', 'Bube']].map(([w, n]) => karte(`herz-${w}`, '', n)).join('')}</div>`),
      4: tafel(`${alleKarten(() => '')}<p class="mal">Jede Karte gibt es <b>zweimal</b>.</p>`),
      5: tafel(`<div class="oben">${karte('pik-10', '', '2')}</div><div class="links">${karte('pik-K', '', '1')}</div><div class="mitte">↻</div><div class="rechts">${karte('pik-A', '', '3')}</div><div class="unten">${karte('pik-K', '', '4')}</div>`, 'kreis'),
      6: tafel(`<div class="vierer gross">${['pik-K', 'pik-10', 'pik-A', 'pik-K'].map((k, i) => karte(k, i === 2 ? 'sieg' : '')).join('')}</div>`),
      7: tafel(`${alleKarten((f, w) => (f === 'karo' || 'DB'.includes(w) ? 'gold' : ''))}<p class="mal"><b class="gelb">Gelber Rand:</b> Trumpf</p>`),
      8: tafel(`<div><b>1</b>${folge('karo-10')}<span>Karo-10, der höchste Trumpf</span></div><div><b>2</b>${folge(...alle('D'))}<span>alle Damen</span></div><div><b>3</b>${folge(...alle('B'))}<span>alle Buben</span></div><div><b>4</b>${folge('karo-A', 'karo-K')}<span>Karo-Ass, Karo-König</span></div>`, 'leiter'),
      9: tafel(['kreuz', 'pik', 'herz'].map(f => `<div><span>${farbsymbol(f)}</span>${karte(`${f}-A`)}<em>›</em>${karte(`${f}-10`)}<em>›</em>${karte(`${f}-K`)}</div>`).join(''), 'fehl'),
      11: [{ t: [0], bild: tafel(`<div class="vierer gross zwei">${reihe('herz-A', 'herz-A')}</div>`) }, { t: [1], bild: tafel(viertel([[2, 'herz-A'], [3, 'herz-K'], [0, 'herz-A'], [1, 'herz-10']], 0)) }],
      12: [{ t: [0], bild: tafel(`<div class="bed eins"><span>Ausgespielt</span>${karte('kreuz-A')}</div><div class="bed"><span>Deine Karten</span>${reihe('karo-10', 'kreuz-K', 'pik-A', 'herz-10')}<em class="gross">?</em></div>`) },
        { t: [1], bild: tafel(`<p><b>Ausgespielt</b><b>Bedienen mit</b></p>${[['karo-B', ['kreuz-D', 'herz-B', 'karo-A'], 'Trumpf'], ['kreuz-A', ['kreuz-10', 'kreuz-K'], 'Kreuz'], ['pik-A', ['pik-10', 'pik-K'], 'Pik'], ['herz-A', ['herz-10', 'herz-K'], 'Herz']].map(([a, b, n]) => `<div>${karte(a)}<em>›</em>${reihe(...b)}<b>${n}</b></div>`).join('')}`, 'bediene') }],
      13: bed('herz-B', ['karo-10', 1], ['kreuz-D', 1], ['karo-K', 1], ['herz-A', 0], ['pik-K', 0]),
      14: bed('pik-A', ['pik-D', 0], ['karo-B', 0], ['kreuz-A', 0], ['pik-10', 1], ['pik-K', 1]),
      16: [{ t: [0, 1], bild: tafel(viertel([[2, 'pik-A'], [3, 'pik-K']]), 'halb') }, { t: [2], bild: tafel(`<div class="wege"><span><b>Abstechen</b>${karte('karo-B')}${x.bild?.Abstechen}</span><span><b>Abwerfen</b>${karte('herz-K')}${x.bild?.Abwerfen}</span></div>`) }],
      18: tafel(`<div>${kopf(0, 're', true)}${kopf(2, 're', true)}</div><em>gegen</em><div>${kopf(1, 'kontra')}${kopf(3, 'kontra')}</div>`, 'paare'),
      19: [{ t: [0], bild: tafel(wert([['pik-A', 11], ['pik-10', 10], ['pik-K', 4], ['pik-D', 3], ['pik-B', 2]])) }, { t: [1, 2], bild: tafel(`<div class="vierer gross">${[['pik-A', 11], ['pik-10', 10], ['pik-K', 4], ['pik-K', 4]].map(([k, n]) => karte(k, '', n)).join('')}</div>`, 'summe') }],
      21: tafel('<div class="waage"><span>Re braucht<b>mindestens 121</b></span><span>Kontra braucht<b>mindestens 120</b></span></div>'),
      22: [{ t: [0] }, { t: [1, 2], bild: tafel(`<div class="stufenbild">${stufen.map(([s, v, p], i) => `<div style="--n:${i + 1}"><b>${parseInt(p)}</b><span><strong>${s}</strong></span></div>`).join('')}</div>`) }, { t: [3, 4], bild: tafel(`${[2, 3].map(p => `<div>${wer(p)}<strong>+1</strong></div>`).join('')}${[0, 1].map(p => `<div>${wer(p)}<strong class="minus">−1</strong></div>`).join('')}`, 'dreifach') }],
      23: tafel(`${karte('karo-A')}${karte('kreuz-B')}<strong>40+</strong>`, 'drilling'),
      24: [{ t: [0], bild: tafel(`${figurSvg('fuchs')}${karte('karo-A')}`, 'drilling') }, { t: [1], bild: tafel(viertel([[1, 'kreuz-A'], [2, 'kreuz-10'], [3, 'kreuz-K'], [0, 'karo-A']], 3)) }],
      25: tafel(karte('kreuz-B'), 'drilling'),
      26: tafel(`<div class="vierer gross">${[['kreuz-A', 11], ['kreuz-10', 10], ['kreuz-10', 10], ['karo-A', 11]].map(([k, n]) => karte(k, '', n)).join('')}</div><p class="mal"><b>42 Punkte</b></p>`, 'summe'),
      27: '',
    },
    2: {
      1: tafel(`<div>${reihe('karo-A', 'karo-A')}<em>›</em>${reihe('karo-10')}<em>›</em></div><div>${folge(...alle('D'))}<em>›</em></div><div>${folge(...alle('B'))}<em>›</em></div><div>${reihe('karo-K')}</div>`, 'leiter solo'),
      2: tafel(viertel([[1, 'pik-B'], [2, 'herz-D'], [3, 'karo-A'], [0, 'herz-B']], 2)),
      3: tafel(`<div class="braut">${kopf(0, 're')}${karte('kreuz-D')}${karte('kreuz-D')}</div>`, 'paare'),
      4: [{ t: [0], bild: tafel(`<p><b>Wer wird Partner?</b></p><div class="drei">${[1, 2, 3].map(p => `<div class="kopf">${wer(p)}<i class="frag">?</i></div>`).join('')}</div>`, 'paare') }, { t: [1], bild: tafel(viertel([[0, 'pik-K'], [1, 'pik-10'], [2, 'pik-A'], [3, 'pik-K']], 2)) }],
      5: allein,
      6: tafel(`<div class="bed eins"><span>Du hast</span>${reihe('kreuz-D', 'kreuz-D')}<span>und sagst nichts.</span></div>`),
      7: allein,
      8: tafel(`<div>${wer(0)}<strong>+12</strong></div>${[1, 2, 3].map(p => `<div>${wer(p)}<strong class="minus">−4</strong></div>`).join('')}`, 'dreifach'),
      9: tafel(leiter('Trumpf', alle('D')) + leiter('Fehlfarbe, zum Beispiel Karo', ['karo-A', 'karo-10', 'karo-K', 'karo-B']), 'leiter solo'),
      10: tafel(leiter('Trumpf', alle('B')) + leiter('Fehlfarbe, zum Beispiel Karo', ['karo-A', 'karo-10', 'karo-K', 'karo-D']), 'leiter solo'),
      11: tafel(leiter('Trumpf', alle('D'), alle('B')) + leiter('Fehlfarbe, zum Beispiel Karo', ['karo-A', 'karo-10', 'karo-K']), 'leiter solo'),
      12: tafel('<p><b>Trumpf</b></p><div class="nix">Keiner</div>' + leiter('In jeder Farbe, zum Beispiel Karo', ['karo-A', 'karo-10', 'karo-K', 'karo-D', 'karo-B']), 'leiter solo'),
      13: [{ t: [0, 1], bild: tafel(leiter('Trümpfe beim Kreuz-Solo', ['kreuz-10', ...alle('D')], [...alle('B'), 'kreuz-A'], ['kreuz-K']), 'leiter solo') }, { t: [2], bild: tafel(`<p><b>Schweinchen beim Kreuz-Solo</b></p><div>${reihe('kreuz-A', 'kreuz-A')}<em>›</em>${reihe('kreuz-10')}</div>`, 'leiter solo') }],
      14: tafel(stufen.map(([s, r]) => `<div><strong>${r.match(/\d/)[0]}</strong><p><b>${s}</b>${r}</p></div>`).join(''), 'extras regeln'),
    },
  };
};

const zwischenspeicher = {};
/** Alle Bildschirme eines Teils: { seite, titel, bild, text } und dazu frage, spiel oder abschluss */
export function bildschirme(teil, figur) {
  if (zwischenspeicher[teil + figur]) return zwischenspeicher[teil + figur];
  const { seiten, spiele, abschluss } = TEXTE[teil], liste = [];
  for (const x of seiten) {
    const text = teil === 1 && x.nr === 11 ? x.text[0].split(/ (?=Ein Beispiel:)/) : x.text;
    const b = bilder(figur, x)[teil][x.nr], teile = Array.isArray(b) ? b : [{ t: text.map((_, i) => i), bild: typeof b === 'string' ? b : '' }];
    if (x.vor) liste.push({ seite: x.nr, thema: x.titel, titel: x.vor.titel, bild: '', text: x.vor.text });
    if (text.length) for (const s of teile) liste.push({ seite: x.nr, titel: x.titel, bild: s.bild ?? '', text: s.t.map(i => text[i]) });
    x.fragen.forEach((f, i) => liste.push({
      seite: x.nr, thema: x.titel, titel: f.titel || x.titel, text: [kurz(f.text)], nr: i + 1, von: x.fragen.length,
      frage: {
        nr: f.nr, art: f.art, zeilen: f.zeilen.map(z => ({ ...z, karten: (f.art === 'stich' ? z.karte : f.art === 'karte' || /^\S+-(Ass|10),/.test(z.name) ? z.name : '').split(', ').filter(Boolean).map(kuerzel) })), fertig: f.fertig,
        liegt: zu(LIEGT, teil, f.nr), hand: zu(HAND, teil, f.nr), trumpf: zu(TRUMPF, teil, f.nr, x.nr) ?? 'normal', spick: zu(SPICK, teil, x.nr) ?? 'rang',
      },
    }));
    for (const s of TEILE[teil].nach[x.nr] ?? []) liste.push({ seite: x.nr, titel: spiele[s].titel, bild: '', text: spiele[s].ueberleitung, spiel: TEILE[teil].spiele[s] });
  }
  liste.push({ seite: seiten.length, titel: abschluss.titel, bild: '', text: abschluss.text, abschluss: true });
  return zwischenspeicher[teil + figur] = liste;
}
export { NAMEN as LEHRNAMEN };
