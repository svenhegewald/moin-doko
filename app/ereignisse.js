// Besondere Stiche für die Einblendung am Tisch. Nutzt nur sicht() und teams():
// Solange unklar ist, wer mit wem spielt, wird ein Fuchs nicht als gefangen gemeldet.
import { augen, einerAllein, istTrumpfass, teams } from './engine.js';

/** Alle bisherigen Ereignisse aus Sicht eines Spielers: { id, art, von, text } */
export function ereignisse(v, namen) {
  const liste = [], r = v.regeln, t = teams(v), ich = v.platz;
  const allein = einerAllein(v);
  // Auf Schwer kann ein Gegner mit einer gezeigten Kreuz-Dame auch die zweite haben. Dann zählt der Fuchs nicht, also noch nichts versprechen
  const ungewiss = v.stufe === 'schwer' && !v.hochzeit && !allein && t[ich] === 'kontra' && t.includes(null);
  const punkt = von => (!t[ich] || !t[von] ? '' : t[von] !== t[ich] ? ' Sonderpunkt für die Gegner.' : allein && t[ich] === 're' ? ' Sonderpunkt für dich.' : ' Sonderpunkt für euch.');
  const wer = p => (p === ich ? 'Du' : namen[p]), wessen = p => (p === ich ? 'deinen' : `${namen[p]}s`);
  const neu = (id, art, von, text) => liste.push({ id, art, von, text: text + (art === 'fuchsOffen' || art === 'fuchs' && ungewiss ? '' : punkt(von)) });
  v.stiche.forEach(({ karten, sieger }, i) => {
    const n = augen(karten), hat = (a, b) => (sieger === ich ? a : b);
    if (r.doppelkopf && n >= 40) neu(`doppelkopf-${i}`, 'doppelkopf', sieger, `${wer(sieger)} ${hat('bekommst', 'bekommt')} ${n} Punkte in einem Stich.`);
    if (r.fuchs && !v.schwein && !allein)
      karten.forEach(({ p, k }) => {
        if (!istTrumpfass(k) || p === sieger) return;
        if (!t[p] || !t[sieger]) neu(`offen-${k.id}`, 'fuchsOffen', sieger, `${wer(sieger)} ${hat('bekommst', 'bekommt')} ${wessen(p)} Fuchs. Ob ${sieger === ich || p === ich ? 'ihr zusammenspielt' : 'die beiden zusammenspielen'}, stellt sich noch heraus.`);
        else if (t[p] !== t[sieger]) neu(`fuchs-${k.id}`, 'fuchs', sieger, `${wer(sieger)} ${hat('fängst', 'fängt')} ${wessen(p)} Fuchs.`);
      });
    if (r.karlchen && i === 9 && !allein)
      karten.forEach(({ p, k }) => {
        if (k.f !== 'kreuz' || k.w !== 'B') return;
        if (p === sieger) neu(`karlchen-${k.id}`, 'karlchen', sieger, `${wer(sieger)} ${hat('machst', 'macht')} den letzten Stich mit dem Kreuz-Buben.`);
        else if (t[p] !== t[sieger]) neu(`karlchen-${k.id}`, 'karlchenGefangen', sieger, `${wer(sieger)} ${hat('fängst', 'fängt')} ${wessen(p)} Kreuz-Buben im letzten Stich.`);
      });
  });
  return liste;
}
