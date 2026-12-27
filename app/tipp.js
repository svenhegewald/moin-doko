// Begründet die Karte aus berater.js in ein, zwei einfachen Sätzen. Nutzt nur sicht(), verrät also nichts Verdecktes.
// Reihenfolge der Fragen wie am Tisch: Muss ich? Suche ich einen Partner? Wem gehört der Stich? Komme ich dran? Lohnt es sich?
import { AUGEN, FARBNAME, FOLGE, augen, einerAllein, erlaubt, erlaubteSoli, istTrumpf, istTrumpfass, kartenname, klasse, rang, schlaegt } from './engine.js';
import { lage } from './bots.js';
import { berate, blattProbe, mitVerdacht } from './berater.js';

const farbe = m => (m === 'trumpf' ? 'Trumpf' : FARBNAME[m]);
const istAlte = k => k.f === 'kreuz' && k.w === 'D';
const KURZ = { A: 'das Ass', 10: 'die 10', K: 'der König', D: 'die Dame', B: 'der Bube' };
const preisHoch = k => k.w === 'D' || (k.w === '10' && k.f === 'karo');
const gross = t => t[0].toUpperCase() + t.slice(1);

/** { k, art, text }: empfohlene Karte, Art der Begründung (für Tests) und der Satz dazu */
export function tippMitGrund(v, namen, optionen) {
  const b = berate(v, optionen);
  let [art, text] = grund(mitVerdacht(v), b.k, b.x, namen);
  // 5.4: Wer sein Spiel vermutlich gewinnt, klopft
  if (v.darfKlopfen && b.x && b.x.sieg >= 0.8 * b.x.n) text += ' Du gewinnst vermutlich, also klopf ruhig.';
  return { k: b.k, art, text, regel: b.regel };
}

