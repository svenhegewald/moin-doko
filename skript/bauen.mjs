// Macht aus den beiden Skripten die Textdatei app/lehrtexte.js.
// Aufruf: node skript/bauen.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const ort = new URL('.', import.meta.url).pathname;
const fett = t => t.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\\([*_|[\]])/g, '$1').trim();
const zellen = z => z.replace(/^\||\|$/g, '').split('|').map(x => fett(x));

function lies(datei) {
  const bloecke = [];
  let tab = null;
  for (const z of readFileSync(ort + datei, 'utf8').split('\n')) {
    if (z.startsWith('|')) { if (!tab) bloecke.push(tab = { tabelle: [] }); if (!/^\|[\s|:-]+$/.test(z)) tab.tabelle.push(zellen(z)); continue; }
    tab = null;
    if (z.trim()) bloecke.push({ text: z.trim() });
  }
  const teil = { seiten: [], spiele: {}, abschluss: null };
  let seite = null, frage = null, spiel = null, ankuendigung = null, vor = null;
  const alles = { teil, ankuendigung: [] };
  for (const b of bloecke) {
    const kopf = b.text?.match(/^(?:(\d+)\. )?#{2,3} (?:(\d+)\. )?(.+)$/);
    if (kopf) {
      const nr = kopf[1] ?? kopf[2], titel = kopf[3].replace(/ \((?:Frage|\d+ Fragen)\)$/, '').trim();
      frage = spiel = seite = null; ankuendigung = /^0\.1 /.test(titel);
      if (ankuendigung) alles.ankuendigung.push(titel.slice(4));
      if (/^Überleitung: /.test(titel)) vor = seite = { titel: titel.replace(/^Überleitung: /, ''), text: [], bild: {}, fragen: [] };   // steht vor der nächsten Seite
      else if (nr) teil.seiten.push(seite = { nr: +nr, titel, text: [], bild: {}, fragen: [], ...(vor && { vor }) }), vor = null;
      else if (/Probespiel/.test(titel)) spiel = { titel: titel.replace(/^Probespiel (?=\S)/, m => m), ueberleitung: [], schritte: [] };
      else if (/^Abschluss/.test(titel)) teil.abschluss = seite = { titel: titel.replace(/^Abschluss: /, ''), text: [], bild: {}, fragen: [] };
      continue;
    }
    if (ankuendigung && b.text) { if (!/^Knöpfe/.test(b.text)) alles.ankuendigung.push(fett(b.text)); continue; }
    if (spiel) {
      if (b.tabelle) { spiel.schritte = b.tabelle.slice(1); teil.spiele[spiel.schritte[0][0][0]] = spiel; }
      else if (!/^(Kommt nach|\*\*Überleitung|Knöpfe)/.test(b.text)) spiel.ueberleitung.push(fett(b.text));
      continue;
    }
    if (!seite) continue;
    if (b.tabelle) {
      const [k, ...zeilen] = b.tabelle;
      if (!frage && k[0] === 'Antwort') seite.fragen.push(frage = { nr: String(seite.nr), titel: '', text: seite.text.pop() });
      if (!frage) { seite.tabelle = b.tabelle; continue; }
      frage.art = { Wer: 'stich', Karte: 'karte', Antwort: 'antwort' }[k[0]];
      const fertig = zeilen.findIndex(z => /gefunden sind$/.test(z[0]));
      if (fertig >= 0) frage.fertig = zeilen.splice(fertig, 1)[0][1];
      frage.zeilen = zeilen.map(z => ({ name: z[0].replace(' (richtig)', ''), ...(frage.art === 'stich' ? { karte: z[1] } : {}), text: z.at(-1), ...(/\(richtig\)/.test(z.join()) ? { richtig: true } : {}) }));
      continue;
    }
    const f = b.text.match(/^\*\*Frage ([\d.]+)(?:: (.+))?\*\*$/);
    if (f) { seite.fragen.push(frage = { nr: f[1], titel: f[2] ?? '', text: '' }); continue; }
    if (/^Kn(opf|öpfe)/.test(b.text)) continue;
    const bild = b.text.match(/^Im Bild, (.+?): (.+)$/);
    if (bild) { seite.bild[bild[1]] = bild[2]; continue; }
    if (/^Im Bild/.test(b.text)) continue;
    if (frage) frage.text += (frage.text ? ' ' : '') + fett(b.text); else seite.text.push(fett(b.text));
  }
  return alles;
}
const a = lies('teil1.md'), b = lies('teil2.md');
writeFileSync(ort + '../app/lehrtexte.js', `// Erzeugt von skript/bauen.mjs aus skript/teil1.md und skript/teil2.md. Bitte dort ändern, nicht hier.
export const ANKUENDIGUNG = ${JSON.stringify(a.ankuendigung, null, 1)};
export const TEXTE = ${JSON.stringify({ 1: a.teil, 2: b.teil }, null, 1)};\n`);
for (const [n, t] of [[1, a.teil], [2, b.teil]]) console.log(`Teil ${n}: ${t.seiten.length} Seiten, ${t.seiten.flatMap(s => s.fragen).length} Fragen, Spiele ${Object.keys(t.spiele)}, Abschluss ${t.abschluss?.titel}`);
