// Oberfläche: zeigt den Zustand der Engine und reicht Züge weiter.
import { AUGEN, FARBEN, FARBNAME, SOLI, SOLONAME, STANDARDREGELN, TRUMPFFOLGE, augen, bockDanach, darfKlopfen, erlaubt, erlaubteSoli, istTrumpf, istTrumpfass, kartenname, klasse, neuesSpiel, sicht, sortiere, teams, zug } from './engine.js';
import { willWerfen } from './bots.js';
import { STUFEN, gegnerAnsage, gegnerKarte, gegnerKlopft, gegnerSolo } from './gegner.js';
import { hochzeitTipp, koenigeTipp, soloTipp, soloUrteil, tippMitGrund } from './tipp.js';
import { FIGUREN, bockSvg, figurSvg } from './figuren.js';
import { ereignisse } from './ereignisse.js';
import { ausZettel, eintragen, leer } from './statistik.js';
import { SPIELE, einwand, naechste, uebungsspiel } from './uebung.js';
import { LEHRNAMEN, TEILE, bildschirme } from './regelkunde.js';
import { ANKUENDIGUNG } from './lehrtexte.js';
import { TIER, farbsymbol, faecher, karteSvg, kueste, runde } from './karten.js';

const $ = id => document.getElementById(id);
const NAMEN = ['Du', 'Hinnerk', 'Wiebke', 'Frauke'];
const TEMPO = { langsam: [1300, 2600], normal: [750, 1700], schnell: [300, 900] };
const SPEICHER = 'doppelkopf-1';

let app = { regeln: { ...STANDARDREGELN }, tempo: 'normal', stufe: '', geloest: [], schrift: 1, zettel: [], spiel: null, bock: 0, profil: { name: '', figur: '' }, statistik: leer(), gelernt: [], schule: {}, lehrgang: 4 };
let halt = null;      // gerade beendeter Stich, der noch liegen bleibt
let vorschlag = null; // Solo aus dem letzten Tipp
let urteile = {};     // schon berechnete Solo-Urteile für dieses Blatt
let tipp = null, hinweis = '', ereignis = '', uhr = 0;

// Übungsspiel: Solange es läuft, liegt der echte Spielstand unberührt in "echt"
let echt = null, lektion = 0, kurs = 1, hilfe = false, seite = [1, 0], getippt = [], spickt = false;

const vz = n => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0');
const esc = t => t.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
// Name für Tabellen und Listen. In ganzen Sätzen bleibt es beim "Du".
const nenn = p => (p === 0 ? esc(app.profil.name) || 'Du' : NAMEN[p]);
const sichern = () => { if (echt) return; try { localStorage.setItem(SPEICHER, JSON.stringify(app)); } catch { /* ohne Speicher spielbar */ } };

function geben(geber) {
  vorschlag = null; urteile = {};
  if (!app.regeln.bock) app.bock = 0;
  app.spiel = neuesSpiel({ geber, regeln: app.regeln, bock: app.bock > 0 });
  halt = null; tipp = null; hinweis = ''; ereignis = '';
  blendeAus();
  if (app.spiel.schwein?.offen) ereignis = sauText(app.spiel.schwein.spieler);
  weiter();
}

// Startbildschirm. Solange er offen ist, steht das Spiel still.
const amStart = () => document.body.classList.contains('start');
function zumStart() {
  uebungEnde();
  blendeAus();
  clearTimeout(uhr);
  document.body.classList.add('start');
  maleStart();
}
function zumTisch() { document.body.classList.remove('start'); }
const vorbei = () => app.spiel?.phase === 'ende' && !halt;
function maleStart() {
  const n = app.zettel.length, p = summen()[0], s = app.spiel;
  const punkte = `${vz(p)} ${Math.abs(p) === 1 ? 'Punkt' : 'Punkten'}`;   // "du stehst bei 5 Punkten"
  $('b-los').textContent = !s ? 'Spielen' : vorbei() ? 'Nächstes Spiel' : 'Weiterspielen';
  $('b-profil').querySelector('i').innerHTML = figurSvg(app.profil.figur);
  $('p-name').textContent = app.profil.name ? `Moin ${app.profil.name}!` : 'Wie heißt du?';
  $('stand').textContent = !s ? 'Hinnerk, Wiebke und Frauke sitzen schon am Tisch.'
    : n ? `${n === 1 ? 'Ein Spiel' : `${n} Spiele`} gespielt, du stehst bei ${punkte}.` : 'Euer erstes Spiel läuft.';
  $('b-neu').hidden = $('b-zettel').hidden = !s;
}
function neueRunde() {
  app.zettel = [];
  app.bock = 0;
  zumTisch();
  geben(Math.floor(Math.random() * 4));
}

const sauText = p => (p === 0 ? 'Du hast Schweinchen! ' : `${NAMEN[p]} hat Schweinchen! `);

// Kurze Einblendung für Fuchs, Karlchen und Doppelkopf
const BANNER = {
  fuchs: ['Fuchs gefangen!', () => figurSvg('fuchs')],
  fuchsOffen: ['Fuchs im Stich', () => figurSvg('fuchs')],
  karlchen: ['Karlchen!', () => karteSvg({ f: 'kreuz', w: 'B' })],
  karlchenGefangen: ['Karlchen gefangen!', () => karteSvg({ f: 'kreuz', w: 'B' })],
  doppelkopf: ['Doppelkopf!', () => '<b>40+</b>'],
  bock: ['Bockrunde!', bockSvg],
};
let bannerUhr = 0, bannerBis = 0;
function blendeEin(liste) {
  const dauer = 2600 + 900 * (liste.length - 1);
  $('banner').innerHTML = liste.map(e => `<div class="${e.art}"><i>${BANNER[e.art][1]()}</i><span><b>${BANNER[e.art][0]}</b>${e.text}</span></div>`).join('');
  clearTimeout(bannerUhr);
  bannerBis = Date.now() + dauer;
  bannerUhr = setTimeout(blendeAus, dauer);
}
function blendeAus() { clearTimeout(bannerUhr); bannerBis = 0; $('banner').innerHTML = ''; }

function ziehe(z) {
  const vorher = app.spiel.stiche.length, sau = app.spiel.schwein?.offen;
  const bekannt = new Set(ereignisse(sicht(app.spiel, 0), NAMEN).map(e => e.id));
  app.spiel = zug(app.spiel, z);
  if (z.typ !== 'klopfen') { tipp = null; hinweis = ''; }   // ein Tipp bleibt stehen, wenn nur jemand klopft
  const s = app.spiel;
  if (s.stiche.length > vorher) { halt = s.stiche.at(-1); ereignis = ''; }
  const besonders = ereignisse({ ...sicht(s, 0), stufe: echt ? undefined : app.stufe }, NAMEN).filter(e => !bekannt.has(e.id));
  if (z.typ === 'klopfen') ereignis = z.spieler === 0 ? 'Du hast geklopft. ' : `${NAMEN[z.spieler]} klopft. `;
  if (z.typ === 'solo' && z.art) ereignis = s.solo.spieler === 0 ? `Du spielst ein ${SOLONAME[z.art]}. ` : `${NAMEN[s.solo.spieler]} spielt ein ${SOLONAME[z.art]}. `;
  if (s.schwein?.offen && !sau) ereignis += sauText(s.schwein.spieler);
  if (s.phase === 'ende') {
    app.zettel.push({ spieler: s.ergebnis.spieler, wert: s.ergebnis.wert, bock: s.ergebnis.bock });
    app.bock = bockDanach(app.bock, s);
    if (bockNeu(s)) besonders.push({ art: 'bock', text: `${s.solo || s.ergebnis.solo ? 'Das Solo ist verloren' : s.ergebnis.reAugen === 120 ? 'Beide haben 120 Punkte' : 'Re hat verloren'}. ${bockSpiele()}` });
    app.statistik = eintragen(app.statistik, s, new Date().toLocaleDateString('de-DE'));
  }
  if (besonders.length && !(echt && SPIELE[kurs].schlicht)) blendeEin(besonders);
  weiter();
}

// Sicht eines Spielers, dazu die Stufe am Tisch: Sie bestimmt, wie viel ein gelegtes Karo-Ass verrät
const blick = (s, p) => ({ ...sicht(s, p), stufe: app.stufe, mensch: 0 });

/** Zeichnen und, falls nötig, den nächsten Schritt planen */
function weiter() {
  sichern();
  clearTimeout(uhr);
  if (amStart()) return maleStart();
  male();
  if (echt) return uebungWeiter();
  const s = app.spiel, [denk, liegen] = TEMPO[app.tempo];
  const klopft = s.phase === 'spiel' ? [1, 2, 3].find(p => (s.dran === p || !s.stiche.length && !s.stich.length) && gegnerKlopft(blick(s, p))) : undefined;
  // Endet mit der nächsten Karte die Klopffrist, bleibt der Stich länger liegen
  if (halt) uhr = setTimeout(stichWeg, Math.max(darfKlopfen(s, 0) && s.dran !== 0 ? liegen * 1.8 : liegen, bannerBis - Date.now()));
  else if (klopft) uhr = setTimeout(() => ziehe({ typ: 'klopfen', spieler: klopft }), denk);
  else if (s.phase === 'koenige' && s.dran !== 0) ziehe({ typ: 'koenige', werfen: willWerfen(sicht(s, s.dran)) });
  else if (s.phase === 'geworfen') zeigeGeworfen();
  else if (s.phase === 'solo' && s.dran !== 0)
    uhr = setTimeout(() => ziehe({ typ: 'solo', art: gegnerSolo(blick(s, s.dran), app.stufe) }), 60);
  else if (s.phase === 'ansage' && s.dran !== 0) ziehe({ typ: 'ansage', hochzeit: gegnerAnsage(blick(s, s.dran), app.stufe) });
  else if (s.phase === 'spiel' && s.dran !== 0)
    uhr = setTimeout(() => ziehe({ typ: 'karte', id: gegnerKarte(blick(s, s.dran), app.stufe).id }), denk);
}
function stichWeg() {
  halt = null;
  weiter();
  if (app.spiel.phase === 'ende') echt ? zeigeUebungsende() : zeigeErgebnis();
}