function grund(v, k, x, namen) {
  const L = lage(v), ich = v.platz, o = v.o, h = v.hochzeit, team = L.team, suche = h?.status === 'offen';
  const wahl = erlaubt(v.hand, v.stich, o), f = klasse(k, o), trumpf = f === 'trumpf', rest = v.hand.filter(y => y !== k);
  const allein = einerAllein(v), solist = allein && team[ich] === 're';
  const spitze = y => !L.offen.some(z => klasse(z, o) === klasse(y, o) && schlaegt(z, y, o));
  const chance = x ? x.ich / x.n : 0, partner = [0, 1, 2, 3].find(p => p !== ich && team[p] && team[p] === team[ich]);
  const partnerHolt = x && !allein && partner !== undefined ? x.partner / x.n : 0;
  const trumpfRest = rest.filter(y => istTrumpf(y, o)), trumpfDraussen = L.offen.filter(y => istTrumpf(y, o)).length;
  const letzteDavon = !trumpf && !rest.some(y => klasse(y, o) === f), findet = m => (m === 'trumpf') === (v.regeln.hochzeit === 'trumpf');
  const fuchs = o.art === 'normal' && !o.schwein && v.regeln.fuchs && !allein && istTrumpfass(k, o);
  // Karo-Asse in fremder Hand (oder eins gerade im Stich) könnten ein noch nicht angesagtes Schweinchen sein
  const asseOffen = L.offen.filter(y => istTrumpfass(y, o)).length, assImStich = v.regeln.schweinchen === 'stich' && v.stich.some(y => istTrumpfass(y.k, o));
  const sauMoeglich = ['stich', 'gelegt'].includes(v.regeln.schweinchen) && !v.schwein && (asseOffen === 2 || asseOffen === 1 && assImStich);
  const hoeher = sauMoeglich ? 'Höher ist bei den anderen höchstens noch ein Schweinchen.' : 'Einen höheren Trumpf hat keiner der anderen mehr.', dannDu = sauMoeglich ? 'Sonst bekommst du' : 'Du bekommst';
  // Fehl-Ass, mit dem man nach einem gewonnenen Stich weitermachen kann (8.1)
  const naechstesAss = rest.find(y => y.w === 'A' && !istTrumpf(y, o) && spitze(y) && !v.stiche.some(t => klasse(t.karten[0].k, o) === y.f) && y.f !== (v.stich[0] && klasse(v.stich[0].k, o)));
  const karlchen = v.regeln.karlchen && !allein && v.stiche.length >= 7 && rest.some(y => y.f === 'kreuz' && y.w === 'B') && !(k.f === 'kreuz' && k.w === 'B');
  const KARLCHEN = 'Den Kreuz-Buben hebst du dir auf. Macht er den letzten Stich, bekommt ihr für Karlchen einen Sonderpunkt.';

  if (v.hand.length === 1) return ['einzige', 'Das ist deine letzte Karte.'];
  if (!x && wahl.some(y => y.f !== k.f || y.w !== k.w)) return sonst();
  if (!x && wahl.length > 1) return ['einzige', 'Du kannst hier nur zwei gleiche Karten spielen, es ist also egal, welche du nimmst.'];
  if (!x) return ['einzige', `Du musst ${farbe(f)} bedienen, und das ist ${trumpf ? 'dein einziger Trumpf' : `dein einziges ${farbe(f)}`}.`];
  return v.stich.length ? nachlegen() : ausspielen();

  /** Den Fuchs dem Partner mitgeben */
  function fuchsZumPartner(sicher) {
    return sicher ? 'Gib deinen Fuchs dazu, dann sind seine 11 Punkte sicher zu Hause.' : 'Gib deinen Fuchs dazu, so bekommt ihr ihn am ehesten nach Hause.';
  }

  function ausspielen() {
    if (suche && h.spieler === ich) {
      const noch = 2 - v.stiche.length;
      if (findet(f) && chance < 0.5)
        return ['partnerSuchen', `Du suchst deinen Partner. Wer diesen Stich bekommt, spielt mit dir zusammen.${AUGEN[k.w] >= 10 ? ` Dann zählen auch deine ${AUGEN[k.w]} Punkte für euch.` : ''}`];
      if (noch > 0) return ['ersterStich', `Diesen Stich kannst du ruhig noch selbst nehmen. Danach hast du noch ${noch === 1 ? 'einen Stich' : 'zwei Stiche'} Zeit, deinen Partner zu finden.`];
    }
    if (suche && h.spieler !== ich && findet(f) && chance >= 0.4)
      return ['partnerWerden', `${namen[h.spieler]} sucht noch einen Partner. Bekommst du diesen Stich, spielt ihr zusammen.`];

    if (trumpf) {
      if (!trumpfDraussen) return ['trumpfSicher', 'Außer dir hat keiner mehr Trumpf. Den Stich bekommst du auf jeden Fall.'];
      const alteOffen = L.offen.filter(istAlte).length, zehnen = v.hand.filter(y => y.f === 'karo' && y.w === '10').length;
      if (fuchs && !h && partner === undefined && zehnen === 2 && v.hand.some(istAlte) && alteOffen === 1)
        return ['staerke', 'Du hast beide Karo-10. Höher als die andere Kreuz-Dame kann also keiner gehen. Damit bekommt dein Partner den Fuchs und weiß, wie stark du bist.'];
      if (istAlte(k) && !allein && !suche && partner === undefined)
        return ['zeigen', 'Mit der Kreuz-Dame zeigst du, wer du bist. Jetzt weiß dein Partner, dass ihr zusammenspielt.'];
      if (fuchs && partner !== undefined && partnerHolt >= 0.35 && partnerHolt > chance)
        return ['fuchsAusspielen', `${namen[partner]} spielt mit dir zusammen und hat gute Chancen auf diesen Stich. So bekommt ihr deinen Fuchs nach Hause.`];
      if (karlchen) return ['karlchen', KARLCHEN];
      if (v.schwein?.offen && v.schwein.spieler !== ich && !allein && team[ich] && team[v.schwein.spieler] && team[v.schwein.spieler] !== team[ich] && asseOffen && AUGEN[k.w] < 10 && k.w !== 'D' && v.hand.some(y => istTrumpf(y, o) && preisHoch(y)))
        return ['schweinLocken', `${namen[v.schwein.spieler]} hat noch ein Schweinchen, und höher geht es nicht. Spiel lieber einen kleinen Trumpf und heb dir die hohen auf.`];
      if (spitze(k)) {
        if (solist) return ['ziehen', `${hoeher} So nimmst du den Gegnern die Trümpfe ab, bis sie deine Fehlfarben nicht mehr abstechen können.`];
        if (partner !== undefined && trumpfRest.length) return ['ziehen', `${hoeher} Spiel ruhig weiter Trumpf, dann können die Gegner eure Fehlfarben bald nicht mehr abstechen.`];
        return naechstesAss ? ['spitzeAss', `${hoeher} ${dannDu} den Stich und kannst danach dein ${kartenname(naechstesAss)} spielen.`]
          : ['spitze', `${hoeher} ${dannDu} den Stich und spielst danach wieder aus.`];
      }
      if (solist) return ['locken', 'Mit diesem Trumpf lockst du die hohen Trümpfe der Gegner heraus. Deine besten hebst du dir auf.'];
      if (partner !== undefined && !L.blank[partner].has('trumpf') && !fuchs && AUGEN[k.w] < 10 && k.w !== 'D' && partnerHolt >= 0.3) {
        const hinten = partner === (ich + 3) % 4;
        return ['kleineGrosse', hinten ? `Die Kleinen holen die Großen. Du spielst einen kleinen Trumpf, und ${namen[partner]} sieht am Schluss, wie hoch es für den Stich sein muss.`
          : `Die Kleinen holen die Großen. Du spielst einen kleinen Trumpf, und ${namen[partner]} geht mit einem hohen drüber.`];
      }
      if (!allein && !suche && partner === undefined && AUGEN[k.w] < 10 && k.w !== 'D')
        return team[ich] === 're' ? ['partnerLocken', 'Jetzt musst du deinen Partner finden. Auf einen kleinen Trumpf zeigt er sich vielleicht mit der anderen Kreuz-Dame.']
          : ['trumpfKlein', 'Ein kleiner Trumpf kostet dich nicht viel. Vielleicht zeigt sich eine Kreuz-Dame, dann weißt du eher, mit wem du zusammenspielst.'];
      if (k.w === 'D') return ['dameVor', 'Mit einer Dame bekommst du oft den Stich. Geht doch jemand drüber, sind nur 3 Punkte weg, und ein hoher Trumpf ist raus.'];
      if (AUGEN[k.w] < 10) return ['trumpfKlein2', `Der Trumpf zählt nur ${AUGEN[k.w]} Punkte. Bekommen die anderen den Stich, ist das nicht schlimm, und deine guten Karten hast du noch.`];
      return sonst();
    }

    const schonGespielt = v.stiche.some(t => klasse(t.karten[0].k, o) === f), ohneTrumpf = !trumpfDraussen;
    if (spitze(k)) {
      if (ohneTrumpf) return ['fehlSicher', `${gross(KURZ[k.w])} ist jetzt die höchste Karte in ${farbe(f)}, und abstechen kann keiner mehr. Den Stich bekommst du auf jeden Fall.`];
      const doppelt = rest.some(y => y.f === k.f && y.w === k.w);
      if (k.w === 'A' && !schonGespielt && chance < 0.5)
        return ['assRiskant', `Das ${farbe(f)}-Ass könnte abgestochen werden. Spiel es trotzdem gleich, denn je länger du wartest, desto eher hat jemand kein ${farbe(f)} mehr.`];
      if (k.w === 'A' && !schonGespielt)
        return doppelt ? ['doppelAss', `Du hast beide ${FARBNAME[f]}-Asse. Damit wartet man nicht, denn später hat eher jemand kein ${farbe(f)} mehr und sticht ab.`]
          : ['fehlAss', `Fehl-Asse spielt man so früh wie möglich. ${farbe(f)} war noch nicht dran, da müssen wahrscheinlich alle bedienen, und du bekommst den Stich.`];
      return ['fehlHoch', `Ein höheres ${farbe(f)} hat keiner der anderen mehr. ${chance >= 0.6 ? 'Den Stich bekommst du wahrscheinlich.' : 'Es könnte aber jemand abstechen, und später wird die Gefahr nur größer.'}`];
    }
    if (partnerHolt >= 0.6) return ['partnerHolt', `Diesen Stich bekommt wahrscheinlich ${namen[partner]}, und ihr spielt zusammen.${AUGEN[k.w] >= 10 ? ` So kommen deine ${AUGEN[k.w]} Punkte nach Hause.` : ''}`];
    if (letzteDavon && trumpfRest.length)
      return ['blankMachen', `Das ist dein einziges ${farbe(f)}. Danach kannst du ${farbe(f)} abstechen.${AUGEN[k.w] >= 10 ? ` Dafür sind die ${AUGEN[k.w]} Punkte vielleicht weg.` : ''}`];
    if (AUGEN[k.w] < 10) return ['fehlKlein', `Die Karte zählt nur ${AUGEN[k.w]} Punkte. Bekommen die anderen den Stich, ist das nicht schlimm, und deine guten Karten hast du noch.`];
    return sonst();
  }

  function nachlegen() {
    const sauSpieler = v.schwein?.offen && v.schwein.spieler !== ich ? v.schwein.spieler : null;
    const muss = klasse(v.stich[0].k, o), hoch = v.stich.reduce((a, b) => (schlaegt(b.k, a.k, o) ? b : a)), name = namen[hoch.p];
    const vorn = y => schlaegt(y, hoch.k, o), sticht = wahl.filter(vorn), gibt = wahl.filter(y => !vorn(y));
    const liegt = augen(v.stich), letzter = v.stich.length === 3, bedient = f === muss, hinter = [1, 2, 3].map(i => (ich + i) % 4).slice(0, 3 - v.stich.length);
    const beiPartner = !suche && team[ich] && team[hoch.p] === team[ich], gegnerHinter = hinter.some(p => team[p] !== team[ich]);
    const billigste = !sticht.some(y => rang(y, o) < rang(k, o) && klasse(y, o) === f);
    const dannAss = naechstesAss ? ` Danach kannst du dein ${kartenname(naechstesAss)} spielen.` : '';

    // Ein Karo-Ass liegt vorn, das fast sicher ein Schweinchen ist (noch nicht angesagt)
    if (v.vermutet && istTrumpfass(hoch.k, o)) {
      const satz = `${name} hat das Karo-Ass freiwillig gespielt, da sind wohl Schweinchen im Spiel.`;
      if (beiPartner) return ['schweinVermutet', `${satz} ${AUGEN[k.w] >= 10 ? 'Dann bekommt ihr den Stich, also gib viele Punkte dazu.' : 'Dann bekommt ihr den Stich, und du kannst deine hohen Trümpfe sparen.'}`];
      return ['schweinVermutet', `${satz} ${muss === f && wahl.some(preisHoch) && !preisHoch(k) ? 'Da kommst du auch mit hohen Trümpfen nicht drüber, also heb sie dir auf.' : AUGEN[k.w] >= 10 ? 'Da kommst du nicht drüber, und sparen kannst du hier kaum.' : 'Da kommst du nicht drüber, also gib möglichst wenig Punkte ab.'}`];
    }
    if (vorn(k)) {
      if (suche && h.spieler !== ich && findet(muss) && chance >= 0.4) return ['partnerWerden', `${namen[h.spieler]} sucht noch einen Partner. Bekommst du diesen Stich, spielt ihr zusammen.`];
      if (beiPartner) {
        if (!gibt.length) return ['mussUeber', `${bedient ? `Du musst ${farbe(muss)} bedienen` : 'Du hast nur noch Trumpf'} und kommst damit immer über die Karte von ${name}. ${AUGEN[k.w] >= 10 ? 'Dann nimm gleich viele Punkte mit.' : 'Nimm die Karte, die du am ehesten entbehren kannst.'}`];
        if (fuchs) return ['fuchsHeim', `Eigentlich übersticht man seinen Partner nicht. Mit dem Fuchs darfst du es, denn so bekommst du ihn nach Hause.`];
        return ['ausnahme', `Eigentlich übersticht man seinen Partner nicht. Hier lohnt es sich aber${naechstesAss ? `, denn danach kannst du dein ${kartenname(naechstesAss)} spielen.`
          : !letzter && gegnerHinter ? ', denn nach dir kommt noch ein Gegner, und so wird der Stich sicherer.' : ', denn danach darfst du ausspielen.'}`];
      }
      if (letzter) {
        const summe = liegt + AUGEN[k.w], fremdesAss = sauMoeglich && assImStich;
        if (fremdesAss) return ['letzterFast', `Nach dir kommt keiner mehr. Du bekommst den Stich mit ${summe} Punkten, es sei denn, das Ass darin ist ein Schweinchen.`];
        if (fuchs) return ['fuchsHeim', `Nach dir kommt keiner mehr. Du bekommst den Stich mit ${summe} Punkten, und dein Fuchs ist zu Hause.`];
        if (karlchen && trumpf) return ['karlchen', KARLCHEN];
        const warum = AUGEN[k.w] >= 10 && !(k.f === 'karo' && trumpf && k.w === '10') ? ` Die ${AUGEN[k.w]} Punkte deiner Karte nimmst du gleich mit.`
          : trumpf && billigste && sticht.some(y => rang(y, o) > rang(k, o)) ? ' Ein höherer Trumpf wäre dafür zu schade.' : '';
        return ['letzterHolt', `Nach dir kommt keiner mehr. Du bekommst den Stich mit ${summe} Punkten.${dannAss || warum}`];
      }
      const drueber = chance >= 0.75 ? 'Da geht wahrscheinlich keiner mehr drüber.' : chance >= 0.45 ? 'Deine Chancen auf den Stich sind gut.' : 'Wer den Stich noch haben will, muss höher gehen.';
      if (!trumpf) return ['fehlDrueber', `${gross(KURZ[k.w])} ist jetzt die höchste Karte im Stich. ${spitze(k) && trumpfDraussen ? 'Den Stich kann dir nur noch jemand mit Trumpf abnehmen.' : drueber}`];
      if (!bedient) return ['stechen', `Du hast kein ${farbe(muss)} und kannst abstechen. ${fuchs && chance >= 0.6 ? 'So bekommst du wahrscheinlich deinen Fuchs nach Hause.' : drueber}`];
      if (karlchen) return ['karlchen', KARLCHEN];
      if (spitze(k)) return ['spitzeDrueber', `${hoeher} ${liegt >= 10 ? `Bei ${liegt} Punkten im Stich lohnt sich das.` : naechstesAss ? `${dannDu} den Stich und kannst danach dein ${kartenname(naechstesAss)} spielen.` : `${dannDu} den Stich und darfst danach ausspielen.`}`];
      if (!gibt.length) return ['mussDrueber', `Du musst Trumpf bedienen, und deine Trümpfe sind alle höher als das, was liegt. ${drueber}`];
      if (liegt >= 10) return ['uebernehmen', `Im Stich liegen schon ${liegt} Punkte, da lohnt es sich, drüberzugehen. ${drueber}`];
      return ['uebernehmen', `Damit hast du erst mal die höchste Karte. ${drueber}${chance >= 0.45 ? dannAss : ''}`];
    }

    if (beiPartner) {
      if (AUGEN[k.w] >= 10 && x.team < 0.5 * x.n) return sonst();
      if (fuchs) return ['fuchsGeben', `Den Stich bekommt ${letzter ? '' : x.team >= 0.9 * x.n ? 'ziemlich sicher ' : 'wahrscheinlich '}${name}, und ihr spielt zusammen. ${fuchsZumPartner(letzter)}`];
      if (AUGEN[k.w] >= 10) return ['schmieren', letzter ? `Den Stich bekommt ${name}, und ihr spielt zusammen. Gib viele Punkte dazu, das nennt man Schmieren.`
        : `${name} hat die höchste Karte, und ihr spielt zusammen. Gib viele Punkte dazu, das nennt man Schmieren.`];
      if (!letzter && gegnerHinter && wahl.some(y => !vorn(y) && AUGEN[y.w] >= 10))
        return ['partnerUnsicher', `${name} hat die höchste Karte, und ihr spielt zusammen. Nach dir kommt aber noch ein Gegner, also gib lieber nicht so viele Punkte dazu.`];
      return ['partnerLassen', `${name} hat die höchste Karte, und ihr spielt zusammen. Den eigenen Partner übersticht man nicht, so spart ihr eure hohen Trümpfe.`];
    }
    if (suche && h.spieler === ich && findet(muss)) return ['partnerSuchen', 'Den Stich lässt du besser jemand anderem. Wer ihn bekommt, spielt mit dir zusammen.'];
    const partnerHinten = partner !== undefined && hinter.includes(partner);
    if (partnerHinten && partnerHolt >= 0.5 && fuchs) return ['fuchsGeben', `${namen[partner]} spielt mit dir zusammen, ist noch dran und bekommt den Stich wahrscheinlich. ${fuchsZumPartner(false)}`];
    if (partnerHinten && partnerHolt >= 0.5) return ['partnerKommt', `${namen[partner]} spielt mit dir zusammen, ist noch dran und bekommt den Stich wahrscheinlich.${AUGEN[k.w] >= 10 ? ` Da kannst du ruhig ${AUGEN[k.w]} Punkte dazugeben.` : ' Du brauchst also nichts Hohes zu spielen.'}`];
    const macheBlank = letzteDavon && trumpfRest.length > 0, minAugen = Math.min(...gibt.map(y => AUGEN[y.w]));
    if (!sticht.length) {
      const nicht = `Gegen die Karte von ${namen[hoch.p]} kommst du nicht an.`;
      if (AUGEN[k.w] === minAugen) return ['nichtZuHolen', `${nicht} Gib also möglichst wenig Punkte ab.${macheBlank && muss !== f ? ` Dein einziges ${farbe(f)} bist du dann auch los.` : ''}`];
      if (trumpf && AUGEN[k.w] < 10 && gibt.some(y => AUGEN[y.w] === minAugen && istTrumpf(y, o) && rang(y, o) > rang(k, o)))
        return ['trumpfSparen', `${nicht} Der kleine Trumpf zählt zwar etwas mehr, dafür hast du den höheren noch für einen eigenen Stich.`];
      if (macheBlank) return ['blankWerden', `${nicht} Das ist aber dein einziges ${farbe(f)}, und danach kannst du ${farbe(f)} abstechen.`];
      return sonst();
    }
    // Ein Gegner mit dem zweiten Schweinchen kommt noch: hohe Trümpfe nicht verheizen
    if (sauSpieler !== null && hinter.includes(sauSpieler) && asseOffen && team[ich] && team[sauSpieler] !== team[ich] && sticht.every(y => istTrumpf(y, o)) && sticht.some(preisHoch))
      return ['schweinKommt', `${namen[sauSpieler]} ist noch dran und hat ein Schweinchen. Da nützt dir auch ein hoher Trumpf nichts, also heb ihn dir auf.`];
    if (karlchen && sticht.some(y => y.f === 'kreuz' && y.w === 'B')) return ['karlchen', KARLCHEN];
    if (macheBlank && !bedient) return ['blankWerden', `Statt abzustechen, wirfst du dein einziges ${farbe(f)} ab. Danach kannst du auch ${farbe(f)} abstechen.`];
    if (AUGEN[k.w] >= 10 && AUGEN[k.w] > minAugen) return sonst();
    if (liegt < 15) return ['lohntNicht', `Im Stich liegen erst ${liegt} Punkte. Dafür ist ${sticht.length === 1 ? KURZ[sticht[0].w] : !sticht.every(y => istTrumpf(y, o)) ? 'deine hohe Karte' : sticht.some(y => 'BK'.includes(y.w)) ? 'dein Trumpf' : 'ein hoher Trumpf'} zu schade.`];
    if (!letzter) return ['zuRiskant', 'Nach dir kann noch jemand höher gehen, dann wäre deine hohe Karte weg. Heb sie dir lieber noch auf.'];
    return ['sparen', 'Mit deiner hohen Karte bekommst du später noch einen eigenen Stich. Gib hier lieber wenig Punkte ab.'];
  }

  function sonst() {
    return ['sonst', 'Eine richtig gute Karte hast du hier nicht. Mit dieser fährst du wahrscheinlich noch am besten.'];
  }
}

