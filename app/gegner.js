// Drei Stufen für die Computergegner. Alle sehen nur sicht(), also nie fremde Karten; sie denken nur unterschiedlich gründlich.
import { bewerte, schone, soloWahl, waehle, willKlopfen } from './bots.js';
import { berate, blattProbe } from './berater.js';
import { istTrumpf } from './engine.js';

export const STUFEN = {
  leicht: { name: 'Leicht', text: 'Deine Mitspieler machen noch Fehler und spielen keine Soli.' },
  mittel: { name: 'Mittel', text: 'Deine Mitspieler haben schon Erfahrung und machen weniger Fehler.' },
  schwer: { name: 'Schwer', text: 'Deine Mitspieler zählen alle Karten mit und denken voraus.' },
};
const STREUUNG = 18;    // wie weit sich "leicht" beim Einschätzen einer Karte vertut (in Augen)

export function gegnerKarte(v, stufe, zufall = Math.random) {
  if (stufe === 'schwer') return berate(v, { runden: 32, zufall }).k;
  if (stufe !== 'leicht') return waehle(v);
  // Glockenförmiger Irrtum: meist klein, manchmal grob
  const irrtum = () => (zufall() + zufall() + zufall() - 1.5) * 2 * STREUUNG;
  return schone(v, bewerte(v)).map(x => ({ k: x.k, n: x.n + irrtum() })).sort((a, b) => b.n - a.n)[0].k;
}
export const gegnerSolo = (v, stufe, zufall) => (stufe === 'leicht' ? null : soloWahl(v, zufall));
/** Beide Kreuz-Damen: Hochzeit ansagen (true) oder still allein spielen? Still spielt nur "schwer", nur mit sehr guten Karten und auch dann nicht immer */
export function gegnerAnsage(v, stufe, zufall = Math.random) {
  if (stufe !== 'schwer' || v.hand.filter(k => istTrumpf(k)).length < 7 || zufall() >= 0.7) return true;
  const still = blattProbe(v, 'still', 60, zufall);
  return still.siege < 42 || still.punkte <= blattProbe(v, 'normal', 60, zufall).punkte;
}
export const gegnerKlopft = v => willKlopfen(v);