function meldung(s, v) {
  const h = v.hochzeit, zusatz = h?.status === 'offen' && h.spieler !== 0 && !s.stiche.length && !halt ? `${NAMEN[h.spieler]} spielt eine Hochzeit. ` : '';
  return hinweis || zusatz + ereignis + text(s, v);
}
function text(s, v) {
  if (hinweis) return hinweis;
  if (s.phase === 'ansage' && s.dran === 0) return 'Du hast beide Kreuz-Damen. Willst du die Hochzeit ansagen oder eine stille Hochzeit spielen?';
  if (s.phase === 'koenige' && s.dran === 0) return 'Du hast mindestens fünf Könige. Willst du hinschmeißen?';
  if (s.phase === 'solo') return s.dran === 0 ? 'Willst du ein Solo spielen?' : 'Spielt jemand ein Solo?';
  if (s.phase === 'geworfen') return `${s.dran === 0 ? 'Du hast' : `${NAMEN[s.dran]} hat`} hingeschmissen.`;
  if (halt) {
    const h = s.hochzeit, neu = h && h.status === 'geklaert' && s.stiche.findIndex((t, i) => i < 3 && t.sieger === h.partner && (klasse(t.karten[0].k) === 'trumpf') === (s.regeln.hochzeit === 'trumpf'));
    const wer = halt.sieger === 0 ? 'Du bekommst' : `${NAMEN[halt.sieger]} bekommt`;
    const paar = neu === s.stiche.length - 1 ? ` ${h.spieler === 0 || h.partner === 0 ? `Du spielst mit ${NAMEN[h.spieler || h.partner]} zusammen` : `${NAMEN[h.spieler]} und ${NAMEN[h.partner]} spielen zusammen`}.`
      : h?.status === 'allein' && s.stiche.length === 3 ? ` ${h.spieler === 0 ? 'Du spielst' : `${NAMEN[h.spieler]} spielt`} allein.` : '';
    return echt && SPIELE[kurs].schlicht ? `${wer} den Stich.` : `${wer} den Stich, ${augen(halt.karten)} Punkte.${paar}`;
  }
  if (s.phase === 'ende') return 'Das Spiel ist zu Ende.';
  if (s.dran !== 0) return `${NAMEN[s.dran]} ist dran.`;
  if (!s.stich.length) return s.stiche.length ? 'Du spielst aus.' : 'Du kommst raus.';
  const m = klasse(s.stich[0].k, v.o), kann = v.hand.some(k => klasse(k, v.o) === m);
  const f = m === 'trumpf' ? 'Trumpf' : FARBNAME[m];
  return kann ? `Du bist dran und musst ${f} bedienen.` : `Du bist dran. Du hast kein ${f} und kannst spielen, was du willst.`;
}

const teamText = t => (t ? `<span class="team ${t}">${t === 're' ? 'Re' : 'Kontra'}</span>` : '');
const marken = (v, p) => (v.solo?.spieler === p ? ` <span class="marke">${SOLONAME[v.solo.art]}</span>` : '') + (v.klopfer.includes(p) ? ' <span class="marke">klopft</span>' : '') + (v.schwein?.offen && v.schwein.spieler === p ? ' <span class="marke">Schweinchen</span>' : '');
const karteBild = (k, kl = '') => `<div class="karte ${kl}" role="img" aria-label="${kartenname(k)}">${karteSvg(k)}</div>`;

function male() {
  // Im ersten Probespiel gibt es noch keine Parteien, in den anderen findet man sie im ersten Schritt selbst heraus
  const s = app.spiel, v = sicht(s, 0), t = echt && (SPIELE[kurs].schlicht || !lektion) ? [null, null, null, null] : teams(v), liegt = halt?.karten ?? s.stich;
  const stand = [0, 1, 2, 3].map(p => app.zettel.reduce((n, z) => n + z.spieler[p], 0));
  for (const p of [1, 2, 3]) {
    const n = s.stiche.filter(x => x.sieger === p).length;
    const hz = v.hochzeit?.spieler === p ? ' Hochzeit' : '';
    $(`s${p}`).className = `sitz${!halt && s.phase === 'spiel' && s.dran === p ? ' dran' : ''}`;
    $(`s${p}`).innerHTML = `${TIER[p]}<b>${NAMEN[p]}${s.geber === p ? ' (gibt)' : ''}</b><span>${n === 1 ? '1 Stich' : `${n} Stiche`}${echt ? '' : `, ${vz(stand[p])} P.`}</span><span>${teamText(t[p])}${hz}${marken(v, p)}&nbsp;</span>`;
  }
  // Nur neue Karten einfügen, damit liegende nicht noch einmal hereinfliegen
  const ids = liegt.map(x => x.k.id), da = [...$('stich').children];
  da.forEach(e => ids.includes(e.dataset.id) || e.remove());
  for (const x of liegt) {
    let e = da.find(d => d.dataset.id === x.k.id);
    if (!e) {
      $('stich').insertAdjacentHTML('beforeend', karteBild(x.k));
      e = $('stich').lastElementChild; e.dataset.id = x.k.id;
    }
    e.className = `karte p${x.p}${halt?.sieger === x.p ? ' sieg' : ''}`;
  }
  const dran = !halt && s.phase === 'spiel' && s.dran === 0;
  const darf = dran ? erlaubt(v.hand, s.stich, v.o) : v.hand;
  const fokus = document.activeElement?.closest?.('#hand') ? document.activeElement.dataset.id : null;
  $('hand').className = dran ? 'aktiv' : '';
  $('hand').innerHTML = v.hand.map(k => `<button data-id="${k.id}" class="${darf.includes(k) ? '' : 'zu'}${tipp === k.id ? ' tipp' : ''}" aria-label="${kartenname(k)}">${karteSvg(k)}</button>`).join('');
  $('hand').style.setProperty('--n', v.hand.length);
  if (fokus) ([...$('hand').children].find(b => b.dataset.id === fokus) ?? $('hand').firstElementChild)?.focus();
  const n = s.stiche.filter(x => x.sieger === 0).length;
  const werfen = s.phase === 'koenige' && s.dran === 0, frageSolo = s.phase === 'solo' && s.dran === 0;
  const ansage = werfen || frageSolo || s.phase === 'ansage' && s.dran === 0;
  $('b-hz').textContent = werfen ? 'Hinschmeißen' : frageSolo ? 'Kein Solo' : 'Hochzeit ansagen';
  $('b-still').textContent = werfen ? 'Trotzdem spielen' : frageSolo ? 'Solo ansagen' : 'Stille Hochzeit';
  const klopf = darfKlopfen(s, 0);
  $('b-klopfen').hidden = !klopf;
  $('meldung').innerHTML = `<span><i class="ich${!halt && s.dran === 0 && s.phase !== 'ende' && s.phase !== 'geworfen' ? ' dran' : ''}">${figurSvg(app.profil.figur)}</i>${app.profil.name ? `<b class="name">${nenn(0)}</b> ` : ''}${teamText(t[0])} ${n === 1 ? '1 Stich' : `${n} Stiche`}${echt ? '' : `, ${vz(stand[0])} P.`}${v.solo?.spieler === 0 ? ` <span class="marke">${SOLONAME[v.solo.art]}</span>` : ''}${v.klopfer.includes(0) ? ' <span class="marke">geklopft</span>' : ''}</span><b></b>`;
  $('meldung').lastElementChild.textContent = meldung(s, v);
  $('b-hz').hidden = $('b-still').hidden = !ansage;
  $('b-weiter').hidden = s.phase !== 'geworfen' && (s.phase !== 'ende' || !!halt);
  $('b-weiter').textContent = s.phase === 'geworfen' ? 'Neu geben' : 'Abrechnung';
  $('zeile').className = ansage ? 'frage' : `${klopf ? 'klopf' : ''}${tipp ? ' mit-tipp' : ''}`;
  $('b-letzter').hidden = ansage; $('b-letzter').disabled = !s.stiche.length;
  const bk = $('bock');
  bk.hidden = !s.bock;
  if (s.bock) {
    const rest = app.bock - (s.phase === 'ende' ? 0 : 1);
    bk.innerHTML = `<b>Bock ×2</b>${s.phase === 'ende' ? '' : rest ? ` danach noch ${rest}` : ' letztes Spiel'}`;
  }
  $('b-punkte').hidden = $('b-regeln').hidden = !!echt;
  $('b-tipp').hidden = s.phase === 'ende' || s.phase === 'geworfen'; $('b-tipp').disabled = !dran && !ansage;
  maleUebung();
}

// Am Tisch liegen Spielregeln und Hausregeln als Reiter unter "Regeln"
const REITER = [{ spiel: 'Spielregeln', haus: 'Hausregeln' }, { zettel: 'Punktezettel', statistik: 'Statistik' }];
const reiter = aktiv => (amStart() && aktiv in REITER[0] ? '' : `<div class="chips reiter">${Object.entries(REITER.find(r => aktiv in r)).map(([id, n]) => `<button data-reiter="${id}" aria-pressed="${id === aktiv}">${n}</button>`).join('')}</div>`);
function dialog(titel, html, fuss = '<button class="haupt" data-zu>Schließen</button>') {
  $('dlg-i').innerHTML = `<h2 id="dlg-t">${titel}</h2>${html}<div class="fuss">${fuss}</div>`;
  if (!$('dlg').open) $('dlg').showModal();
  $('dlg').scrollTop = 0;
}