// ---- Entscheidungen vor dem Spiel ----
const PROBEN = 40;
const istFarbsolo = art => !!FOLGE[art] && FOLGE[art].length === 11;
/** "in etwa 7 von 10 Fällen" */
const vonZehn = e => { const n = Math.round(10 * e.siege / e.runden); return n === 0 ? 'so gut wie nie' : n === 10 ? 'fast immer' : `in etwa ${n} von 10 Fällen`; };
const nur = e => (Math.round(10 * e.siege / e.runden) ? 'nur ' : '');   // "nur so gut wie nie" sagt keiner
const stiche = n => (Math.round(n) === 1 ? 'einen Stich' : `${Math.round(n)} Stiche`);

/** Faustregeln aus Kapitel 6: Farb-Solo ab 9 Trümpfen, Bilder-Solo höchstens 3 Gegnerstiche, Fleischlosen mindestens 6 Volle */
export function faustregel(hand, art, e) {
  const o = { art, schwein: false }, trumpf = hand.filter(k => istTrumpf(k, o)).length;
  if (istFarbsolo(art)) {
    const n = trumpf === 1 ? 'einen Trumpf' : `${trumpf || 'keine'} Trümpfe`;
    return trumpf >= 9 ? { erfuellt: true, text: `Du hast ${n}. Nach der Faustregel sollten es mindestens 9 sein, das passt also.` } : { erfuellt: false, text: `Du hast ${trumpf ? 'nur ' : ''}${n}. Nach der Faustregel sollten es mindestens 9 sein.` };
  }
  if (art === 'fleischlos') {
    const volle = hand.filter(k => AUGEN[k.w] >= 10).length, heim = Math.round(e.volle);
    return { erfuellt: heim >= 6, text: `${volle === 1 ? 'Du hast nur eine volle Karte.' : `Von deinen ${volle} vollen Karten (Asse und Zehnen) bekommst du etwa ${heim} nach Hause.`} Mindestens 6 sollten es sein.` };
  }
  const g = Math.round(e.gegnerStiche), was = { damen: 'Damen', buben: 'Buben', grand: 'Damen und Buben' }[art];
  return { erfuellt: g <= 3, text: `Du hast ${trumpf} ${trumpf === 1 ? 'Trumpf' : 'Trümpfe'} (${was}). Die Gegner würden etwa ${stiche(g)} bekommen, mehr als 3 sollten es nicht sein.` };
}

/** Urteil über ein Solo: { art, stufe: 'ja'|'riskant'|'nein', text }. Verglichen wird mit einem normalen Spiel. */
export function soloUrteil(v, art, zufall) {
  const e = blattProbe(v, art, PROBEN, zufall), normal = blattProbe(v, 'normal', PROBEN, zufall);
  const quote = e.siege / e.runden, besser = e.punkte > normal.punkte, regel = faustregel(v.hand, art, e);
  const stufe = besser && (quote >= 0.9 || quote >= 0.75 && regel.erfuellt) ? 'ja' : quote >= 0.55 && besser ? 'riskant' : 'nein';
  const trotzdem = stufe === 'ja' && !regel.erfuellt ? 'Trotzdem gewinnst du' : stufe !== 'ja' && regel.erfuellt && quote < 0.75 ? `Trotzdem gewinnst du ${nur(e)}`.trim() : 'Du gewinnst';
  const zusatz = stufe === 'nein' && quote >= 0.55 ? ' Ohne Solo bekommst du mit diesen Karten aber mehr Punkte.' : '';
  return { art, stufe, quote, text: `${regel.text} ${trotzdem} ${vonZehn(e)}.${zusatz}` };
}
/** Das aussichtsreichste erlaubte Solo: erst alle grob, dann das beste genauer */
export function soloTipp(v, zufall) {
  const grob = erlaubteSoli(v.regeln).map(art => ({ art, e: blattProbe(v, art, 10, zufall) })).sort((a, b) => b.e.punkte - a.e.punkte);
  const u = soloUrteil(v, grob[0].art, zufall), farben = grob.filter(x => istFarbsolo(x.art));
  if (u.quote >= 0.25 || !farben.length) return u;
  // Aussichtslos: lieber die einfache Regel erklären als ein beliebiges Solo zerlegen
  const meiste = Math.max(...farben.map(x => v.hand.filter(k => istTrumpf(k, { art: x.art, schwein: false })).length));
  return { ...u, kurz: meiste >= 9 ? `Du hättest zwar ${meiste} Trümpfe, aber zu wenig hohe.` : `Für ein Farb-Solo solltest du mindestens 9 Trümpfe haben, bei dir wären es höchstens ${meiste}. Auch für die anderen Soli reichen deine Karten nicht.` };
}