const kopf = () => `<tr><th></th>${NAMEN.map((_, p) => `<th>${nenn(p)}</th>`).join('')}</tr>`;
const summen = () => [0, 1, 2, 3].map(p => app.zettel.reduce((n, z) => n + z.spieler[p], 0));

/** Hat dieses Spiel eine Bockrunde ausgelöst? */
const bockNeu = s => !!s.regeln.bock && !s.bock && !s.ergebnis.reSiegt;
const bockSpiele = () => (app.bock === 1 ? 'Das nächste Spiel zählt doppelt.' : `Die nächsten ${app.bock} Spiele zählen doppelt.`);
/** Was die Bockrunde für die nächsten Spiele bedeutet */
function bockSatz(s) {
  if (!s.regeln.bock) return '';
  const n = app.bock;
  if (!n) return s.bock ? '<p class="bocksatz">Die Bockrunde ist vorbei. Das nächste Spiel zählt wieder einfach.</p>' : '';
  return `<p class="bocksatz">${bockNeu(s) ? 'Bockrunde: ' : ''}${bockSpiele()}</p>`;
}

function zeigeErgebnis() {
  const s = app.spiel, e = s.ergebnis;
  const wir = s.re[0] === e.reSiegt;
  const team = x => { const n = [0, 1, 2, 3].filter(p => s.re[p] === x).map(nenn); return n.length > 1 ? `${n.slice(0, -1).join(', ')} und ${n.at(-1)}` : n[0]; };
  dialog(wir ? 'Gewonnen!' : 'Verloren', `
    <p>Re: <b>${team(true)}</b>${e.solo ? (s.hochzeit?.status === 'still' ? ' (allein, stille Hochzeit)' : ' (allein)') : ''}<br>Kontra: <b>${team(false)}</b></p>
    <div class="balken"><div style="width:${Math.min(68, Math.max(32, e.reAugen / 2.4))}%">Re ${e.reAugen}</div><div>Kontra ${e.kontraAugen}</div></div>
    <table>${e.posten.map(p => `<tr><td>${p.text}${p.spieler === undefined ? '' : ` (${nenn(p.spieler)})`}</td><td>${vz(p.punkte)}</td></tr>`).join('')}
      ${e.bock ? `<tr><td>Zwischensumme</td><td>${vz(e.einfach)}</td></tr><tr><td>Bockrunde</td><td>mal 2</td></tr>` : ''}
      <tr class="sum"><td>Punkte für ${e.reSiegt ? 'Re' : 'Kontra'}</td><td>${vz(e.wert)}</td></tr></table>
    ${bockSatz(s)}
    <h3>Punktezettel</h3><table>${kopf()}<tr><td>Spiel</td>${e.spieler.map(n => `<td>${vz(n)}</td>`).join('')}</tr>
      <tr class="sum"><td>Gesamt</td>${summen().map(n => `<td>${vz(n)}</td>`).join('')}</tr></table>`,
    '<button class="haupt" data-neu>Nächstes Spiel</button><button data-start>Zum Start</button><button data-zu>Tisch ansehen</button>');
}

const SOLOTEXT = {
  damen: 'Nur die Damen sind Trumpf.', buben: 'Nur die Buben sind Trumpf.',
  grand: 'Damen und Buben sind Trumpf, die Damen sind höher als die Buben.',
  karo: 'Die Trümpfe sind die gleichen wie im Normalspiel.',
  kreuz: 'Statt Karo ist Kreuz Trumpf.', pik: 'Statt Karo ist Pik Trumpf.', herz: 'Statt Karo ist Herz Trumpf.',
  fleischlos: 'Es gibt keine Trümpfe, also kann auch keiner stechen.',
};
/** Auswahl mit Vorschau: die eigene Hand so sortiert, wie sie in diesem Solo zählt */
function zeigeSoli(art, mitTipp = false) {
  const s = app.spiel, alle = erlaubteSoli(s.regeln);
  art = alle.includes(art) ? art : alle[0];
  const sau = s.regeln.schweinchen && s.regeln.schweinchen !== 'aus' && s.haende[0].filter(k => istTrumpfass(k, { art })).length === 2;
  if (mitTipp) urteile[art] ??= soloUrteil(sicht(s, 0), art);
  const u = urteile[art], o = { art, schwein: !!sau }, hand = sortiere(s.haende[0], o), n = hand.filter(k => istTrumpf(k, o)).length;
  dialog('Welches Solo?', `<div class="chips">${alle.map(a => `<button data-solo="${a}" aria-pressed="${a === art}">${SOLONAME[a].replace('-Solo', '')}</button>`).join('')}</div>
    <p><b>${SOLONAME[art]}:</b> ${SOLOTEXT[art]} ${art === 'fleischlos' ? '' : `Du hast ${n === 1 ? 'einen Trumpf' : `${n || 'keine'} Trümpfe`}${sau ? ' und Schweinchen' : ''}.`}</p>
    <div class="reihe fuenf">${hand.map(k => karteBild(k, istTrumpf(k, o) ? 'trumpf' : '')).join('')}</div>${u ? `<p class="urteil" role="status"><b>${{ ja: 'Lohnt sich.', riskant: 'Möglich, aber riskant.', nein: 'Lieber nicht.' }[u.stufe]}</b> ${u.text}</p>` : ''}`,
    `<button class="haupt" data-solo-los="${art}">${SOLONAME[art]} ansagen</button>${u ? '' : `<button data-solo-tipp="${art}">Tipp</button>`}<button data-zu>Zurück</button>`);
  if (mitTipp) $('dlg').scrollTop = 9999;
}

/** Spickzettel: die Trümpfe, die gerade gelten, soweit du sie kennen darfst */
function zeigeTruempfe() {
  const s = app.spiel, v = sicht(s, 0), art = v.o.art;
  const vorher = ['koenige', 'solo', 'ansage'].includes(s.phase);
  const eigene = vorher && s.regeln.schweinchen && s.regeln.schweinchen !== 'aus' && v.hand.filter(k => istTrumpfass(k)).length === 2;
  const o = { art, schwein: v.o.schwein || !!eigene };
  const alle = FARBEN.flatMap(f => ['A', '10', 'K', 'D', 'B'].map(w => ({ f, w, id: `${f}-${w}` })));
  const reihe = sortiere(alle.filter(k => istTrumpf(k, o)), o), hat = k => v.hand.some(x => x.f === k.f && x.w === k.w);
  const wer = v.solo ? (v.solo.spieler === 0 ? `Du spielst ein ${SOLONAME[art]}.` : `${NAMEN[v.solo.spieler]} spielt ein ${SOLONAME[art]}.`) : 'Es gelten die Trümpfe wie im Normalspiel.';
  const sau = !o.schwein ? '' : v.schwein?.offen ? ` Schweinchen sind angemeldet, darum ist das ${kartenname(reihe[0])} der höchste Trumpf.` : ` Du hast Schweinchen, darum ist das ${kartenname(reihe[0])} der höchste Trumpf. Die anderen wissen das noch nicht.`;
  const lang = { A: 'Ass', 10: '10', K: 'König', D: 'Dame', B: 'Bube' };
  dialog('Spickzettel', `<p>${wer}${sau}</p>
    ${reihe.length ? `<h3>Trümpfe</h3><div class="reihe">${reihe.map(k => karteBild(k, hat(k) ? 'trumpf' : '')).join('')}</div>${reihe.some(hat) ? '<p>Die grün umrandeten Karten hast du auf der Hand.</p>' : ''}` : '<p><b>In diesem Spiel gibt es keine Trümpfe.</b></p>'}
    <h3>Fehlfarben</h3><table>${FARBEN.map(f => [f, sortiere(alle.filter(k => k.f === f && !istTrumpf(k, o)), o)]).filter(([, k]) => k.length)
      .map(([f, k]) => `<tr><td>${farbsymbol(f)} ${FARBNAME[f]}</td><td class="li">${k.map(x => lang[x.w]).join(', ')}</td></tr>`).join('')}</table>
    <p style="margin-top:10px">${reihe.length ? 'Jeder Trumpf ist höher als jede Fehlkarte. ' : ''}Liegen zwei gleiche Karten im Stich, zählt die erste.</p>`);
}