/** Beide Kreuz-Damen: ansagen oder still allein spielen? { ja: Hochzeit ansagen, text } */
export function hochzeitTipp(v, zufall) {
  const still = blattProbe(v, 'still', PROBEN, zufall), paar = blattProbe(v, 'normal', PROBEN, zufall), n = v.hand.filter(k => istTrumpf(k)).length;
  const ja = !(still.siege / still.runden >= 0.75 && still.punkte > paar.punkte);
  const stark = still.siege / still.runden >= 0.75;
  if (!ja) return { ja, text: `Spiel die stille Hochzeit. Mit ${n} Trümpfen gewinnst du ${vonZehn(still)}, und für dich zählt es dreifach.` };
  return { ja, text: stark ? `Sag die Hochzeit an. Du würdest zwar auch allein ${vonZehn(still)} gewinnen, zu zweit bekommst du aber mehr Punkte.`
    : `Sag die Hochzeit an, zu zweit ist es leichter. Allein gewinnst du mit deinen ${n} Trümpfen ${nur(still)}${vonZehn(still)}.` };
}
/** Fünf Könige: hinwerfen, wenn das Blatt schlecht ist (5.6) */
export function koenigeTipp(v, zufall) {
  const e = blattProbe(v, 'normal', PROBEN, zufall), n = v.hand.filter(k => istTrumpf(k)).length, ja = e.punkte < 0;
  const t = n === 1 ? 'einen Trumpf' : `${n || 'keine'} Trümpfe`;
  return ja ? { ja, text: `Schmeiß hin. Du hast ${n && n <= 6 ? 'nur ' : ''}${t} und gewinnst damit ${nur(e)}${vonZehn(e)}.` }
    : { ja, text: `Spiel ruhig. Du hast ${t} und gewinnst trotz der vielen Könige ${vonZehn(e)}.` };
}