// ---- Übungsspiel ----
function uebungStart(nr) {
  kurs = nr; hilfe = false;
  echt = { app, halt };
  app = { ...app, spiel: uebungsspiel(nr), regeln: app.regeln, zettel: [], bock: 0, stufe: 'mittel', statistik: leer() };
  halt = null; tipp = null; hinweis = ''; ereignis = ''; vorschlag = null; urteile = {}; lektion = 0;
  zumTisch();
  weiter();
}
function uebungEnde() {
  if (!echt) return;
  ({ app, halt } = echt);
  echt = null; hilfe = false; tipp = null; hinweis = ''; ereignis = ''; vorschlag = null; urteile = {};
  sichern();
}
/** Der Schritt, der jetzt erklärt wird. Während die anderen spielen, gibt es keinen. */
function schritt() {
  const s = app.spiel, x = SPIELE[kurs].lektion[lektion];
  if (!echt || !x) return null;
  if (halt) return x.nach === s.stiche.length ? x : null;
  // Die Einleitung kommt vor der ersten Karte, auch wenn jemand anderes herauskommt
  const vorher = ['sag', 'klopfen', 'hochzeit'].includes(x.art) && !s.stiche.length && !s.stich.length;
  return ['spiel', 'solo', 'ansage'].includes(s.phase) && (s.dran === 0 || vorher) && !x.nach ? x : null;
}
function uebungWeiter() {
  const s = app.spiel;
  const flott = SPIELE[kurs].lektion[lektion - 1]?.art === 'auto';   // sichere Stiche am Ende laufen zügig durch
  if (schritt()?.art === 'auto') { uhr = setTimeout(() => { lektion++; ziehe({ typ: 'karte', id: naechste(app.spiel, kurs).id }); }, flott ? 500 : 1800); return; }
  if (schritt() || s.phase === 'ende' && !halt) return;
  if (halt) uhr = setTimeout(stichWeg, Math.max(flott ? 900 : 1700, bannerBis - Date.now()));
  else uhr = setTimeout(() => { app.spiel.dran !== 0 && ziehe({ typ: 'karte', id: naechste(app.spiel, kurs).id }); }, flott ? 350 : 850);
}
function uebungNaechster() {
  hinweis = ''; hilfe = false;
  lektion++;
  if (halt && !schritt()) stichWeg(); else weiter();
}
function maleUebung() {
  for (const e of document.querySelectorAll('.zeig')) e.classList.remove('zeig');
  document.body.classList.toggle('uebung', !!echt);
  if (!echt) return;
  const x = schritt(), amZug = ['karte', 'frage'].includes(x?.art), k = x?.art === 'karte' || hilfe && amZug ? naechste(app.spiel, kurs).id : null;
  $('zeile').className = 'frage';
  $('b-letzter').hidden = true; $('b-hz').hidden = x?.art !== 'hochzeit';
  $('b-still').hidden = x?.art !== 'solo';
  $('b-klopfen').hidden = x?.art !== 'klopfen';
  const denken = x?.art === 'frage' && !hilfe;
  document.body.classList.toggle('denken', denken);
  $('b-tipp').hidden = x?.art !== 'tipp' && !denken;
  $('b-weiter').hidden = x?.art !== 'sag'; $('b-weiter').textContent = 'Weiter';
  $('hand').className = amZug ? 'aktiv' : '';
  for (const b of $('hand').children) {
    if (x && !amZug && x.art !== 'tipp') b.classList.remove('zu');
    b.classList.toggle('tipp', b.dataset.id === k || !!x?.karten?.some(n => b.dataset.id.startsWith(`${n}-`)));
  }
  if (x?.zeig) $(x.zeig).classList.add('zeig');
  if (!x) return;
  $('meldung').lastElementChild.textContent = hinweis || x.text;
  if (x.art === 'sag' || denken) $('meldung').lastElementChild.insertAdjacentHTML('beforeend', '<u></u>');   // Platz für den Knopf in der Blase
}
function uebungKarte(id) {
  const s = app.spiel, x = schritt();
  if (!['karte', 'frage'].includes(x?.art)) return;
  const soll = naechste(s, kurs), k = s.haende[0].find(y => y.id === id), v = sicht(s, 0);
  if (k.f === soll.f && k.w === soll.w) { lektion++; hilfe = false; return ziehe({ typ: 'karte', id }); }
  const m = s.stich.length && klasse(s.stich[0].k, v.o), darf = erlaubt(v.hand, s.stich, v.o).includes(k);
  const geht = darf ? 'Diese Karte darfst du legen.' : `Diese Karte darfst du nicht legen. Du musst ${m === 'trumpf' ? 'Trumpf' : FARBNAME[m]} bedienen.`;
  hinweis = x.art === 'frage' && !hilfe ? einwand(x, k, v.o) ?? `${geht}${darf ? ' Du hast aber eine bessere.' : ''}`
    : `${geht} ${darf ? 'Hier ist aber die mit dem gelben Rand besser' : 'Nimm die mit dem gelben Rand'}: ${kartenname(soll)}.`;
  male();
}
const gelernt = teil => { const a = echt?.app ?? app; if (!a.gelernt.includes(teil)) a.gelernt = [...a.gelernt, teil]; };
/** Der Bildschirm, der im Lehrgang auf ein Probespiel folgt */
function nachSpiel(nr) {
  const teil = Object.values(TEILE[1].spiele).includes(nr) ? 1 : 2;
  return `${teil}-${bildschirme(teil, app.profil.figur).findIndex(x => x.spiel === nr) + 1}`;
}
function zeigeUebungsende() {
  const e = app.spiel.ergebnis, { schlicht, ende } = SPIELE[kurs], satz = t => `<p>${t}</p>`;
  gelernt(`spiel${kurs}`);
  const knopf = `<button data-uebung="${kurs}">Noch einmal</button><button class="haupt" data-seite="${nachSpiel(kurs)}">Weiter im Lehrgang</button>`;
  if (schlicht) return dialog('Geschafft!', ende.map(([, t]) => satz(t)).join(''), knopf);
  const [erst, ...rest] = ende.filter(([w]) => w !== 'Abrechnung, Tabelle').map(([, t]) => t.replace(/^Gewonnen! /, ''));
  dialog('Gewonnen!', `${satz(erst)}
    <table class="eng">${e.posten.map(p => `<tr><td>${p.text}</td><td>${vz(p.punkte)}</td></tr>`).join('')}<tr class="sum"><td>Das Spiel zählt</td><td>${e.wert} Punkte</td></tr></table>
    <div class="danach">${rest.map(satz).join('')}</div>`, knopf);
}

// ---- Lehrgang ----
const zerlegt = t => { const [f, w] = t.split('-'); return { f, w }; };
const lehrkarte = (t, unter = '', kl = '') => `<div class="k ${kl}">${karteSvg(zerlegt(t))}${unter && `<b>${unter}</b>`}</div>`;
/** Rangfolge der Karten für den Spickzettel: Trümpfe als Karten, Fehlfarben als Zeilen */
function rangfolge(art, schwein = false) {
  const o = { art, schwein }, alle = FARBEN.flatMap(f => ['A', '10', 'K', 'D', 'B'].map(w => ({ f, w, id: `${f}-${w}` })));
  const trumpf = sortiere(alle.filter(k => istTrumpf(k, o)), o), lang = { A: 'Ass', 10: '10', K: 'König', D: 'Dame', B: 'Bube' };
  return `${trumpf.length ? `<h3>Trümpfe</h3><div class="rang">${trumpf.map(k => lehrkarte(k.id)).join('')}</div>` : '<h3>Es gibt keine Trümpfe.</h3>'}
    <h3>Fehlfarben</h3><table>${FARBEN.map(f => [f, sortiere(alle.filter(k => k.f === f && !istTrumpf(k, o)), o)]).filter(([, k]) => k.length)
      .map(([f, k]) => `<tr><td>${farbsymbol(f)} ${FARBNAME[f]}</td><td class="li">${k.map(x => lang[x.w]).join(', ')}</td></tr>`).join('')}</table>`;
}
const zeilen = (...z) => `<table>${z.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</table>`;
const STUFENTAFEL = zeilen(['Keine 120', '1 Punkt'], ['Keine 90', '2 Punkte'], ['Keine 60', '3 Punkte'], ['Keine 30', '4 Punkte'], ['Schwarz', '5 Punkte']);
const SPICKZETTEL = {
  partei: () => zeilen(['<b>Re</b>', 'die beiden Spieler mit den Kreuz-Damen'], ['<b>Kontra</b>', 'die anderen beiden']),
  werte: () => zeilen(['Ass', '11 Punkte'], ['10', '10 Punkte'], ['König', '4 Punkte'], ['Dame', '3 Punkte'], ['Bube', '2 Punkte']),
  gewinn: () => zeilen(['<b>Re</b> braucht', 'mindestens 121 Punkte'], ['<b>Kontra</b> braucht', 'mindestens 120 Punkte']),
  stufen: () => `${STUFENTAFEL}<p>Es zählen die Punkte der Verlierer. Gewinnt Kontra, gibt es einen Punkt mehr.</p>`,
  extra: () => `<p><b>Fuchs</b> heißt das Karo-Ass, <b>Karlchen</b> der Kreuz-Bube im letzten Stich.</p>${rangfolge('normal')}`,
  schweinchen: () => `<p>Hat ein Spieler <b>beide Karo-Asse</b>, sind das Schweinchen. Dann gilt diese Rangfolge:</p>${rangfolge('normal', true)}`,
  klopfen: () => `<p>Klopfen bringt einen Punkt mehr für die Gewinner.</p>${STUFENTAFEL}`,
  hochzeit: () => '<p>Partner wird, wer von den anderen als Erster einen Stich bekommt, der mit einer <b>Fehlfarbe</b> begonnen hat.</p><p>Dafür zählen nur die ersten drei Stiche. Findet sich keiner, spielst du allein gegen drei. Das gilt auch, wenn du die Hochzeit nicht ansagst.</p>',
  solo: () => '<p>Beim Solo spielt einer allein gegen drei. Die Kreuz-Damen spielen für die Partner keine Rolle.</p>',
  dreifach: () => zeilen(['Solospieler', 'dreifach'], ['die anderen drei', 'einfach']),
  faustregel: () => zeilen(['Damen, Buben, Grand', 'höchstens 3 Stiche für die Gegner'], ['Farb-Solo', 'mindestens 9 Trümpfe'], ['Fleischlosen-Solo', 'mindestens 6 sichere Asse und Zehnen']),
};
/** Die Frage zum Antippen: ein Stich, deine Karten oder mehrere Antworten. Was schon angetippt wurde, steht in getippt */
function raetsel({ nr, art, zeilen: z, liegt, hand, fertig }, neu) {
  const zuletzt = getippt.at(-1), richtige = z.flatMap((x, i) => (x.richtig ? [i] : [])), alle = fertig && richtige.every(i => getippt.includes(i));
  const kl = i => (z[i].richtig && getippt.includes(i) ? 'sieg' : i === zuletzt ? 'falsch' : '');
  const legt = i => (neu ? ` style="--i:${i}"` : ''), knopf = (i, inhalt, c = '', extra = '') => `<button class="${c} ${kl(i)}" data-antwort="${i}"${extra}>${inhalt}</button>`;
  const tisch = liegt?.length ? `<div class="stich${neu ? ' legt' : ''} n${liegt.length}">${liegt.map(([p, k], i) => `<div class="k"${legt(i)}>${karteSvg(zerlegt(k))}<b>${LEHRNAMEN[p]}</b></div>`).join('')}</div>` : '';
  const eigene = hand ? `<div class="${hand.length > 5 ? 'zehn' : 'zehn vier-breit'}">${hand.map(k => lehrkarte(k)).join('')}</div>` : '';
  let wahl;
  if (art === 'stich') wahl = `<div class="stich${neu ? ' legt' : ''}">${z.map((x, i) => knopf(i, `${karteSvg(zerlegt(x.karten[0]))}<b>${x.name}</b>`, 'k', `${legt(i)} aria-label="${x.name}, ${x.karte}"`)).join('')}</div>`;
  else if (art === 'karte') wahl = `<p class="deine">Deine Karten</p><div class="vierer gross">${z.map((x, i) => knopf(i, karteSvg(zerlegt(x.karten[0])), 'k', ` aria-label="${x.name}"`)).join('')}</div>`;
  else if (z[0].karten.length) wahl = `<div class="wahlen reihen">${z.map((x, i) => knopf(i, `<span>${x.karten.map(k => lehrkarte(k)).join('')}</span>`, '', ` aria-label="${x.name}"`)).join('')}</div>`;
  else wahl = `<div class="wahlen${liegt?.length === 4 ? '' : z.some(x => x.name.length > 12) ? ' lang' : ''}" style="--n:${z.length}">${z.map((x, i) => knopf(i, x.name)).join('')}</div>`;
  return `<div class="tafel frage">${tisch}${eigene}${wahl}<p class="antwort" role="status">${zuletzt === undefined ? '' : alle ? fertig : z[zuletzt].text}</p></div>`;
}
/** Lehrgang: ein Bildschirm eines Teils, mit Schaubild, Frage oder der Überleitung zu einem Probespiel */
function zeigeSeite(teil, n, wahl) {
  const alle = bildschirme(teil, app.profil.figur), x = alle[n = Math.max(0, Math.min(n, alle.length - 1))], neu = seite[0] !== teil || seite[1] !== n || wahl === undefined && !spickt;
  if (neu) getippt = [];
  if (wahl !== undefined) getippt = x.frage.fertig ? [...getippt.filter(i => i !== wahl), wahl] : [wahl];
  spickt = false; seite = [teil, n];
  const frage = x.frage && `${teil}-${x.frage.nr}`;      // weiter geht es erst, wenn die Frage einmal richtig beantwortet ist
  if (frage && !app.geloest.includes(frage) && x.frage.zeilen.every((z, i) => !z.richtig || getippt.includes(i))) app.geloest = [...app.geloest, frage];
  const zu = frage && !app.geloest.includes(frage);
  app.schule = { ...app.schule, [teil]: x.abschluss ? 0 : n };      // beim nächsten Mal geht es hier weiter
  if (x.abschluss) gelernt(`teil${teil}`);
  sichern();
  const von = bildschirme(teil, app.profil.figur).at(-1).seite;
  const wo = x.abschluss ? `Teil ${teil}, Abschluss` : `Teil ${teil}, Seite ${x.seite} von ${von}${x.von > 1 ? `, Frage ${x.nr} von ${x.von}` : ''}`;
  const zurueck = `<button ${n ? `data-seite="${teil}-${n - 1}"` : 'data-schule'}>${n ? 'Zurück' : 'Übersicht'}</button>`;
  const fuss = x.spiel ? `${zurueck}<button data-seite="${teil}-${n + 1}">Überspringen</button><button class="haupt" data-uebung="${x.spiel}">Zum Probespiel</button>`
    : x.abschluss ? zurueck + (teil === 1 ? '<button class="haupt" data-uebung-los>Spielen</button><button data-seite="2-0">Zu Teil 2</button>' : '<button class="haupt" data-uebung-los>Spielen</button><button data-start>Zum Start</button>')
      : `${zurueck}${x.frage ? '<button data-spicken>Spickzettel</button>' : ''}<button class="haupt" ${zu ? 'data-gesperrt aria-disabled="true"' : `data-seite="${teil}-${n + 1}"`}>Weiter</button>`;
  const text = x.text.map(t => `<p>${t}</p>`).join('');
  dialog(x.titel, `<p class="wo" id="kunde"><button class="weg" data-zu aria-label="Lehrgang schließen">×</button><button class="inhalt" data-inhalt aria-label="${wo}. Alle Seiten zeigen">${wo} <u>Alle Seiten</u></button></p><div class="fortschritt"><i style="width:${100 * (n + 1) / alle.length}%"></i></div>${x.frage ? text + raetsel(x.frage, neu) : x.bild + text}`, fuss);
}
/** Alle Seiten eines Teils zum Anspringen */
function zeigeInhalt() {
  const [teil, n] = seite, alle = bildschirme(teil, app.profil.figur), hier = alle[n].seite;
  spickt = true;      // zurück zur selben Frage: Antworten behalten
  const orte = alle.flatMap((x, i) => (x.abschluss ? [] : x.spiel ? [[i, '▸', x.titel]] : i && alle[i - 1].seite === x.seite && !alle[i - 1].spiel ? [] : [[i, x.seite, x.thema ?? x.titel]]));
  dialog(`Teil ${teil}: ${TEILE[teil].name}`, `<div class="orte" id="kunde">${orte.map(([i, nr, t]) => `<button data-seite="${teil}-${i}"${nr === hier ? ' class="hier"' : ''}><i>${nr}</i>${t}</button>`).join('')}</div>`, '<button data-schule>Übersicht</button><button class="haupt" data-zurfrage>Zurück zur Seite</button>');
  $('dlg').querySelector('.hier')?.scrollIntoView({ block: 'center' });
}
function zeigeSpicken() {
  const { frage } = bildschirme(seite[0], app.profil.figur)[seite[1]];
  spickt = true;
  dialog('Spickzettel', `<div class="spick" id="kunde">${(SPICKZETTEL[frage.spick] ?? (() => rangfolge(frage.trumpf)))()}</div>`, '<button class="haupt" data-zurfrage>Zurück zur Frage</button>');
}
/** Übersicht des Lehrgangs: zwei Teile, darunter ihre Probespiele */
function zeigeSchule() {
  const da = t => app.gelernt.includes(t), wo = l => app.schule[l] ?? 0;
  dialog('Lehrgang', `<div class="schule">${Object.entries(TEILE).map(([l, x]) => { const fertig = da(`teil${l}`), nr = Object.values(x.spiele); return `<section><button class="lektion${fertig ? ' fertig' : ''}" data-seite="${l}-${wo(l)}"><i>${fertig ? '✓' : l}</i><span><b>Teil ${l}: ${x.name}</b></span></button><div class="drei-spiele">${nr.map(k => `<button data-uebung="${k}">${da(`spiel${k}`) ? '✓ ' : ''}${SPIELE[k].name}</button>`).join('')}</div></section>`; }).join('')}</div>`);
}
const bieteUebungAn = () => dialog(ANKUENDIGUNG[0], ANKUENDIGUNG.slice(1).map(t => `<p>${t}</p>`).join(''),
  '<button class="haupt" data-seite="1-0">Zum Lehrgang</button><button data-haus-neu>Überspringen</button>');

/** Stufe mitten im Spiel gewechselt: offene Tipps weg, Knöpfe anpassen */
function stufeNeu() {
  if (app.spiel && !amStart()) male();
}

function zeigeGeworfen() {
  const s = app.spiel, ich = s.dran === 0;
  dialog('Fünf Könige', `<p>${ich ? 'Du schmeißt' : `${NAMEN[s.dran]} schmeißt`} hin. ${s.geber === 0 ? 'Du gibst' : `${NAMEN[s.geber]} gibt`} nochmal, Punkte gibt es dafür nicht.</p>
    <div class="reihe fuenf">${s.haende[s.dran].map(k => karteBild(k)).join('')}</div>`, '<button class="haupt" data-nochmal>Neu geben</button>');
}

function zeigePunkte() {
  const z = app.zettel;
  dialog('Punkte', reiter('zettel') + (z.length
    ? `<div class="scroll"><table>${kopf()}${z.map((x, i) => `<tr><td>${i + 1}. Spiel${x.bock ? ' ×2' : ''}</td>${x.spieler.map(n => `<td>${vz(n)}</td>`).join('')}</tr>`).join('')}<tfoot><tr class="sum"><td>Gesamt</td>${summen().map(n => `<td>${vz(n)}</td>`).join('')}</tr></tfoot></table></div>`
    : '<p>Ihr habt noch kein Spiel zu Ende gespielt. Danach steht hier, wer wie viele Punkte bekommen hat.</p>'),
    `<button class="haupt" data-zu>Schließen</button>${z.length ? '<button data-null>Punktezettel löschen</button>' : ''}`);
}

function zeigeStatistik() {
  const t = app.statistik, quote = ([n, s]) => (n ? `${s} von ${n}` : 'noch keine');
  const soli = Object.entries(t.soli), alle = soli.reduce(([n, s], [, [a, b]]) => [n + a, s + b], [0, 0]);
  const zeile = (a, b) => `<tr><td>${a}</td><td>${b}</td></tr>`;
  dialog('Punkte', reiter('statistik') + (t.spiele ? `
    <div class="zahlen"><div><b>${Math.round(100 * t.siege / t.spiele)} %</b>gewonnen</div><div><b>${t.spiele}</b>${t.spiele === 1 ? 'Spiel' : 'Spiele'}</div><div><b>${vz(t.punkte)}</b>Punkte</div></div>
    ${t.bestes ? `<h3>Dein bestes Spiel</h3><p><b>${vz(t.bestes.punkte)} Punkte</b>${t.bestes.was ? `, ${t.bestes.was}` : ''}${t.bestes.datum ? `, am ${t.bestes.datum}` : ''}</p>` : ''}
    <h3>Gewonnene Spiele</h3><table>${zeile('Als Re', quote(t.re))}${zeile('Als Kontra', quote(t.kontra))}<tr class="sum"><td>Soli</td><td>${quote(alle)}</td></tr>${soli.map(([n, q]) => zeile(n, quote(q))).join('')}</table>
    <h3>Außerdem</h3><table>${zeile('Meiste Siege in Folge', t.serieBest)}${zeile('Zurzeit in Folge gewonnen', t.serie)}${zeile('Füchse gefangen', t.fuechse)}${zeile('Karlchen gemacht', t.karlchen)}${zeile('Doppelköpfe', t.doppelkoepfe)}</table>`
    : '<p>Du hast noch kein Spiel zu Ende gespielt. Danach siehst du hier, wie oft du gewinnst, wie deine Soli laufen und was dein bestes Spiel war. Die Statistik bleibt auch bei einer neuen Runde erhalten.</p>'),
    `<button class="haupt" data-zu>Schließen</button>${t.spiele ? '<button data-stat-null>Statistik löschen</button>' : ''}`);
}

// Beim allerersten Öffnen geht es erst weiter, wenn Name und Figur feststehen
const profilFehlt = () => [!app.profil.name && 'dein Name', !app.stufe && 'die Spielstärke', !app.profil.figur && 'eine Figur'].filter(Boolean);
const mussProfil = () => !app.spiel && profilFehlt().length > 0;
let alterName = '', profilNeu = false;
// ---- Schriftgröße ----
const SCHRIFT = [[1, 'Normal'], [1.2, 'Groß'], [1.4, 'Sehr groß']];
/** --g vergrößert die Karten, --f alle Texte, --fk die an engen Stellen (Knöpfe, Bilder, Spielernamen): dort höchstens 1,2-fach */
function setzeSchrift(f = app.schrift) {
  const st = document.documentElement.style;
  if (!SCHRIFT.some(([x]) => x === f)) f = 1;
  app.schrift = f; if (echt) echt.app.schrift = f;
  st.setProperty('--f', f); st.setProperty('--g', f); st.setProperty('--fk', Math.min(f, 1.2));
  document.body.classList.toggle('gross', f > 1);
  for (const b of document.querySelectorAll('[data-schrift]')) b.setAttribute('aria-pressed', +b.dataset.schrift === f);
}
const schriftWahl = () => `<div class="stufen schrift" role="group" aria-label="Größe von Schrift und Karten">${SCHRIFT.map(([f, n]) => `<button data-schrift="${f}" aria-pressed="${f === app.schrift}"><b aria-hidden="true">A</b>${n}</button>`).join('')}</div>`;
const zeigeSchrift = () => dialog('Schrift und Karten', schriftWahl(), '<button class="haupt" data-zu>Fertig</button>');
/** Allererster Start: wer am Tisch sitzt und worum es geht */
const zeigeWillkommen = () => dialog('Moin!', `<p>In dieser App spielst du Doppelkopf gegen einen Computer. Mit dir am Tisch sitzen Hinnerk, Wiebke und Frauke.</p>
    <div class="runde3" aria-hidden="true">${[1, 2, 3].map(p => `<span>${TIER[p]}<b>${NAMEN[p]}</b></span>`).join('')}</div><h3>Schrift und Karten</h3>${schriftWahl()}`,
    '<button class="haupt" data-einrichten>Weiter</button>');
function zeigeProfil() {
  const neu = profilNeu = mussProfil();
  alterName = app.profil.name;
  dialog('Dein Spieler', `${neu ? '<p>Wähle einen Namen, die Spielstärke deiner Mitspieler und eine Figur. Das alles kannst du später ändern.</p>' : ''}<label class="feld" for="p-feld">Dein Name</label><input id="p-feld" type="text" maxlength="10" autocomplete="off" spellcheck="false" placeholder="Name eintippen">
    <h3 id="p-stufe">Spielstärke der Mitspieler</h3><div class="stufen" role="group" aria-labelledby="p-stufe">${Object.entries(STUFEN).map(([id, x]) => `<button data-stufe="${id}" aria-pressed="${id === app.stufe}">${x.name}</button>`).join('')}</div><p id="p-stufentext" role="status"></p>
    <h3>Deine Figur</h3><div class="figuren">${FIGUREN.map(f => `<button data-figur="${f.id}" aria-pressed="${f.id === app.profil.figur}">${figurSvg(f.id)}<span>${f.name}</span></button>`).join('')}</div>`,
    `<p id="p-fehlt" role="status"></p><button class="haupt" data-profil-fertig>${neu ? 'Los geht’s' : 'Fertig'}</button>`);
  $('p-feld').value = app.profil.name;
  zeigeFehlt();
}
function zeigeFehlt() {
  $('p-stufentext').textContent = STUFEN[app.stufe]?.text ?? '';
  const f = mussProfil() ? profilFehlt() : [], b = $('dlg').querySelector('[data-profil-fertig]');
  if (!b) return;
  $('p-fehlt').textContent = f.length ? `Es fehlt noch: ${f.length > 1 ? `${f.slice(0, -1).join(', ')} und ` : ''}${f.at(-1)}.` : '';
  b.setAttribute('aria-disabled', f.length > 0);
}
function profilFertig() {
  if (!mussProfil()) return profilNeu ? bieteUebungAn() : $('dlg').close();
  if (!app.profil.name) $('p-feld').focus();
  else { $('p-feld').blur(); $('dlg').querySelector(app.stufe ? '.figuren' : '.stufen').scrollIntoView({ block: 'center' }); }
}

const SCHALTER = [
  ['fuchs', 'Fuchs', 'Wer ein Karo-Ass der Gegner fängt, bekommt einen Sonderpunkt. Gilt nicht im Solo.'],
  ['karlchen', 'Karlchen', 'Macht ein Kreuz-Bube den letzten Stich, gibt es einen Sonderpunkt. Wird er dabei gefangen, bekommen die Gegner den Punkt. Gilt nicht im Solo.'],
  ['doppelkopf', 'Doppelkopf', 'Für jeden Stich mit mindestens 40 Punkten gibt es einen Sonderpunkt.'],
  ['koenige', 'Fünf Könige', 'Wer mindestens fünf Könige hat, darf hinschmeißen. Dann wird nochmal gegeben.'],
  ['bock', 'Bockrunde', 'Verliert Re, wird ein Solo verloren oder haben beide 120 Punkte, zählen die nächsten 4 Spiele doppelt. Erst danach kann es eine neue Bockrunde geben.'],
];
const WAHL = [
  ['klopfen', 'Klopfen', 'Jedes Klopfen bringt den Gewinnern einen Sonderpunkt. Bei einer Hochzeit darf bis zur ersten Karte nach dem Klärungsstich geklopft werden. Sonst gilt:',
    [['karte5', 'Bis zur 5. Karte'], ['eigene', 'Vor eigener 1. Karte'], ['start', 'Vor der 1. Karte'], ['aus', 'Aus']]],
  ['schweinchen', 'Schweinchen', 'Hat ein Spieler beide Karo-Asse, sind sie die höchsten Trümpfe. Wann werden sie angemeldet?',
    [['stich', 'Nach dem Stich'], ['gelegt', 'Sobald es liegt'], ['beginn', 'Bei Spielbeginn'], ['aus', 'Aus']]],
  ['hochzeit', 'Hochzeit', 'Wer spielt mit dem Hochzeiter zusammen? Es zählt der erste Stich in fremder Hand.', [['fehl', 'Erster Fehlstich'], ['trumpf', 'Erster Trumpfstich']]],
];
const SCHALTERZEILE = (id, n, t, r) => `<label class="wahl"><span><b>${n}</b>${t ? `<small>${t}</small>` : ''}</span><input type="checkbox" id="r-${id}" data-r="${id}" ${r[id] ? 'checked' : ''}></label>`;
/** Hausregeln. neu: beim ersten Start, mit einer kurzen Einführung */
function zeigeRegeln(neu = false) {
  const r = app.regeln, gleich = !app.spiel || JSON.stringify(r) === JSON.stringify(app.spiel.regeln);
  dialog(amStart() ? 'Hausregeln' : 'Regeln', `${neu ? '<p>Doppelkopf wird fast überall ein bisschen anders gespielt. Hier kannst du alles so einstellen, wie du es kennst.</p><p>Du musst aber nichts ändern und kannst auch gleich losspielen. Die Hausregeln findest du später auf dem Startbildschirm.</p>' : reiter('haus')}
    ${SCHALTER.map(([id, n, t]) => SCHALTERZEILE(id, n, t, r)).join('')}
    ${WAHL.map(([id, n, t, o]) => `<label class="wahl"><span><b>${n}</b><small>${t}</small></span><select id="r-${id}" data-r="${id}">${o.map(([w, x]) => `<option value="${w}" ${r[id] === w ? 'selected' : ''}>${x}</option>`).join('')}</select></label>`).join('')}
    <h3>Soli</h3>${SCHALTERZEILE('soloAusspiel', 'Solospieler kommt raus', 'Sonst kommt wie immer der Spieler links vom Geber raus.', r)}
    <div class="zwei">${SOLI.map(a => SCHALTERZEILE(`solo-${a}`, SOLONAME[a].replace('-Solo', ''), '', r)).join('')}</div>
    <h3>Schrift und Karten</h3>${schriftWahl()}
    <h3>Am Tisch</h3>
    <label class="wahl"><span><b>Spielstärke der Mitspieler</b><small id="r-stufentext">${STUFEN[app.stufe]?.text ?? ''}</small></span><select id="r-stufe" data-r-stufe>${Object.entries(STUFEN).map(([id, x]) => `<option value="${id}" ${id === app.stufe ? 'selected' : ''}>${x.name}</option>`).join('')}</select></label>
    <label class="wahl"><span><b>Spieltempo</b></span><select id="r-tempo" data-tempo>${Object.keys(TEMPO).map(t => `<option ${t === app.tempo ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
    <p id="r-info">${gleich ? 'Änderungen an den Hausregeln gelten ab dem nächsten Spiel.' : 'Deine Änderung gilt ab dem nächsten Spiel.'}</p>`, `<button class="haupt" data-zu>${neu ? 'Fertig' : 'Schließen'}</button>`);
}

function zeigeHilfe() {
  const reihe = TRUMPFFOLGE.map(x => { const [f, w] = x.split('-'); return karteBild({ f, w }); }).join('');
  const fehl = ['A', '10', 'K'].map(w => karteBild({ f: 'pik', w })).join('');
  dialog(amStart() ? 'Spielregeln' : 'Regeln', `${reiter('spiel')}
    <p>Beim Doppelkopf spielen immer zwei gegen zwei. Wer eine Kreuz-Dame hat, gehört zu <b>Re</b>, die anderen beiden sind <b>Kontra</b>. Wer mit wem zusammenspielt, wissen alle erst, wenn beide Kreuz-Damen ausgespielt sind.</p>
    <p>Alle Karten zusammen zählen 240 Punkte. Re gewinnt mit mehr als 120 Punkten. Haben beide 120, hat Re verloren.</p>
    <h3>Trümpfe, der höchste zuerst</h3><div class="reihe">${reihe}</div>
    <p>Beim Solo und bei Schweinchen ändert sich das. Was gerade gilt, steht am Tisch auf dem Spickzettel.</p>
    <h3>Fehlfarben Kreuz, Pik und Herz</h3><div class="reihe">${fehl}</div>
    <p>Die erste Karte eines Stiches entscheidet, was bedient werden muss: Trumpf mit Trumpf und eine Fehlfarbe mit derselben Fehlfarbe. Wer eine Fehlfarbe nicht hat, darf mit Trumpf abstechen oder eine andere Fehlfarbe abwerfen. Wer keinen Trumpf mehr hat, kann nur abwerfen. Die höchste Karte bekommt den Stich, und jeder Trumpf ist höher als jede Fehlkarte. Liegen zwei gleiche Karten im Stich, zählt die erste.</p>
    <h3>So viel zählen die Karten</h3><table><tr>${['A', '10', 'K', 'D', 'B'].map(w => `<th style="text-align:center">${{ A: 'Ass', 10: '10', K: 'König', D: 'Dame', B: 'Bube' }[w]}</th>`).join('')}</tr><tr>${['A', '10', 'K', 'D', 'B'].map(w => `<td style="text-align:center">${AUGEN[w]}</td>`).join('')}</tr></table>
    <h3>Hochzeit</h3><p>Wer beide Kreuz-Damen hat, spielt eine Hochzeit und sucht in den ersten drei Stichen einen Partner. Findet er keinen, spielt er allein. Er kann die beiden Damen auch für sich behalten und allein gegen alle spielen. Das ist die stille Hochzeit.</p>
    <h3>Solo</h3><p>Beim Solo spielt einer allein gegen die anderen drei. Vor jedem Spiel wird reihum gefragt, und wer zuerst Ja sagt, spielt sein Solo. Diese Soli gibt es:</p>
    <table>${SOLI.map(a => `<tr><td>${SOLONAME[a]}</td><td class="li">${SOLOTEXT[a]}</td></tr>`).join('')}</table>
    <p style="margin-top:10px">Alle anderen Karten sind Fehlfarben, in der Reihenfolge Ass, 10, König, Dame, Bube. Für den Solospieler zählt das Ergebnis dreifach. Fuchs, Karlchen und „Gegen die Alten“ gibt es beim Solo nicht. Das gilt auch, wenn einer eine stille Hochzeit spielt oder bei der Hochzeit keinen Partner findet. Schweinchen gibt es nur beim Farb-Solo, und zwar mit den beiden Assen der Trumpffarbe.</p>
    <h3>Klopfen</h3><p>Wer gute Karten hat und vermutlich gewinnt, kann klopfen. Jedes Klopfen bringt einen Sonderpunkt, und den bekommt, wer am Ende gewinnt. Beim Solo ist automatisch geklopft.</p>
    <h3>Schweinchen</h3><p>Hat ein Spieler beide Karo-Asse, sind das Schweinchen. Sie sind dann die höchsten Trümpfe, noch höher als die beiden Karo-10. Füchse gibt es in dem Spiel nicht mehr. Um das Anmelden kümmert sich die App.</p>
    <h3>Fünf Könige</h3><p>Wer mindestens fünf Könige hat, darf die Karten vor dem Spiel hinschmeißen. Dann gibt derselbe Geber nochmal.</p>
    <h3>Bockrunde</h3><p>Verliert Re, wird ein Solo verloren oder haben beide 120 Punkte, zählen die nächsten 4 Spiele doppelt. Am Tisch steht so lange „Bock ×2“. Erst danach kann es eine neue Bockrunde geben. Wenn ihr mit Bockrunden spielen wollt, schalte sie in den Hausregeln ein.</p>
    <p>Andere Dörfer, andere Regeln: Vieles davon kannst du in den Hausregeln ändern oder ausschalten.</p>
    <h3>Quelle</h3><p id="quelle">Regeln, Lehrgang und Tipps bauen auf diesem Buch auf: Hermann Wahlers, „Doppelkopf: Regelwerk &amp; Spielrezeptur“, BoD 2023.</p>`);
}

function zeigeLetzten() {
  const t = app.spiel.stiche.at(-1);
  if (!t) return;
  dialog('Letzter Stich', `<div class="vier">${t.karten.map(x => `<div class="${x.p === t.sieger ? 'sieg' : ''}">${karteBild(x.k)}${nenn(x.p)}</div>`).join('')}</div>
    <p style="margin-top:14px">${t.sieger === 0 ? 'Du hast' : `${NAMEN[t.sieger]} hat`} den Stich mit ${kartenname(t.karten.find(x => x.p === t.sieger).k)} bekommen. Er zählt ${augen(t.karten)} Punkte.</p>`);
}

$('hand').addEventListener('click', e => {
  const b = e.target.closest('button'), s = app.spiel;
  if (!b) return;
  if (echt) return uebungKarte(b.dataset.id);
  if (halt) { if (s.phase !== 'ende' && s.dran === 0) stichWeg(); return; }
  if (s.phase !== 'spiel' || s.dran !== 0) return;
  const v = sicht(s, 0);
  if (!erlaubt(v.hand, s.stich, v.o).some(k => k.id === b.dataset.id)) {
    const m = klasse(s.stich[0].k, v.o);
    hinweis = `Das geht nicht, du musst ${m === 'trumpf' ? 'Trumpf' : FARBNAME[m]} bedienen.`;
    return male();
  }
  ziehe({ typ: 'karte', id: b.dataset.id });
});
$('mitte').addEventListener('click', () => halt && !echt && stichWeg());
const antwort = ja => app.spiel.phase === 'solo' ? (ja ? ziehe({ typ: 'solo', art: null }) : zeigeSoli(vorschlag)) : ziehe(app.spiel.phase === 'koenige' ? { typ: 'koenige', werfen: ja } : { typ: 'ansage', hochzeit: ja });
$('b-hz').onclick = () => { if (echt) lektion++; antwort(true); };
$('b-still').onclick = () => { if (!echt) return antwort(false); lektion++; ziehe({ typ: 'solo', art: SPIELE[kurs].solo }); };
$('b-klopfen').onclick = () => { if (echt) lektion++; darfKlopfen(app.spiel, 0) && ziehe({ typ: 'klopfen', spieler: 0 }); };
$('b-weiter').onclick = () => echt ? (app.spiel.phase === 'ende' && !halt ? zeigeUebungsende() : uebungNaechster()) : (app.spiel.phase === 'geworfen' ? zeigeGeworfen() : zeigeErgebnis());
$('meldung').onclick = () => schritt()?.art === 'sag' && uebungNaechster();   // die ganze Blase blättert weiter
$('b-tipp').onclick = () => {
  if (echt && schritt()?.art === 'frage') { hilfe = true; hinweis = schritt().hilfe; return male(); }
  if (echt) return uebungNaechster();
  const s = app.spiel, karte = s.phase === 'spiel';
  tipp = null; hinweis = karte ? 'Ich überlege …' : 'Ich schaue mir deine Karten an …';
  male();
  // Erst die Meldung zeigen, dann rechnen
  setTimeout(() => {
    if (hinweis === '' || app.spiel.stiche !== s.stiche && app.spiel.stiche.length !== s.stiche.length || app.spiel.phase !== s.phase || app.spiel.dran !== s.dran) return;
    const v = blick(app.spiel, 0);
    if (karte) {
      const t = tippMitGrund(v, NAMEN);
      tipp = t.k.id; hinweis = `Tipp: ${kartenname(t.k)}. ${t.text}`;
    } else if (s.phase === 'solo') {
      const u = (vorschlag && urteile[vorschlag]) || soloTipp(v);
      urteile[u.art] = u; vorschlag = u.art;
      hinweis = u.stufe === 'nein' ? `Tipp: Lieber kein Solo. ${u.kurz ?? `Am ehesten ginge noch ein ${SOLONAME[u.art]}. ${u.text}`}` : `Tipp: ${SOLONAME[u.art]}${u.stufe === 'riskant' ? ' ist möglich, aber riskant' : ''}. ${u.text}`;
    } else hinweis = `Tipp: ${(s.phase === 'ansage' ? hochzeitTipp : koenigeTipp)(v).text}`;
    male();
  }, 30);
};
$('b-letzter').onclick = zeigeLetzten;
$('b-punkte').onclick = zeigePunkte;
$('b-spick').onclick = zeigeTruempfe;
$('b-regeln').onclick = zeigeHilfe;
$('b-menue').onclick = zumStart;
$('b-zettel').onclick = zeigePunkte;
$('b-schrift').onclick = $('b-schrift2').onclick = zeigeSchrift;
$('b-haus').onclick = () => zeigeRegeln();
$('b-gehts').onclick = zeigeHilfe;
$('b-uebung').onclick = () => (mussProfil() ? zeigeProfil() : zeigeSchule());
$('b-los').onclick = () => {
  if (mussProfil()) return zeigeProfil();
  if (!app.spiel) return neueRunde();
  const weitergeben = vorbei();
  zumTisch();
  weitergeben ? geben((app.spiel.geber + 1) % 4) : weiter();
};
$('b-neu').onclick = () => dialog('Neue Runde?', '<p>Ihr fangt mit einem leeren Punktezettel an. Deine Hausregeln bleiben, wie sie sind.</p>', '<button class="haupt" data-runde>Neue Runde</button><button data-zu>Abbrechen</button>');
$('dlg').addEventListener('click', e => {
  const d = e.target.dataset;
  if ('profilFertig' in d) profilFertig();
  else if (e.target === $('dlg') || 'zu' in d) { if (!mussProfil()) $('dlg').close(); }
  else if ('neu' in d) { $('dlg').close(); geben((app.spiel.geber + 1) % 4); }
  else if (d.reiter) {
    ({ spiel: zeigeHilfe, haus: zeigeRegeln, zettel: zeigePunkte, statistik: zeigeStatistik })[d.reiter]();
    $('dlg').querySelector(`[data-reiter="${d.reiter}"]`).focus();
  }
  else if (d.figur) {
    app.profil.figur = d.figur; sichern(); maleStart(); zeigeFehlt();
    for (const b of $('dlg').querySelectorAll('[data-figur]')) b.setAttribute('aria-pressed', b === e.target);
  }
  else if (d.stufe) {
    app.stufe = d.stufe; sichern(); zeigeFehlt(); stufeNeu();
    for (const b of $('dlg').querySelectorAll('[data-stufe]')) b.setAttribute('aria-pressed', b === e.target);
  }
  else if (d.soloTipp) zeigeSoli(d.soloTipp, true);
  else if ('statNull' in d) dialog('Statistik löschen?', '<p>Alles, was hier über deine Spiele steht, wird gelöscht. Der Punktezettel bleibt.</p>', '<button data-stat-ja>Löschen</button><button class="haupt" data-zu>Behalten</button>');
  else if ('statJa' in d) { app.statistik = leer(); sichern(); zeigeStatistik(); }
  else if (d.solo) { zeigeSoli(d.solo); $('dlg').querySelector(`[data-solo="${d.solo}"]`).focus(); }
  else if (d.soloLos) { $('dlg').close(); if (app.spiel.phase === 'solo' && app.spiel.dran === 0) ziehe({ typ: 'solo', art: d.soloLos }); }
  else if ('nochmal' in d) { $('dlg').close(); geben(app.spiel.geber); }
  else if ('null' in d) dialog('Punktezettel löschen?', '<p>Alle bisherigen Punkte werden gelöscht. Euer laufendes Spiel geht weiter.</p>', '<button data-ja>Löschen</button><button class="haupt" data-zu>Behalten</button>');
  else if ('ja' in d) { app.zettel = []; sichern(); amStart() ? maleStart() : male(); $('dlg').close(); }
  else if (d.uebung) { zumStart(); $('dlg').close(); uebungStart(+d.uebung); }
  else if (d.seite) { if (echt) zumStart(); zeigeSeite(...d.seite.split('-').map(Number)); }
  else if ('schule' in d) zeigeSchule();
  else if ('gesperrt' in d) { const p = $('dlg').querySelector('.antwort'); if (!getippt.length) p.textContent = 'Beantworte zuerst die Frage.'; }
  else if (d.schrift) { setzeSchrift(+d.schrift); sichern(); }
  else if ('spicken' in d) zeigeSpicken();
  else if ('hausNeu' in d) zeigeRegeln(true);
  else if ('einrichten' in d) zeigeProfil();
  else if ('inhalt' in d) zeigeInhalt();
  else if ('zurfrage' in d) zeigeSeite(...seite);
  else if (d.antwort) { zeigeSeite(...seite, +d.antwort); $('dlg').querySelector(`[data-antwort="${d.antwort}"]`).focus({ preventScroll: true }); $('dlg').querySelector('.antwort').scrollIntoView({ block: 'nearest' }); }
  else if ('uebungLos' in d) { $('dlg').close(); zumStart(); $('b-los').click(); }
  else if ('start' in d) { $('dlg').close(); zumStart(); }
  else if ('runde' in d) { $('dlg').close(); neueRunde(); }
});
$('dlg').addEventListener('input', e => {
  if (e.target.id !== 'p-feld') return;
  app.profil.name = e.target.value.trim().slice(0, 10);
  sichern(); maleStart(); zeigeFehlt();
});
$('dlg').addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.id === 'p-feld') { e.preventDefault(); profilFertig(); }
  if (e.key === 'Escape' && mussProfil()) e.preventDefault();
});
$('dlg').addEventListener('cancel', e => { if (mussProfil()) e.preventDefault(); });
$('dlg').addEventListener('close', () => {
  if (echt && app.spiel.phase === 'ende' && !halt && !amStart()) return zumStart();   // Übungsende weggewischt
  if (mussProfil()) return zeigeProfil();        // auch die Zurück-Geste führt nicht daran vorbei
  if (!app.profil.name && alterName) { app.profil.name = alterName; sichern(); maleStart(); }   // leeres Feld: Name bleibt
});
$('b-profil').onclick = zeigeProfil;
$('dlg').addEventListener('change', e => {
  const d = e.target.dataset;
  if (e.target.id === 'p-feld') return;
  if (d.r) app.regeln[d.r] = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
  else if ('tempo' in d) app.tempo = e.target.value;
  else if ('rStufe' in d) { app.stufe = e.target.value; $('r-stufentext').textContent = STUFEN[app.stufe].text; stufeNeu(); }
  $('r-info').textContent = 'Deine Änderung gilt ab dem nächsten Spiel.';
  if ('tempo' in d) $('r-info').textContent = 'Das neue Tempo gilt sofort.';
  if ('rStufe' in d) $('r-info').textContent = 'Die neue Stärke gilt sofort.';
  sichern();
});

function start() {
  $('kueste').innerHTML = kueste(); $('runde').innerHTML = runde(); $('faecher').innerHTML = faecher();
  let alt = null;
  try { alt = JSON.parse(localStorage.getItem(SPEICHER)); } catch { /* neu beginnen */ }
  if (alt?.regeln) {
    if (alt.spiel) alt.spiel = { klopfer: [], schwein: null, ...alt.spiel };   // Spielstände aus Version 0.1
    if (!alt.statistik) alt.statistik = ausZettel(alt.zettel ?? []);   // Spielstände vor Version 0.6
    // Version 0.9 hatte für die Bockrunde noch eine Auswahl statt eines Schalters
    for (const r of [alt.regeln, alt.spiel?.regeln]) if (typeof r?.bock === 'string') r.bock = r.bock !== 'aus';
    alt.bock = Math.min(4, alt.bock ?? 0);
    if (alt.spiel && !alt.stufe) alt.stufe = 'mittel';   // vor Version 1.0 gab es nur diese Stufe
    if (!(alt.lehrgang >= 3)) { alt.gelernt = []; alt.schule = {}; }   // mit Version 1.6 ist der Lehrgang neu aufgebaut
    else if (alt.lehrgang === 3) {      // mit Version 1.7 fängt Teil 2 mit Schweinchen an, die Seiten sind verschoben
      alt.gelernt = alt.gelernt.filter(x => !['teil2', 'spiel4'].includes(x)); alt.schule = { ...alt.schule, 2: 0 }; alt.geloest = (alt.geloest ?? []).filter(x => !x.startsWith('2-'));
    }
    alt.lehrgang = 4;
    app = { ...app, ...alt, regeln: { ...STANDARDREGELN, ...alt.regeln } };
    try { if (app.spiel) sicht(app.spiel, 0); } catch { app.spiel = null; /* Spielstand unlesbar */ }
  }
  setzeSchrift();
  maleStart();
  if (mussProfil()) (profilFehlt().length === 3 ? zeigeWillkommen : zeigeProfil)();
}
start();
