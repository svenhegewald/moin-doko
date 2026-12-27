// Erzeugt von skript/bauen.mjs aus skript/teil1.md und skript/teil2.md. Bitte dort ändern, nicht hier.
export const ANKUENDIGUNG = [
 "Hast du schon einmal Doppelkopf gespielt?",
 "Wenn nicht, gibt es hier einen Lehrgang, welcher dir das Spiel Schritt für Schritt erklärt. Außerdem kannst du in einigen Probespielen das Gelernte gleich ausprobieren.",
 "Du findest den Lehrgang jederzeit auf dem Startbildschirm."
];
export const TEXTE = {
 "1": {
  "seiten": [
   {
    "nr": 1,
    "titel": "Worum geht es?",
    "text": [
     "Doppelkopf wird zu viert gespielt, und zwar zwei gegen zwei. Jeder Spieler bekommt zehn verdeckte Karten. Reihum legt jeder Spieler eine Karte auf den Tisch, bis alle Karten gespielt sind. Dabei versucht man, zusammen mit seinem Partner möglichst viele Punkte zu bekommen."
    ],
    "bild": {},
    "fragen": []
   },
   {
    "nr": 2,
    "titel": "Die vier Farben",
    "text": [
     "Es gibt vier Spielfarben: Kreuz, Pik, Herz und Karo. Mit der Farbe ist beim Kartenspielen immer das Zeichen gemeint, nicht Rot oder Schwarz. Kreuz und Pik sind also zwei verschiedene Farben, obwohl beide schwarz sind."
    ],
    "bild": {},
    "fragen": []
   },
   {
    "nr": 3,
    "titel": "Die Karten einer Farbe",
    "text": [
     "Zu jeder Farbe gehören fünf Karten: Ass, 10, König, Dame und Bube. Im Bild siehst du als Beispiel die Farbe Herz. Bei Kreuz, Pik und Karo gibt es die gleichen fünf Karten."
    ],
    "bild": {},
    "fragen": []
   },
   {
    "nr": 4,
    "titel": "40 Karten",
    "text": [
     "Insgesamt gibt es 20 verschiedene Karten, jede davon zweimal. Das sind zusammen 40 Karten. Der Geber mischt und verteilt sie vor jedem Spiel. Beim nächsten Spiel ist der Spieler links von ihm der Geber."
    ],
    "bild": {},
    "fragen": []
   },
   {
    "nr": 5,
    "titel": "Was ist ein Stich?",
    "text": [
     "Der Spieler links vom Geber beginnt und legt die erste Karte auf den Tisch. Die anderen legen im Uhrzeigersinn je eine Karte dazu. Diese vier Karten zusammen sind ein Stich. Den Stich bekommt der Spieler mit der höchsten Karte."
    ],
    "bild": {},
    "fragen": []
   },
   {
    "nr": 6,
    "titel": "Wer bekommt den Stich?",
    "text": [
     "Das Pik-Ass ist hier die höchste Karte. Wer es gelegt hat, bekommt den Stich. Er legt die vier Karten verdeckt vor sich ab und beginnt den nächsten Stich. Die Rangfolge der Karten lernst du auf den nächsten Seiten."
    ],
    "bild": {},
    "fragen": []
   },
   {
    "nr": 7,
    "titel": "Trumpf und Fehlfarben",
    "text": [
     "Es gibt zwei Arten von Karten: Trümpfe und Fehlfarben. Trumpf sind alle Damen, alle Buben und alle Karo-Karten. Alle anderen Karten sind Fehlfarben. Jeder Trumpf ist höher als jede Fehlfarbe."
    ],
    "bild": {},
    "fragen": []
   },
   {
    "nr": 8,
    "titel": "Rangfolge der Trümpfe",
    "text": [
     "Der höchste Trumpf ist die Karo-10. Danach kommen die Damen, dann die Buben und zuletzt Karo-Ass und Karo-König. Bei Damen und Buben gilt die Rangfolge Kreuz, Pik, Herz, Karo."
    ],
    "bild": {},
    "fragen": []
   },
   {
    "nr": 9,
    "titel": "Rangfolge der Fehlfarben",
    "text": [
     "Es gibt drei Fehlfarben: Kreuz, Pik und Herz. Zu jeder gehören Ass, 10 und König. Das Ass ist die höchste Karte, danach kommt die 10 und zuletzt der König."
    ],
    "bild": {},
    "fragen": []
   },
   {
    "nr": 10,
    "titel": "Wer bekommt den Stich?",
    "text": [],
    "bild": {},
    "fragen": [
     {
      "nr": "10.1",
      "titel": "",
      "text": "Wiebke beginnt und legt das Kreuz-Ass. Frauke legt die Kreuz-10, du legst den Karo-König und Hinnerk den Kreuz-König. Wer bekommt den Stich? Wenn du unsicher bist, schau auf den Spickzettel.",
      "art": "stich",
      "zeilen": [
       {
        "name": "Wiebke",
        "karte": "Kreuz-Ass",
        "text": "Das Kreuz-Ass ist eine Fehlfarbe. Jeder Trumpf ist höher."
       },
       {
        "name": "Frauke",
        "karte": "Kreuz-10",
        "text": "Die Kreuz-10 ist eine Fehlfarbe. Jeder Trumpf ist höher."
       },
       {
        "name": "Du",
        "karte": "Karo-König",
        "text": "Richtig, du bekommst den Stich! Der Karo-König ist zwar der niedrigste Trumpf, aber trotzdem höher als jede Fehlfarbe.",
        "richtig": true
       },
       {
        "name": "Hinnerk",
        "karte": "Kreuz-König",
        "text": "Der Kreuz-König ist eine Fehlfarbe. Jeder Trumpf ist höher."
       }
      ]
     },
     {
      "nr": "10.2",
      "titel": "",
      "text": "Du hast den Stich bekommen, also beginnst du den nächsten. Du legst das Pik-Ass, Hinnerk einen Pik-König, Wiebke die Pik-10 und Frauke den anderen Pik-König. Wer bekommt den Stich?",
      "art": "stich",
      "zeilen": [
       {
        "name": "Du",
        "karte": "Pik-Ass",
        "text": "Richtig, du bekommst den Stich! Bei den Fehlfarben ist das Ass die höchste Karte.",
        "richtig": true
       },
       {
        "name": "Hinnerk",
        "karte": "Pik-König",
        "text": "Der König ist die niedrigste Karte einer Fehlfarbe."
       },
       {
        "name": "Wiebke",
        "karte": "Pik-10",
        "text": "Die Pik-10 ist höher als der Pik-König, aber niedriger als das Pik-Ass."
       },
       {
        "name": "Frauke",
        "karte": "Pik-König",
        "text": "Der König ist die niedrigste Karte einer Fehlfarbe."
       }
      ]
     },
     {
      "nr": "10.3",
      "titel": "",
      "text": "Du beginnst und legst den Karo-König. Hinnerk legt den Herz-Buben, Wiebke den Karo-Buben und Frauke den Pik-Buben. Wer bekommt den Stich?",
      "art": "stich",
      "zeilen": [
       {
        "name": "Du",
        "karte": "Karo-König",
        "text": "Der Karo-König ist der niedrigste Trumpf."
       },
       {
        "name": "Hinnerk",
        "karte": "Herz-Bube",
        "text": "Der Herz-Bube ist höher als der Karo-Bube, aber der Pik-Bube ist noch höher."
       },
       {
        "name": "Wiebke",
        "karte": "Karo-Bube",
        "text": "Der Karo-Bube ist der niedrigste Bube."
       },
       {
        "name": "Frauke",
        "karte": "Pik-Bube",
        "text": "Richtig, Frauke bekommt den Stich! Bei den Buben gilt die Rangfolge Kreuz, Pik, Herz, Karo. Der Kreuz-Bube ist nicht dabei, also ist der Pik-Bube am höchsten.",
        "richtig": true
       }
      ]
     },
     {
      "nr": "10.4",
      "titel": "",
      "text": "Frauke beginnt und legt den Karo-Buben. Du legst den Kreuz-Buben, Hinnerk die Karo-Dame und Wiebke den Herz-Buben. Wer bekommt den Stich?",
      "art": "stich",
      "zeilen": [
       {
        "name": "Frauke",
        "karte": "Karo-Bube",
        "text": "Der Karo-Bube ist der niedrigste Bube."
       },
       {
        "name": "Du",
        "karte": "Kreuz-Bube",
        "text": "Der Kreuz-Bube ist der höchste Bube, aber jede Dame ist höher."
       },
       {
        "name": "Hinnerk",
        "karte": "Karo-Dame",
        "text": "Richtig, Hinnerk bekommt den Stich! Die Karo-Dame ist die niedrigste Dame, aber trotzdem höher als jeder Bube.",
        "richtig": true
       },
       {
        "name": "Wiebke",
        "karte": "Herz-Bube",
        "text": "Der Herz-Bube ist niedriger als der Kreuz-Bube, und jede Dame ist höher als beide."
       }
      ]
     },
     {
      "nr": "10.5",
      "titel": "",
      "text": "Hinnerk beginnt und legt den Pik-Buben. Wiebke legt die Karo-Dame, Frauke die Herz-Dame und du legst die Pik-Dame. Wer bekommt den Stich?",
      "art": "stich",
      "zeilen": [
       {
        "name": "Hinnerk",
        "karte": "Pik-Bube",
        "text": "Der Pik-Bube ist ein hoher Bube, aber jede Dame ist höher."
       },
       {
        "name": "Wiebke",
        "karte": "Karo-Dame",
        "text": "Die Karo-Dame ist die niedrigste Dame."
       },
       {
        "name": "Frauke",
        "karte": "Herz-Dame",
        "text": "Die Herz-Dame ist höher als die Karo-Dame, aber die Pik-Dame ist noch höher."
       },
       {
        "name": "Du",
        "karte": "Pik-Dame",
        "text": "Richtig, du bekommst den Stich! Bei den Damen gilt die gleiche Rangfolge wie bei den Buben: Kreuz, Pik, Herz, Karo.",
        "richtig": true
       }
      ]
     },
     {
      "nr": "10.6",
      "titel": "",
      "text": "Du beginnst und legst den Kreuz-Buben. Hinnerk legt die Kreuz-Dame, Wiebke die Karo-10 und Frauke den Herz-König. Wer bekommt den Stich?",
      "art": "stich",
      "zeilen": [
       {
        "name": "Du",
        "karte": "Kreuz-Bube",
        "text": "Der Kreuz-Bube ist der höchste Bube, aber jede Dame ist höher."
       },
       {
        "name": "Hinnerk",
        "karte": "Kreuz-Dame",
        "text": "Die Kreuz-Dame ist die höchste Dame. Nur ein Trumpf ist noch höher: die Karo-10."
       },
       {
        "name": "Wiebke",
        "karte": "Karo-10",
        "text": "Richtig, Wiebke bekommt den Stich! Die Karo-10 ist der höchste Trumpf. Keine andere Karte ist höher.",
        "richtig": true
       },
       {
        "name": "Frauke",
        "karte": "Herz-König",
        "text": "Der Herz-König ist eine Fehlfarbe. Jeder Trumpf ist höher."
       }
      ]
     }
    ]
   },
   {
    "nr": 11,
    "titel": "Sonderfall: Zwei gleiche Karten",
    "text": [
     "In den sechs Stichen eben gab es immer nur eine höchste Karte. Jede Karte gibt es aber zweimal. Deshalb kann auch die höchste Karte doppelt im Stich liegen. Dann bekommt den Stich, wer sie zuerst gelegt hat. Ein Beispiel: Wiebke beginnt und legt ein Herz-Ass. Frauke legt den Herz-König, du legst das andere Herz-Ass und Hinnerk die Herz-10. Beide Asse sind gleich hoch, aber Wiebke hat ihres zuerst gelegt. Also bekommt sie den Stich."
    ],
    "bild": {},
    "fragen": []
   },
   {
    "nr": 12,
    "titel": "Was heißt bedienen?",
    "text": [
     "Jetzt kennst du die Rangfolge der Karten. Du darfst aber nicht immer legen, was du willst. Beim Doppelkopf gibt es den Bedienzwang. Diese Regel ist elementar, denn sie bestimmt in jedem Stich, welche Karten du legen darfst.",
     "Die erste Karte eines Stiches entscheidet, was bedient werden muss. Ist sie ein Trumpf, müssen alle Trumpf legen. Welcher Trumpf das ist, spielt keine Rolle. Ist sie eine Fehlfarbe, müssen alle dieselbe Fehlfarbe legen. Wer bedienen kann, muss es auch tun."
    ],
    "bild": {},
    "fragen": []
   },
   {
    "nr": 13,
    "titel": "Trumpf bedienen",
    "text": [
     "Der Herz-Bube wurde ausgespielt. Er ist Trumpf, also musst du Trumpf bedienen. Das geht mit jedem Trumpf, zum Beispiel mit der Karo-10, der Kreuz-Dame oder dem Karo-König. Das Herz-Ass oder den Pik-König darfst du nicht legen, denn sie sind Fehlfarben."
    ],
    "bild": {},
    "fragen": []
   },
   {
    "nr": 14,
    "titel": "Eine Fehlfarbe bedienen",
    "text": [
     "Das Pik-Ass wurde ausgespielt, also musst du Pik bedienen. Das geht mit der Pik-10 und dem Pik-König. Das Kreuz-Ass ist eine andere Fehlfarbe. Auch die Pik-Dame oder den Karo-Buben darfst du nicht legen, denn sie sind Trumpf."
    ],
    "bild": {},
    "fragen": []
   },
   {
    "nr": 15,
    "titel": "Womit bedienst du?",
    "text": [],
    "bild": {},
    "fragen": [
     {
      "nr": "15.1",
      "titel": "Welche Karte musst du legen?",
      "text": "Frauke beginnt und legt den Pik-Buben. Jetzt bist du dran und hast noch vier Karten. Mit welcher musst du bedienen?",
      "art": "karte",
      "zeilen": [
       {
        "name": "Pik-Ass",
        "text": "Der Pik-Bube ist Trumpf, das Pik-Ass ist eine Fehlfarbe. Du musst Trumpf bedienen."
       },
       {
        "name": "Pik-König",
        "text": "Der Pik-Bube ist Trumpf, der Pik-König ist eine Fehlfarbe. Du musst Trumpf bedienen."
       },
       {
        "name": "Herz-Dame",
        "text": "Richtig! Der Pik-Bube ist Trumpf, und die Herz-Dame ist dein einziger Trumpf.",
        "richtig": true
       },
       {
        "name": "Kreuz-10",
        "text": "Der Pik-Bube ist Trumpf, die Kreuz-10 ist eine Fehlfarbe. Du musst Trumpf bedienen."
       }
      ]
     },
     {
      "nr": "15.2",
      "titel": "Welche Karte musst du legen?",
      "text": "Frauke beginnt und legt das Kreuz-Ass. Mit welcher Karte musst du bedienen?",
      "art": "karte",
      "zeilen": [
       {
        "name": "Kreuz-Dame",
        "text": "Die Kreuz-Dame ist Trumpf. Als Erstes wurde aber die Fehlfarbe Kreuz gelegt."
       },
       {
        "name": "Herz-Ass",
        "text": "Das Herz-Ass ist eine andere Fehlfarbe. Du musst Kreuz bedienen."
       },
       {
        "name": "Kreuz-König",
        "text": "Richtig! Kreuz wird mit Kreuz bedient, und der Kreuz-König ist dein einziges Kreuz. Die Kreuz-Dame ist Trumpf.",
        "richtig": true
       },
       {
        "name": "Pik-König",
        "text": "Der Pik-König ist eine andere Fehlfarbe. Du musst Kreuz bedienen."
       }
      ]
     },
     {
      "nr": "15.3",
      "titel": "Welche Karte musst du legen?",
      "text": "Wiebke beginnt und legt das Pik-Ass. Frauke legt den Pik-König. Mit welcher Karte musst du bedienen?",
      "art": "karte",
      "zeilen": [
       {
        "name": "Pik-Bube",
        "text": "Der Pik-Bube ist Trumpf. Als Erstes wurde aber die Fehlfarbe Pik gelegt."
       },
       {
        "name": "Pik-10",
        "text": "Richtig! Pik wird mit Pik bedient, und die Pik-10 ist dein einziges Pik.",
        "richtig": true
       },
       {
        "name": "Kreuz-König",
        "text": "Der Kreuz-König ist eine andere Fehlfarbe. Du musst Pik bedienen."
       },
       {
        "name": "Karo-König",
        "text": "Der Karo-König ist Trumpf. Als Erstes wurde aber die Fehlfarbe Pik gelegt."
       }
      ]
     },
     {
      "nr": "15.4",
      "titel": "Welche Karte musst du legen?",
      "text": "Wiebke beginnt und legt den Karo-König. Frauke legt den Herz-Buben. Mit welcher Karte musst du bedienen?",
      "art": "karte",
      "zeilen": [
       {
        "name": "Herz-Ass",
        "text": "Das Herz-Ass ist eine Fehlfarbe. Der Karo-König ist Trumpf, also musst du Trumpf bedienen."
       },
       {
        "name": "Herz-König",
        "text": "Der Herz-König ist eine Fehlfarbe. Der Karo-König ist Trumpf, also musst du Trumpf bedienen."
       },
       {
        "name": "Kreuz-Dame",
        "text": "Richtig! Der Karo-König ist Trumpf, und die Kreuz-Dame ist dein einziger Trumpf.",
        "richtig": true
       },
       {
        "name": "Kreuz-König",
        "text": "Der Kreuz-König ist eine Fehlfarbe. Der Karo-König ist Trumpf, also musst du Trumpf bedienen."
       }
      ]
     },
     {
      "nr": "15.5",
      "titel": "Welche Karte musst du legen?",
      "text": "Hinnerk beginnt und legt das Herz-Ass. Wiebke legt den Herz-König und Frauke die Herz-10. Mit welcher Karte musst du bedienen?",
      "art": "karte",
      "zeilen": [
       {
        "name": "Herz-Dame",
        "text": "Die Herz-Dame ist Trumpf. Als Erstes wurde aber die Fehlfarbe Herz gelegt."
       },
       {
        "name": "Kreuz-Ass",
        "text": "Das Kreuz-Ass ist eine andere Fehlfarbe. Du musst Herz bedienen."
       },
       {
        "name": "Karo-Ass",
        "text": "Das Karo-Ass ist Trumpf. Als Erstes wurde aber die Fehlfarbe Herz gelegt."
       },
       {
        "name": "Herz-König",
        "text": "Richtig! Herz wird mit Herz bedient, und der Herz-König ist dein einziges Herz.",
        "richtig": true
       }
      ]
     },
     {
      "nr": "15.6",
      "titel": "Welche Karte musst du legen?",
      "text": "Hinnerk beginnt und legt das Kreuz-Ass. Wiebke legt die Kreuz-10. Frauke hat kein Kreuz und legt den Karo-Buben. Mit welcher Karte musst du bedienen?",
      "art": "karte",
      "zeilen": [
       {
        "name": "Herz-Dame",
        "text": "Frauke hat zwar Trumpf gelegt, aber die erste Karte war das Kreuz-Ass. Du musst Kreuz bedienen."
       },
       {
        "name": "Karo-König",
        "text": "Frauke hat zwar Trumpf gelegt, aber die erste Karte war das Kreuz-Ass. Du musst Kreuz bedienen."
       },
       {
        "name": "Pik-10",
        "text": "Die Pik-10 ist eine andere Fehlfarbe. Du musst Kreuz bedienen."
       },
       {
        "name": "Kreuz-König",
        "text": "Richtig! Es zählt immer nur die erste Karte. Das war das Kreuz-Ass, also musst du Kreuz bedienen.",
        "richtig": true
       }
      ]
     },
     {
      "nr": "15.7",
      "titel": "Welche Karte musst du legen?",
      "text": "Wiebke beginnt und legt das Herz-Ass. Frauke legt den Herz-König. Diesmal kannst du mit zwei Karten bedienen. Tippe beide an.",
      "art": "karte",
      "fertig": "Genau, das sind beide! Du darfst dir aussuchen, ob du die Herz-10 oder den Herz-König legst.",
      "zeilen": [
       {
        "name": "Herz-Bube",
        "text": "Der Herz-Bube ist Trumpf. Als Erstes wurde aber die Fehlfarbe Herz gelegt."
       },
       {
        "name": "Herz-10",
        "text": "Richtig! Herz wird mit Herz bedient.",
        "richtig": true
       },
       {
        "name": "Kreuz-Ass",
        "text": "Das Kreuz-Ass ist eine andere Fehlfarbe. Du musst Herz bedienen."
       },
       {
        "name": "Herz-König",
        "text": "Richtig! Herz wird mit Herz bedient.",
        "richtig": true
       }
      ]
     },
     {
      "nr": "15.8",
      "titel": "Welche Karte musst du legen?",
      "text": "Hinnerk beginnt und legt den Karo-Buben. Wiebke legt den Pik-Buben und Frauke die Karo-Dame. Diesmal kannst du mit drei Karten bedienen. Tippe alle drei an.",
      "art": "karte",
      "fertig": "Genau, das sind alle drei! Bei Trumpf darfst du jeden Trumpf legen, egal ob hoch oder niedrig.",
      "zeilen": [
       {
        "name": "Karo-10",
        "text": "Richtig! Die Karo-10 ist der höchste Trumpf.",
        "richtig": true
       },
       {
        "name": "Kreuz-Ass",
        "text": "Das Kreuz-Ass ist eine Fehlfarbe. Der Karo-Bube ist Trumpf, also musst du Trumpf bedienen."
       },
       {
        "name": "Kreuz-Dame",
        "text": "Richtig! Alle Damen sind Trumpf.",
        "richtig": true
       },
       {
        "name": "Karo-König",
        "text": "Richtig! Alle Karo-Karten sind Trumpf.",
        "richtig": true
       }
      ]
     }
    ]
   },
   {
    "nr": 16,
    "titel": "Du kannst nicht bedienen",
    "text": [
     "Bei den Fragen eben konntest du immer bedienen. Oft kann es aber vorkommen, dass du keine passende Karte hast. Dann darfst du eine beliebige Karte legen.",
     "Ein Beispiel: Wiebke beginnt und legt das Pik-Ass. Frauke legt den Pik-König. Jetzt bist du dran, hast aber kein Pik. Du hast zwei Möglichkeiten: Abstechen oder Abwerfen.",
     "Wird mit einem Trumpf begonnen und du hast keinen Trumpf mehr, kannst du nur abwerfen."
    ],
    "bild": {
     "Abstechen": "Du legst einen Trumpf, zum Beispiel den Karo-Buben. Er ist höher als das Pik-Ass. Legt Hinnerk nach dir keinen höheren Trumpf, bekommst du den Stich.",
     "Abwerfen": "Du legst eine andere Fehlfarbe, zum Beispiel den Herz-König. Damit bekommst du den Stich nicht."
    },
    "fragen": []
   },
   {
    "nr": 17,
    "titel": "Abstechen und Abwerfen",
    "text": [],
    "bild": {},
    "fragen": [
     {
      "nr": "17.1",
      "titel": "Womit stichst du ab?",
      "text": "Hinnerk beginnt und legt das Kreuz-Ass. Wiebke legt die Kreuz-10 und Frauke den Kreuz-König. Du hast kein Kreuz und legst die letzte Karte. Mit welcher Karte bekommst du den Stich?",
      "art": "karte",
      "zeilen": [
       {
        "name": "Pik-Ass",
        "text": "Das Pik-Ass ist eine andere Fehlfarbe. Damit wirfst du nur ab, und Hinnerk bekommt den Stich."
       },
       {
        "name": "Herz-10",
        "text": "Die Herz-10 ist eine andere Fehlfarbe. Damit wirfst du nur ab, und Hinnerk bekommt den Stich."
       },
       {
        "name": "Karo-Ass",
        "text": "Richtig! Das Karo-Ass ist Trumpf. Damit stichst du das Kreuz-Ass ab und bekommst den Stich.",
        "richtig": true
       },
       {
        "name": "Pik-König",
        "text": "Der Pik-König ist eine andere Fehlfarbe. Damit wirfst du nur ab, und Hinnerk bekommt den Stich."
       }
      ]
     },
     {
      "nr": "17.2",
      "titel": "Wer bekommt den Stich?",
      "text": "Wiebke beginnt und legt das Pik-Ass. Die anderen haben kein Pik. Frauke legt den Karo-König, du legst den Herz-König und Hinnerk den Herz-Buben. Wer bekommt den Stich?",
      "art": "stich",
      "zeilen": [
       {
        "name": "Wiebke",
        "karte": "Pik-Ass",
        "text": "Das Pik-Ass wurde abgestochen, denn jeder Trumpf ist höher."
       },
       {
        "name": "Frauke",
        "karte": "Karo-König",
        "text": "Frauke hat das Pik-Ass abgestochen. Danach hat Hinnerk aber einen höheren Trumpf gelegt."
       },
       {
        "name": "Du",
        "karte": "Herz-König",
        "text": "Den Herz-König hast du nur abgeworfen. Damit bekommst du den Stich nicht."
       },
       {
        "name": "Hinnerk",
        "karte": "Herz-Bube",
        "text": "Richtig, Hinnerk bekommt den Stich! Frauke und Hinnerk haben beide abgestochen, und der Herz-Bube ist höher als der Karo-König.",
        "richtig": true
       }
      ]
     },
     {
      "nr": "17.3",
      "titel": "Was kannst du tun?",
      "text": "Frauke beginnt und legt den Pik-Buben. Du hast nur noch das Herz-Ass, die Kreuz-10 und den Pik-König. Was kannst du tun?",
      "art": "antwort",
      "zeilen": [
       {
        "name": "Bedienen",
        "text": "Der Pik-Bube ist Trumpf. Du hast keinen Trumpf, also kannst du nicht bedienen. Der Pik-König ist eine Fehlfarbe."
       },
       {
        "name": "Abstechen",
        "text": "Abstechen kann man nur mit einem Trumpf, und du hast keinen."
       },
       {
        "name": "Abwerfen",
        "text": "Richtig! Du hast keinen Trumpf. Deshalb kannst du nur eine Fehlfarbe abwerfen, und den Stich bekommt jemand anders.",
        "richtig": true
       }
      ]
     }
    ]
   },
   {
    "nr": 18,
    "titel": "Wer ist dein Partner?",
    "text": [
     "Wer zusammenspielt, ist in jedem Spiel anders. Die beiden Spieler mit den Kreuz-Damen sind Partner und heißen <b>Re</b>. Die anderen beiden heißen <b>Kontra</b>. Am Anfang weiß man nicht, wer der eigene Partner ist. Das stellt sich erst im Laufe des Spiels heraus."
    ],
    "bild": {},
    "fragen": [
     {
      "nr": "18.1",
      "titel": "Re oder Kontra?",
      "text": "Das sind deine Karten: Karo-10, Kreuz-Dame, Herz-Dame, Pik-Bube, Karo-Bube, Karo-König, Kreuz-Ass, Pik-10, Pik-König und Herz-König. Gehörst du zu Re oder zu Kontra?",
      "art": "antwort",
      "zeilen": [
       {
        "name": "Re",
        "text": "Richtig! Du hast eine Kreuz-Dame, also gehörst du zu Re.",
        "richtig": true
       },
       {
        "name": "Kontra",
        "text": "Schau dir deine Damen noch einmal an. Eine davon ist eine Kreuz-Dame, also gehörst du zu Re."
       }
      ]
     },
     {
      "nr": "18.2",
      "titel": "Und mit diesen Karten?",
      "text": "Diesmal hast du Karo-10, zweimal die Pik-Dame, Herz-Dame, Kreuz-Bube, Karo-Ass, Kreuz-Ass, Kreuz-König, Pik-Ass und Herz-10. Gehörst du zu Re oder zu Kontra?",
      "art": "antwort",
      "zeilen": [
       {
        "name": "Re",
        "text": "Du hast zwar drei Damen, aber keine Kreuz-Dame. Also gehörst du zu Kontra."
       },
       {
        "name": "Kontra",
        "text": "Richtig! Du hast keine Kreuz-Dame. Die anderen Damen und der Kreuz-Bube spielen dabei keine Rolle.",
        "richtig": true
       }
      ]
     },
     {
      "nr": "18.3",
      "titel": "Das Spiel beginnt",
      "text": "Du hast eine Kreuz-Dame und gehörst zu Re. Bisher hat noch keiner eine Karte gelegt. Wer ist dein Partner?",
      "art": "antwort",
      "zeilen": [
       {
        "name": "Wiebke, weil sie mir gegenübersitzt",
        "text": "Wo jemand sitzt, spielt keine Rolle. Es kommt nur auf die Kreuz-Damen an."
       },
       {
        "name": "Hinnerk, weil er neben mir sitzt",
        "text": "Wo jemand sitzt, spielt keine Rolle. Es kommt nur auf die Kreuz-Damen an."
       },
       {
        "name": "Das weiß ich noch nicht",
        "text": "Richtig! Dein Partner hat die andere Kreuz-Dame. Du erfährst es erst, wenn er sie legt.",
        "richtig": true
       }
      ]
     },
     {
      "nr": "18.4",
      "titel": "Die andere Kreuz-Dame",
      "text": "Du hast eine Kreuz-Dame. Du beginnst und legst den Karo-Buben. Hinnerk legt den Herz-Buben, Wiebke den Pik-Buben und Frauke eine Kreuz-Dame. Wer ist dein Partner?",
      "art": "antwort",
      "zeilen": [
       {
        "name": "Hinnerk",
        "text": "Hinnerk hat nur einen Buben gelegt. Achte auf die Kreuz-Dame."
       },
       {
        "name": "Wiebke",
        "text": "Wiebke hat nur einen Buben gelegt. Achte auf die Kreuz-Dame."
       },
       {
        "name": "Frauke",
        "text": "Richtig! Du hast eine Kreuz-Dame und Frauke die andere. Ihr beide seid Re.",
        "richtig": true
       }
      ]
     },
     {
      "nr": "18.5",
      "titel": "Dein Partner im Probespiel",
      "text": "Im Probespiel hattest du keine Kreuz-Dame. Wiebke und Frauke haben je eine gelegt. Wer war also dein Partner?",
      "art": "antwort",
      "zeilen": [
       {
        "name": "Hinnerk",
        "text": "Richtig! Wiebke und Frauke waren Re. Also wart ihr beide Kontra, du und Hinnerk.",
        "richtig": true
       },
       {
        "name": "Wiebke",
        "text": "Wiebke hatte eine Kreuz-Dame und du nicht. Also wart ihr Gegner."
       },
       {
        "name": "Frauke",
        "text": "Frauke hatte eine Kreuz-Dame und du nicht. Also wart ihr Gegner."
       }
      ]
     }
    ]
   },
   {
    "nr": 19,
    "titel": "Was zählen die Karten?",
    "text": [
     "Jede Karte hat einen Zählwert. Dieser ist für alle vier Farben gleich.",
     "Der Zählwert hat nichts mit der Rangfolge zu tun. Ein Bube zählt nur 2 Punkte, obwohl er Trumpf ist und damit höher als ein Fehl-Ass mit 11 Punkten.",
     "Liegen zum Beispiel ein Ass, eine 10 und zwei Könige im Stich, sind das 11 + 10 + 4 + 4, also 29 Punkte. Alle 40 Karten zusammen zählen 240 Punkte. Am Ende zählen die Partner ihre Punkte zusammen."
    ],
    "bild": {},
    "fragen": [],
    "vor": {
     "titel": "Was du schon weißt",
     "text": [
      "Du kennst jetzt die Rangfolge der Karten und weißt, wann du bedienen musst und wann du abstechen oder abwerfen kannst. Außerdem weißt du, wer zu Re und wer zu Kontra gehört.",
      "Aber wer gewinnt eigentlich? Du und Hinnerk habt im Probespiel zusammen fünf von zehn Stichen bekommen. Ob das reicht, kann man noch nicht sagen. Es kommt nämlich nicht auf die Zahl der Stiche an, sondern auf die Punkte darin.",
      "Deshalb lernst du als Nächstes, was die einzelnen Karten zählen."
     ],
     "bild": {},
     "fragen": []
    },
    "tabelle": [
     [
      "Karte",
      "Zählwert"
     ],
     [
      "Ass",
      "11 Punkte"
     ],
     [
      "10",
      "10 Punkte"
     ],
     [
      "König",
      "4 Punkte"
     ],
     [
      "Dame",
      "3 Punkte"
     ],
     [
      "Bube",
      "2 Punkte"
     ]
    ]
   },
   {
    "nr": 20,
    "titel": "Punkte zählen",
    "text": [],
    "bild": {},
    "fragen": [
     {
      "nr": "20",
      "titel": "",
      "text": "Diese vier Karten liegen in einem Stich. Wie viele Punkte zählt er?",
      "art": "antwort",
      "zeilen": [
       {
        "name": "25 Punkte",
        "text": "Das ist zu wenig. Das Ass zählt 11 Punkte, jede 10 zählt 10 und der König 4."
       },
       {
        "name": "35 Punkte",
        "text": "Richtig! 11 + 10 + 4 + 10 sind 35 Punkte.",
        "richtig": true
       },
       {
        "name": "45 Punkte",
        "text": "Das ist zu viel. Das Ass zählt 11 Punkte, jede 10 zählt 10 und der König 4."
       }
      ]
     }
    ]
   },
   {
    "nr": 21,
    "titel": "Wer gewinnt?",
    "text": [
     "Nach zehn Stichen ist das Spiel zu Ende, und jede Partei zählt ihre Punkte. Von den 240 Punkten braucht Re mehr als die Hälfte. Haben beide 120, hat Kontra gewonnen. Wie viele Stiche man bekommen hat, spielt keine Rolle. Es zählen nur die Punkte."
    ],
    "bild": {},
    "fragen": [
     {
      "nr": "21.1",
      "titel": "Wer hat das Probespiel gewonnen?",
      "text": "Jede Partei hat im Probespiel fünf Stiche bekommen. Du und Hinnerk wart Kontra und habt 118 Punkte. Wiebke und Frauke waren Re und haben 122 Punkte. Wer hat gewonnen?",
      "art": "antwort",
      "zeilen": [
       {
        "name": "Du und Hinnerk",
        "text": "Leider nicht. Kontra braucht mindestens 120 Punkte, und ihr habt nur 118."
       },
       {
        "name": "Wiebke und Frauke",
        "text": "Richtig! Re braucht mindestens 121 Punkte, und die beiden haben 122. Euch haben nur 2 Punkte gefehlt.",
        "richtig": true
       },
       {
        "name": "Keiner, es ist unentschieden",
        "text": "Beide haben zwar gleich viele Stiche, aber es zählen nur die Punkte. Ein Unentschieden gibt es beim Doppelkopf nicht."
       }
      ]
     }
    ]
   },
   {
    "nr": 22,
    "titel": "Abrechnung",
    "text": [
     "Nach jedem Spiel wird abgerechnet, wie viel der Sieg wert ist. Dabei geht es nicht mehr um die Zählwerte der Karten. Die Punkte der Abrechnung schreibt man auf und zählt sie über alle Spiele zusammen.",
     "Je weniger Punkte die Verlierer in ihren Stichen haben, desto mehr zählt das Spiel:",
     "Für jede Stufe gibt es einen Punkt. Haben die Verlierer zum Beispiel 50 Punkte, sind das „keine 120“, „keine 90“ und „keine 60“, zusammen also 3 Punkte.",
     "Die Gewinner bekommen diese Punkte als Pluspunkte aufgeschrieben, die Verlierer als Minuspunkte. Gewinnt Kontra, gibt es einen Punkt mehr. Den nennt man „Gegen die Alten“.",
     "Ein Beispiel: Im Probespiel hattet ihr 118 Punkte, du und Hinnerk. Das sind keine 120, also zählt das Spiel 1 Punkt. Wiebke und Frauke bekommen je 1 Pluspunkt, du und Hinnerk je 1 Minuspunkt."
    ],
    "bild": {},
    "fragen": [
     {
      "nr": "22.1",
      "titel": "Re gewinnt",
      "text": "Re hat 155 Punkte, Kontra hat 85. Wie viel zählt das Spiel?",
      "art": "antwort",
      "zeilen": [
       {
        "name": "1 Punkt",
        "text": "„Keine 120“ stimmt. Kontra hat aber auch keine 90, also kommt noch ein Punkt dazu."
       },
       {
        "name": "2 Punkte",
        "text": "Richtig! Mit 85 Punkten hat Kontra keine 120 und keine 90. Das sind 2 Punkte.",
        "richtig": true
       },
       {
        "name": "3 Punkte",
        "text": "„Keine 60“ stimmt hier nicht, denn Kontra hat 85 Punkte."
       }
      ]
     },
     {
      "nr": "22.2",
      "titel": "Kontra gewinnt",
      "text": "Diesmal hat Kontra 130 Punkte, Re hat 110. Wie viel zählt das Spiel?",
      "art": "antwort",
      "zeilen": [
       {
        "name": "1 Punkt",
        "text": "Fast. Weil Kontra gewonnen hat, kommt noch ein Punkt dazu."
       },
       {
        "name": "2 Punkte",
        "text": "Richtig! Re hat keine 120, das ist 1 Punkt. Einer kommt für „Gegen die Alten“ dazu.",
        "richtig": true
       },
       {
        "name": "3 Punkte",
        "text": "Das ist zu viel. Re hat 110 Punkte, dafür gibt es nur 1 Punkt. Dazu kommt einer, weil Kontra gewonnen hat."
       }
      ]
     }
    ],
    "tabelle": [
     [
      "Stufe",
      "Die Verlierer haben",
      "Das Spiel zählt"
     ],
     [
      "Keine 120",
      "weniger als 120 Punkte",
      "1 Punkt"
     ],
     [
      "Keine 90",
      "weniger als 90 Punkte",
      "2 Punkte"
     ],
     [
      "Keine 60",
      "weniger als 60 Punkte",
      "3 Punkte"
     ],
     [
      "Keine 30",
      "weniger als 30 Punkte",
      "4 Punkte"
     ],
     [
      "Schwarz",
      "0 Punkte",
      "5 Punkte"
     ]
    ]
   },
   {
    "nr": 23,
    "titel": "Sonderpunkte",
    "text": [
     "Im zweiten Probespiel habt ihr 3 Punkte bekommen, weil die Gegner keine 60 hatten. Man kann aber noch mehr Punkte sammeln. Für besondere Stiche gibt es nämlich Sonderpunkte."
    ],
    "bild": {},
    "fragen": []
   },
   {
    "nr": 24,
    "titel": "Der Fuchs",
    "text": [
     "So heißt das Karo-Ass. Landet der Fuchs eines Gegners in eurem Stich, habt ihr ihn gefangen und bekommt einen Sonderpunkt. Im Spiel gibt es zwei Füchse, man kann also auch beide fangen.",
     "Deinen eigenen Fuchs legst du am besten in einen Stich, den du oder dein Partner sicher bekommt. Im zweiten Probespiel hast du das schon gemacht: Du hast als Letzter mit dem Karo-Ass abgestochen."
    ],
    "bild": {},
    "fragen": [
     {
      "nr": "24.1",
      "titel": "Was ist hier passiert?",
      "text": "Du und Frauke seid Partner. Du beginnst und legst die Kreuz-Dame. Hinnerk hat nur noch einen Trumpf und muss das Karo-Ass legen. Wiebke legt den Herz-Buben und Frauke den Karo-König. Wer bekommt einen Sonderpunkt?",
      "art": "antwort",
      "zeilen": [
       {
        "name": "Du und Frauke",
        "text": "Richtig! Du hast den Stich bekommen, und darin liegt Hinnerks Fuchs. Ihr habt ihn also gefangen.",
        "richtig": true
       },
       {
        "name": "Hinnerk und Wiebke",
        "text": "Hinnerk hat den Fuchs zwar gelegt, aber du hast den Stich bekommen. Der Sonderpunkt geht an euch."
       },
       {
        "name": "Keiner",
        "text": "Leider falsch. Hinnerk ist euer Gegner, und sein Karo-Ass liegt in deinem Stich. Der Fuchs ist gefangen."
       }
      ]
     },
     {
      "nr": "24.2",
      "titel": "Und wer bekommt ihn hier?",
      "text": "Du und Frauke seid wieder Partner. Hinnerk beginnt und legt die Pik-Dame. Wiebke legt den Karo-Buben und Frauke die Herz-Dame. Du hast nur noch einen Trumpf und musst dein Karo-Ass legen. Wer bekommt einen Sonderpunkt?",
      "art": "antwort",
      "zeilen": [
       {
        "name": "Du und Frauke",
        "text": "Leider falsch. Die Pik-Dame ist die höchste Karte, also bekommt Hinnerk den Stich und damit auch deinen Fuchs."
       },
       {
        "name": "Hinnerk und Wiebke",
        "text": "Richtig! Hinnerk bekommt den Stich mit der Pik-Dame, und darin liegt dein Karo-Ass. Die Gegner haben deinen Fuchs gefangen.",
        "richtig": true
       },
       {
        "name": "Keiner",
        "text": "Leider falsch. Dein Karo-Ass liegt in Hinnerks Stich, und er ist euer Gegner. Der Fuchs ist gefangen."
       }
      ]
     }
    ]
   },
   {
    "nr": 25,
    "titel": "Das Karlchen",
    "text": [
     "So heißt der Kreuz-Bube im letzten Stich. Bekommst du den letzten Stich mit einem Kreuz-Buben, gibt es dafür einen Sonderpunkt. Deshalb hebt man sich einen Kreuz-Buben gern bis zum Schluss auf.",
     "Das kann aber auch schiefgehen. Übersticht ein Gegner deinen Kreuz-Buben im letzten Stich, ist das Karlchen gefangen. Dann bekommen die Gegner den Sonderpunkt."
    ],
    "bild": {},
    "fragen": [
     {
      "nr": "25.1",
      "titel": "Wer bekommt den Sonderpunkt?",
      "text": "Du und Frauke seid Partner, und es ist der letzte Stich. Wiebke beginnt und legt den Karo-Buben. Frauke legt das Herz-Ass, du legst den Kreuz-Buben und Hinnerk den Pik-Buben. Wer bekommt den Sonderpunkt?",
      "art": "antwort",
      "zeilen": [
       {
        "name": "Du und Frauke",
        "text": "Richtig! Dein Kreuz-Bube ist der höchste Trumpf in diesem Stich. Du hast ein Karlchen gemacht.",
        "richtig": true
       },
       {
        "name": "Hinnerk und Wiebke",
        "text": "Leider falsch. Beide haben nur niedrigere Buben gelegt. Den letzten Stich bekommst du, und zwar mit dem Kreuz-Buben."
       },
       {
        "name": "Keiner",
        "text": "Leider falsch. Du bekommst den letzten Stich mit dem Kreuz-Buben. Das ist ein Karlchen, und dafür gibt es einen Sonderpunkt."
       }
      ]
     },
     {
      "nr": "25.2",
      "titel": "Und wer bekommt ihn hier?",
      "text": "Du und Frauke seid Partner, und es ist der letzte Stich. Du beginnst und legst den Kreuz-Buben. Hinnerk legt den Pik-Buben, Wiebke die Karo-Dame und Frauke den Herz-König. Wer bekommt den Sonderpunkt?",
      "art": "antwort",
      "zeilen": [
       {
        "name": "Du und Frauke",
        "text": "Leider nicht. Die Karo-Dame ist höher als dein Kreuz-Bube. Du hast den letzten Stich also nicht bekommen."
       },
       {
        "name": "Hinnerk und Wiebke",
        "text": "Richtig! Wiebke hat deinen Kreuz-Buben mit der Karo-Dame überstochen. Das Karlchen ist gefangen.",
        "richtig": true
       },
       {
        "name": "Keiner",
        "text": "Leider falsch. Ein Gegner hat deinen Kreuz-Buben im letzten Stich überstochen. Dafür gibt es einen Sonderpunkt."
       }
      ]
     }
    ]
   },
   {
    "nr": 26,
    "titel": "Der Doppelkopf",
    "text": [
     "Ein Stich mit mindestens 40 Punkten heißt Doppelkopf, genau wie das Spiel. Wer ihn bekommt, erhält einen Sonderpunkt."
    ],
    "bild": {},
    "fragen": [
     {
      "nr": "26.1",
      "titel": "Welcher Stich ist ein Doppelkopf?",
      "text": "Zähle die Punkte zusammen. In welchem Stich sind mindestens 40?",
      "art": "antwort",
      "zeilen": [
       {
        "name": "Herz-Ass, Herz-10, Karo-Ass, Kreuz-Dame",
        "text": "Das sind 11 + 10 + 11 + 3, also 35 Punkte. Eine Dame zählt zu wenig."
       },
       {
        "name": "Pik-Ass, Pik-10, Pik-Ass, Karo-10",
        "text": "Richtig! 11 + 10 + 11 + 10 sind 42 Punkte. Alle vier Karten sind Asse oder Zehnen.",
        "richtig": true
       },
       {
        "name": "Kreuz-Ass, Kreuz-Ass, Kreuz-10, Kreuz-König",
        "text": "Das sind 11 + 11 + 10 + 4, also 36 Punkte. Mit einem König reicht es nicht."
       }
      ]
     }
    ]
   },
   {
    "nr": 27,
    "titel": "Das Klopfen",
    "text": [
     "Wenn du gute Karten hast und vermutlich gewinnst, kannst du am Anfang klopfen. Damit zählt das Spiel einen Punkt mehr. Das geht nur, bevor die fünfte Karte gelegt wird, also bis zum Ende des ersten Stichs.",
     "Den Punkt bekommen immer die Gewinner, egal wer geklopft hat. Verlierst du, bekommen ihn also die Gegner. Jeder Spieler darf klopfen, und jedes Klopfen zählt einen Punkt."
    ],
    "bild": {},
    "fragen": [
     {
      "nr": "27.1",
      "titel": "Du hast geklopft und gewonnen",
      "text": "Du und Frauke seid Re. Du hast am Anfang geklopft, und ihr habt gewonnen. Die Gegner haben nur 50 Punkte. Wie viele Punkte bekommt ihr?",
      "art": "antwort",
      "zeilen": [
       {
        "name": "3 Punkte",
        "text": "Fast richtig. Keine 120, keine 90 und keine 60 sind 3 Punkte. Der Punkt für das Klopfen fehlt aber noch."
       },
       {
        "name": "4 Punkte",
        "text": "Richtig! Keine 120, keine 90 und keine 60 sind 3 Punkte. Dazu kommt einer für das Klopfen.",
        "richtig": true
       },
       {
        "name": "5 Punkte",
        "text": "Leider falsch. Keine 120, keine 90 und keine 60 sind 3 Punkte. Für das Klopfen kommt nur einer dazu."
       }
      ]
     },
     {
      "nr": "27.2",
      "titel": "Du hast geklopft und verloren",
      "text": "Du hast am Anfang geklopft, aber die Gegner haben gewonnen. Ohne das Klopfen würde das Spiel 2 Punkte zählen. Wie viele Punkte bekommen die Gegner?",
      "art": "antwort",
      "zeilen": [
       {
        "name": "1 Punkt",
        "text": "Durch das Klopfen wird es nicht weniger. Das Spiel zählt immer einen Punkt mehr, egal wer gewinnt."
       },
       {
        "name": "2 Punkte",
        "text": "Der Punkt für das Klopfen fehlt noch. Den bekommen die Gewinner, auch wenn du geklopft hast."
       },
       {
        "name": "3 Punkte",
        "text": "Richtig! Zu den 2 Punkten kommt einer für das Klopfen dazu. Klopf also nur, wenn du vermutlich gewinnst.",
        "richtig": true
       }
      ]
     }
    ]
   }
  ],
  "spiele": {
   "P": {
    "titel": "Erstes Probespiel: Jetzt bist du dran!",
    "ueberleitung": [
     "Du kennst jetzt die Rangfolge der Karten und weißt, wie man bedient, absticht und abwirft. Das reicht schon für ein ganzes Spiel. Probier es gleich aus!"
    ],
    "schritte": [
     [
      "P1",
      "Anfang",
      "Jetzt bist du dran! Versuch, möglichst viele der zehn Stiche zu bekommen. Mehr musst du in diesem Spiel noch nicht beachten."
     ],
     [
      "P2",
      "Trümpfe markiert",
      "Das sind deine zehn Karten. Sechs davon sind Trumpf: die Karo-10, zwei Damen, zwei Buben und der Karo-König."
     ],
     [
      "P3",
      "Fehlfarben markiert",
      "Die anderen vier Karten sind Fehlfarben: Kreuz-Ass, Pik-10, Herz-Ass und Herz-König."
     ],
     [
      "P4",
      "Spickzettel markiert",
      "Oben rechts findest du einen Spickzettel mit der Rangfolge."
     ],
     [
      "P5",
      "Stich 1",
      "Frauke hat gegeben, also beginnst du. Am Anfang legt man gern ein Fehl-Ass, also das Ass einer Fehlfarbe. Die anderen müssen dann meistens bedienen. Leg das Kreuz-Ass."
     ],
     [
      "P6",
      "nach Stich 1",
      "Alle haben Kreuz bedient. Dein Ass war die höchste Karte, also bekommst du den Stich und beginnst den nächsten."
     ],
     [
      "P7",
      "Stich 2",
      "Du hast noch ein Fehl-Ass. Welche Karte legst du?"
     ],
     [
      "P7",
      "Tipp",
      "Leg das Herz-Ass."
     ],
     [
      "P7",
      "andere Karte",
      "Diese Karte darfst du legen. Versuch es aber zuerst mit deinem zweiten Ass."
     ],
     [
      "P8",
      "nach Stich 2",
      "Frauke hat kein Herz und hat dein Ass mit dem Karo-Ass abgestochen. Das kann passieren. Jetzt beginnt sie den nächsten Stich."
     ],
     [
      "P9",
      "Stich 3",
      "Frauke legt das Pik-Ass. Mit welcher Karte musst du bedienen?"
     ],
     [
      "P9",
      "Tipp",
      "Pik wird mit Pik bedient. Du hast nur eins, die Pik-10."
     ],
     [
      "P9",
      "andere Karte",
      "Diese Karte darfst du nicht legen. Du hast noch ein Pik, also musst du es legen."
     ],
     [
      "P10",
      "nach Stich 3",
      "Alle haben Pik bedient, und Fraukes Ass war die höchste Karte. Sie beginnt auch den nächsten Stich."
     ],
     [
      "P11",
      "Stich 4",
      "Frauke legt den Karo-Buben. Er ist Trumpf, also darfst du jeden Trumpf legen. Nach dir kommen aber noch zwei Spieler. Spar dir deine hohen Trümpfe. Welche Karte legst du?"
     ],
     [
      "P11",
      "Tipp",
      "Leg deinen niedrigsten Trumpf, den Karo-König."
     ],
     [
      "P11",
      "anderer Trumpf",
      "Diese Karte darfst du legen. Es geht aber auch mit einem niedrigeren Trumpf."
     ],
     [
      "P11",
      "Fehlfarbe",
      "Diese Karte darfst du nicht legen. Du hast noch Trumpf, also musst du Trumpf bedienen."
     ],
     [
      "P12",
      "nach Stich 4",
      "Wiebke hat die Herz-Dame gelegt, den höchsten Trumpf in diesem Stich. Sie bekommt ihn und beginnt den nächsten."
     ],
     [
      "P13",
      "Stich 5",
      "Wiebke hat das Kreuz-Ass gelegt, und Frauke hat es mit dem Karo-König abgestochen. Du hast auch kein Kreuz. Mit welcher Karte kannst du den Stich noch bekommen?"
     ],
     [
      "P13",
      "Tipp",
      "Du brauchst einen höheren Trumpf als den Karo-König. Der Herz-Bube reicht schon."
     ],
     [
      "P13",
      "anderer Trumpf",
      "Damit geht es auch. Ein niedrigerer Trumpf reicht aber schon."
     ],
     [
      "P13",
      "Fehlfarbe",
      "Diese Karte darfst du legen, aber damit wirfst du nur ab. Den Stich bekommst du nur mit einem Trumpf."
     ],
     [
      "P14",
      "nach Stich 5",
      "Hinnerk hatte noch ein Kreuz und musste bedienen. Dein Herz-Bube ist höher als der Karo-König, also bekommst du den Stich."
     ],
     [
      "P15",
      "Stich 6",
      "Du beginnst wieder. Diesmal legst du einen Trumpf. Welcher ist dein niedrigster?"
     ],
     [
      "P15",
      "Tipp",
      "Buben sind niedriger als Damen. Leg den Kreuz-Buben."
     ],
     [
      "P15",
      "anderer Trumpf",
      "Das ist ein Trumpf, aber nicht dein niedrigster."
     ],
     [
      "P15",
      "Fehlfarbe",
      "Der Herz-König ist eine Fehlfarbe. Gesucht ist ein Trumpf."
     ],
     [
      "P16",
      "nach Stich 6",
      "Hinnerk hat eine Karo-Dame gelegt. Jede Dame ist höher als jeder Bube, also bekommt er den Stich."
     ],
     [
      "P17",
      "Stich 7",
      "Hinnerk hat das Pik-Ass gelegt, und Frauke hat es mit der Karo-10 abgestochen. Du hast kein Pik. Welche Karte legst du?"
     ],
     [
      "P17",
      "Tipp",
      "Fraukes Karo-10 kannst du nicht mehr überstechen. Wirf den Herz-König ab, dann behältst du deine Trümpfe."
     ],
     [
      "P17",
      "Karo-10",
      "Frauke hat ihre Karo-10 zuerst gelegt. Sie bekommt den Stich also trotzdem."
     ],
     [
      "P17",
      "anderer Trumpf",
      "Damit bekommst du den Stich nicht, und der Trumpf ist weg. Wirf lieber eine Fehlfarbe ab."
     ],
     [
      "P18",
      "nach Stich 7",
      "Frauke bekommt den Stich. Du hast den Herz-König abgeworfen und deine Trümpfe behalten."
     ],
     [
      "P19",
      "Stich 8",
      "Frauke legt einen Karo-Buben. Du hast nur noch drei Trümpfe. Welcher ist der niedrigste?"
     ],
     [
      "P19",
      "Tipp",
      "Bei den Damen kommt Pik vor Herz, und die Karo-10 ist am höchsten. Leg die Herz-Dame."
     ],
     [
      "P19",
      "anderer Trumpf",
      "Diese Karte darfst du legen. Es geht aber auch mit einem niedrigeren Trumpf."
     ],
     [
      "P20",
      "nach Stich 8",
      "Wiebke hat die Kreuz-Dame gelegt. Sie ist die höchste Dame, also bekommt Wiebke den Stich."
     ],
     [
      "P21",
      "Stich 9",
      "Wiebke hat das Herz-Ass gelegt, und Frauke hat es mit dem Kreuz-Buben abgestochen. Du hast kein Herz mehr. Mit welcher Karte bekommst du den Stich?"
     ],
     [
      "P21",
      "Tipp",
      "Jede Dame ist höher als der Kreuz-Bube. Leg die Pik-Dame und behalte die Karo-10 für den letzten Stich."
     ],
     [
      "P21",
      "Karo-10",
      "Damit geht es auch. Behalte sie aber für den letzten Stich, die Pik-Dame reicht hier schon."
     ],
     [
      "P22",
      "nach Stich 9",
      "Hinnerk musste Herz bedienen. Deine Pik-Dame ist die höchste Karte, also bekommst du den Stich."
     ],
     [
      "P23",
      "Stich 10",
      "Du hast noch eine Karte, die Karo-10. Einen höheren Trumpf gibt es nicht. Leg sie auf den Tisch."
     ],
     [
      "P24",
      "nach Stich 10",
      "Geschafft, das war dein erstes Spiel! Du hast vier Stiche bekommen!"
     ],
     [
      "P25",
      "Ende",
      "Bisher hast du für dich allein gespielt. Beim Doppelkopf spielen aber immer zwei gegen zwei. Wer dein Partner ist, erfährst du auf der nächsten Seite."
     ]
    ]
   },
   "Z": {
    "titel": "Zweites Probespiel: Mit Partner und Abrechnung",
    "ueberleitung": [
     "Im ersten Probespiel hast du nur auf deine eigenen Stiche geachtet. Inzwischen weißt du, wie du deinen Partner erkennst, was die Karten zählen und wie abgerechnet wird. Im zweiten Probespiel kommt das alles zusammen."
    ],
    "schritte": [
     [
      "Z1",
      "Anfang",
      "Schau dir zuerst deine Karten an. Gehörst du zu Re oder zu Kontra?"
     ],
     [
      "Z2",
      "Kreuz-Dame markiert",
      "Du hast eine Kreuz-Dame, also gehörst du zu Re. Wer die andere hat, weißt du noch nicht. Zum Gewinnen braucht ihr zusammen mindestens 121 Punkte."
     ],
     [
      "Z3",
      "Stich 1",
      "Diesmal hast du gegeben, also beginnt Hinnerk. Er legt das Herz-Ass. Mit welcher Karte musst du bedienen?"
     ],
     [
      "Z3",
      "Tipp",
      "Herz wird mit Herz bedient. Du hast nur eins, den Herz-König."
     ],
     [
      "Z3",
      "andere Karte",
      "Diese Karte darfst du nicht legen. Du hast noch ein Herz, also musst du es legen."
     ],
     [
      "Z4",
      "nach Stich 1",
      "Hinnerks Ass war die höchste Karte. Er bekommt den Stich mit 29 Punkten."
     ],
     [
      "Z5",
      "Stich 2",
      "Hinnerk legt das Kreuz-Ass, und du hast kein Kreuz. Nach dir kommt keiner mehr, also reicht jeder Trumpf. Welcher bringt die meisten Punkte?"
     ],
     [
      "Z5",
      "Tipp",
      "Das Karo-Ass zählt 11 Punkte, mehr als jeder andere Trumpf. Leg es hier, denn überstechen kann es keiner mehr."
     ],
     [
      "Z5",
      "anderer Trumpf",
      "Damit bekommst du den Stich auch. Du hast aber einen Trumpf, der mehr Punkte zählt."
     ],
     [
      "Z5",
      "Fehlfarbe",
      "Damit wirfst du nur ab. Mit einem Trumpf bekommst du den Stich."
     ],
     [
      "Z6",
      "nach Stich 2",
      "Der Stich gehört dir. Er zählt 36 Punkte, und du beginnst den nächsten."
     ],
     [
      "Z7",
      "Stich 3",
      "Jetzt suchst du deinen Partner. Dafür legt man am besten einen kleinen Trumpf. Wer die andere Kreuz-Dame hat, kann sie dann zeigen. Leg den Karo-Buben."
     ],
     [
      "Z8",
      "nach Stich 3",
      "Frauke hat die andere Kreuz-Dame gelegt, sie ist also deine Partnerin! Ihr beide seid Re, Hinnerk und Wiebke sind Kontra."
     ],
     [
      "Z9",
      "Stich 4",
      "Frauke legt das Pik-Ass. Du kannst mit der Pik-10 oder dem Pik-König bedienen. Welche Karte bringt euch mehr Punkte?"
     ],
     [
      "Z9",
      "Tipp",
      "Mit dem Ass bekommt Frauke den Stich wahrscheinlich. Leg die Pik-10, sie zählt 10 Punkte."
     ],
     [
      "Z9",
      "Pik-König",
      "Diese Karte darfst du legen. Die Pik-10 gibt aber mehr Punkte, und Frauke bekommt den Stich wahrscheinlich."
     ],
     [
      "Z9",
      "andere Karte",
      "Diese Karte darfst du nicht legen. Du hast noch Pik, also musst du Pik bedienen."
     ],
     [
      "Z10",
      "nach Stich 4",
      "Der Stich zählt 35 Punkte für euch. Wenn man seinem Partner viele Punkte in den Stich legt, nennt man das Schmieren."
     ],
     [
      "Z11",
      "Stich 5",
      "Frauke legt das Kreuz-Ass. Du hast kein Kreuz. Willst du abstechen oder abwerfen?"
     ],
     [
      "Z11",
      "Tipp",
      "Wahrscheinlich bekommt Frauke den Stich, und der gehört euch beiden. Wirf den Pik-König ab und behalte deine Trümpfe."
     ],
     [
      "Z11",
      "Trumpf",
      "Diese Karte darfst du legen. Den eigenen Partner übersticht man aber eher nicht."
     ],
     [
      "Z12",
      "nach Stich 5",
      "Frauke bekommt den Stich mit 29 Punkten, und du hast alle Trümpfe behalten."
     ],
     [
      "Z13",
      "Stich 6",
      "Frauke legt den Herz-Buben. Nach dir kommen noch beide Gegner. Mit welchem Trumpf bekommt ihr den Stich sicher?"
     ],
     [
      "Z13",
      "Tipp",
      "Leg die Karo-10. Einen höheren Trumpf gibt es nicht."
     ],
     [
      "Z13",
      "anderer Trumpf",
      "Diese Karte darfst du legen. Ganz sicher ist der Stich damit aber nicht."
     ],
     [
      "Z14",
      "nach Stich 6",
      "Frauke hat einen kleinen Trumpf gelegt und du einen hohen. So muss nur einer von euch einen hohen Trumpf hergeben."
     ],
     [
      "Z15",
      "Stich 7",
      "Jetzt machst du es wie Frauke und legst einen kleinen Trumpf. Welcher ist dein niedrigster?"
     ],
     [
      "Z15",
      "Tipp",
      "Leg den Karo-König, er ist der niedrigste Trumpf."
     ],
     [
      "Z15",
      "anderer Trumpf",
      "Diese Karte darfst du legen. Du hast aber einen niedrigeren Trumpf."
     ],
     [
      "Z16",
      "nach Stich 7",
      "Hinnerk hatte die andere Karo-10 und bekommt den Stich. Jetzt sind beide Karo-10 gespielt, also ist deine Kreuz-Dame der höchste Trumpf."
     ],
     [
      "Z17",
      "Stich 8",
      "Hinnerk hat das Pik-Ass gelegt, und Frauke hat es mit der Karo-Dame abgestochen. Du hast nur noch Trümpfe. Mit welchem überstichst du Frauke nicht?"
     ],
     [
      "Z17",
      "Tipp",
      "Jeder Bube ist niedriger als die Karo-Dame. Leg den Kreuz-Buben."
     ],
     [
      "Z17",
      "anderer Trumpf",
      "Damit überstichst du Frauke. Der Stich gehört euch aber schon."
     ],
     [
      "Z18",
      "nach Stich 8",
      "Frauke bekommt den Stich. Er zählt 26 Punkte für euch."
     ],
     [
      "Z19",
      "Stich 9",
      "Frauke legt den Karo-Buben. Du hast noch die Pik-Dame und die Kreuz-Dame. Welche legst du zuerst?"
     ],
     [
      "Z19",
      "Tipp",
      "Leg die Pik-Dame und heb dir die Kreuz-Dame für den letzten Stich auf. Sie ist jetzt der höchste Trumpf."
     ],
     [
      "Z19",
      "Kreuz-Dame",
      "Damit bekommst du den Stich auch. Heb sie dir aber für den letzten Stich auf."
     ],
     [
      "Z20",
      "nach Stich 9",
      "Der Stich gehört euch. Jetzt fehlt nur noch einer."
     ],
     [
      "Z21",
      "Stich 10",
      "Deine letzte Karte ist die Kreuz-Dame. Überstechen kann sie keiner mehr. Leg sie auf den Tisch."
     ],
     [
      "Z22",
      "nach Stich 10",
      "Auch der letzte Stich gehört euch. Jetzt wird abgerechnet."
     ],
     [
      "Z23",
      "Abrechnung",
      "Gewonnen! Du und Frauke habt zusammen 191 Punkte, Hinnerk und Wiebke haben 49. Das sind keine 120, keine 90 und keine 60, also zählt das Spiel 3 Punkte."
     ],
     [
      "Z24",
      "Abrechnung",
      "Du und Frauke bekommt je 3 Pluspunkte, Hinnerk und Wiebke je 3 Minuspunkte."
     ],
     [
      "Z25",
      "Ende",
      "Jetzt weißt du, wie man mit einem Partner spielt und wie abgerechnet wird. Es gibt aber auch noch Sonderpunkte. Wofür, erfährst du auf der nächsten Seite."
     ]
    ]
   },
   "D": {
    "titel": "Drittes Probespiel: Mit Sonderpunkten",
    "ueberleitung": [
     "Fuchs, Karlchen, Doppelkopf und Klopfen kennst du jetzt. Im dritten Probespiel kannst du alle vier Sonderpunkte bekommen. Pass gut auf dein Karo-Ass auf und spar dir den Kreuz-Buben für den letzten Stich."
    ],
    "schritte": [
     [
      "D1",
      "Anfang",
      "Schau dir wieder zuerst deine Karten an. Hast du diesmal auch eine Kreuz-Dame?"
     ],
     [
      "D2",
      "Damen markiert",
      "Du hast zwei Damen, aber keine Kreuz-Dame. Also gehörst du zu Kontra. Wer dein Partner ist, weißt du noch nicht."
     ],
     [
      "D3",
      "Klopfen",
      "Du hast acht Trümpfe, darunter beide Karo-10, und dazu ein Fehl-Ass. Damit gewinnst du vermutlich. Tippe auf „Klopfen“."
     ],
     [
      "D4",
      "nach dem Klopfen",
      "Das Spiel zählt jetzt einen Punkt mehr. Den bekommen am Ende die Gewinner."
     ],
     [
      "D5",
      "Stich 1",
      "Hinnerk hat gegeben, also beginnt Wiebke. Sie legt das Pik-Ass, und Frauke sticht es mit dem Karo-Buben ab. Mit welcher Karte musst du bedienen?"
     ],
     [
      "D5",
      "Tipp",
      "Es zählt die erste Karte, also Pik. Du hast nur eins, den Pik-König."
     ],
     [
      "D5",
      "andere Karte",
      "Diese Karte darfst du nicht legen. Du hast noch ein Pik, also musst du es legen."
     ],
     [
      "D6",
      "nach Stich 1",
      "Frauke hatte kein Pik. Sie bekommt den Stich mit 21 Punkten und beginnt den nächsten."
     ],
     [
      "D7",
      "Stich 2",
      "Frauke legt den Herz-Buben. Nach dir kommen noch zwei Spieler. Du willst keinen hohen Trumpf hergeben und auch nicht viele Punkte. Welchen legst du?"
     ],
     [
      "D7",
      "Tipp",
      "Leg den Pik-Buben, er zählt nur 2 Punkte."
     ],
     [
      "D7",
      "Karo-Ass",
      "Vorsicht, das ist dein Fuchs! Nach dir kommen noch zwei Spieler, und ein Gegner könnte ihn fangen."
     ],
     [
      "D7",
      "Karo-König",
      "Diese Karte darfst du legen. Sie zählt aber 4 Punkte, der Pik-Bube nur 2."
     ],
     [
      "D7",
      "anderer Trumpf",
      "Diese Karte darfst du legen. Heb dir deine hohen Trümpfe aber eher auf."
     ],
     [
      "D7",
      "Fehlfarbe",
      "Diese Karte darfst du nicht legen. Du hast noch Trumpf, also musst du Trumpf bedienen."
     ],
     [
      "D8",
      "nach Stich 2",
      "Hinnerk hat eine Kreuz-Dame gelegt, er gehört also zu Re. Du bist Kontra, damit ist er dein Gegner."
     ],
     [
      "D9",
      "Stich 3",
      "Hinnerk legt das Herz-Ass, danach kommen zwei Herz-10. Das sind schon 31 Punkte! Du hast kein Herz und legst als Letzter. Womit wird der Stich zum Doppelkopf?"
     ],
     [
      "D9",
      "Tipp",
      "Es fehlen noch 9 Punkte. Das Karo-Ass zählt 11, und überstechen kann es keiner mehr."
     ],
     [
      "D9",
      "Karo-10",
      "Damit wäre es auch ein Doppelkopf. Das Karo-Ass zählt aber noch mehr, und dein Fuchs ist hier sicher."
     ],
     [
      "D9",
      "anderer Trumpf",
      "Damit bekommst du den Stich, aber für einen Doppelkopf reicht es nicht. Du brauchst 40 Punkte."
     ],
     [
      "D9",
      "Kreuz-Ass",
      "Damit wirfst du nur ab, und Hinnerk bekommt den Doppelkopf."
     ],
     [
      "D10",
      "nach Stich 3",
      "Doppelkopf! Der Stich zählt 42 Punkte, und du bekommst einen Sonderpunkt. Dein Fuchs ist auch zu Hause."
     ],
     [
      "D11",
      "Stich 4",
      "Du beginnst den nächsten Stich. Du hast noch ein Fehl-Ass. Welche Karte legst du?"
     ],
     [
      "D11",
      "Tipp",
      "Leg das Kreuz-Ass, solange die anderen noch Kreuz bedienen müssen."
     ],
     [
      "D11",
      "andere Karte",
      "Diese Karte darfst du legen. Versuch es aber zuerst mit deinem Fehl-Ass."
     ],
     [
      "D12",
      "nach Stich 4",
      "Alle haben Kreuz bedient. Der Stich zählt 29 Punkte, und du beginnst wieder."
     ],
     [
      "D13",
      "Stich 5",
      "Der andere Fuchs ist noch im Spiel. Willst du ihn fangen, brauchst du einen Trumpf, den keiner überstechen kann. Welcher ist das?"
     ],
     [
      "D13",
      "Tipp",
      "Einen höheren Trumpf als die Karo-10 gibt es nicht. Leg eine davon."
     ],
     [
      "D13",
      "andere Karte",
      "Diese Karte darfst du legen. Sicher ist der Stich aber nur mit der Karo-10."
     ],
     [
      "D14",
      "nach Stich 5",
      "Fuchs gefangen! Hinnerk musste Trumpf bedienen und hatte nur noch sein Karo-Ass. Dafür gibt es noch einen Sonderpunkt."
     ],
     [
      "D15",
      "Stich 6",
      "Jetzt willst du wissen, wer die andere Kreuz-Dame hat. Leg die Pik-Dame. Höher sind nur noch deine eigene Karo-10 und die Kreuz-Dame."
     ],
     [
      "D16",
      "nach Stich 6",
      "Frauke hat die andere Kreuz-Dame. Hinnerk und Frauke sind also Re, und deine Partnerin ist Wiebke!"
     ],
     [
      "D17",
      "Stich 7",
      "Frauke legt den Pik-Buben. Dein Kreuz-Bube wäre höher, aber den brauchst du noch für ein Karlchen. Womit überstichst du sie stattdessen?"
     ],
     [
      "D17",
      "Tipp",
      "Jede Dame ist höher als jeder Bube. Leg die Pik-Dame und behalte die Karo-10."
     ],
     [
      "D17",
      "Karo-10",
      "Damit bekommst du den Stich auch. Die Pik-Dame reicht hier aber schon."
     ],
     [
      "D17",
      "Kreuz-Bube",
      "Diese Karte darfst du legen. Dann kannst du am Ende aber kein Karlchen mehr machen."
     ],
     [
      "D17",
      "Karo-König",
      "Diese Karte darfst du legen. Sie ist aber niedriger als der Pik-Bube."
     ],
     [
      "D18",
      "nach Stich 7",
      "Der Stich gehört euch. Er zählt 18 Punkte, und du beginnst den nächsten."
     ],
     [
      "D19",
      "Stich 8",
      "Jetzt kann dir Wiebke helfen. Leg einen kleinen Trumpf, den sie übernehmen kann. Welchen nimmst du?"
     ],
     [
      "D19",
      "Tipp",
      "Leg den Karo-König, er ist dein niedrigster Trumpf. Karo-10 und Kreuz-Bube behältst du."
     ],
     [
      "D19",
      "andere Karte",
      "Diese Karte darfst du legen. Du brauchst sie aber noch für die letzten beiden Stiche."
     ],
     [
      "D20",
      "nach Stich 8",
      "Das hat geklappt. Wiebke hat die Herz-Dame gelegt und bekommt den Stich mit 19 Punkten für euch."
     ],
     [
      "D21",
      "Stich 9",
      "Wiebke legt noch eine Herz-Dame. Du hast die Karo-10 und den Kreuz-Buben. Welche Karte legst du, damit du am Ende ein Karlchen machen kannst?"
     ],
     [
      "D21",
      "Tipp",
      "Leg die Karo-10 und heb dir den Kreuz-Buben auf. Hier überstichst du deine Partnerin ausnahmsweise."
     ],
     [
      "D21",
      "Kreuz-Bube",
      "Diese Karte darfst du legen. Ein Karlchen gibt es aber nur, wenn du den Kreuz-Buben im letzten Stich legst."
     ],
     [
      "D22",
      "nach Stich 9",
      "Der Stich zählt 28 Punkte für euch. Jetzt hat keiner der anderen noch einen Trumpf."
     ],
     [
      "D23",
      "Stich 10",
      "Der letzte Stich! Überstechen kann dich keiner mehr. Leg den Kreuz-Buben."
     ],
     [
      "D24",
      "nach Stich 10",
      "Karlchen! Du hast den letzten Stich mit dem Kreuz-Buben bekommen. Dafür gibt es noch einen Sonderpunkt. Jetzt wird abgerechnet."
     ],
     [
      "D25",
      "Abrechnung",
      "Gewonnen! Du und Wiebke habt zusammen 195 Punkte, Hinnerk und Frauke haben 45."
     ],
     [
      "D26",
      "Abrechnung, Tabelle",
      "Keine 120: 1 / Keine 90: 1 / Keine 60: 1 / Gegen die Alten: 1 / Geklopft: 1 / Doppelkopf: 1 / Fuchs gefangen: 1 / Karlchen: 1 / Zusammen: 8 Punkte"
     ],
     [
      "D27",
      "Abrechnung",
      "Du und Wiebke bekommt je 8 Pluspunkte, Hinnerk und Frauke je 8 Minuspunkte."
     ],
     [
      "D28",
      "Ende",
      "Ohne die Sonderpunkte und das Klopfen wären es nur 4 Punkte gewesen. Du siehst also, wie sehr sie sich lohnen."
     ]
    ]
   }
  },
  "abschluss": {
   "titel": "Du kannst Doppelkopf!",
   "text": [
    "Du hast den ersten Teil des Lehrgangs geschafft! Jetzt hilft nur noch Übung. Am besten spielst du erst ein paar Runden auf der Stufe „Leicht“.",
    "Manchmal kommt auch ein Schweinchen, eine Hochzeit oder ein Solo vor. Was das ist, lernst du in Teil 2."
   ],
   "bild": {},
   "fragen": []
  }
 },
 "2": {
  "seiten": [
   {
    "nr": 1,
    "titel": "Schweinchen",
    "text": [
     "Du kennst das Karo-Ass als Fuchs. Hat aber ein Spieler beide Karo-Asse, sind das <b>Schweinchen</b>. Dann sind sie die höchsten Trümpfe, noch höher als die Karo-10. Füchse gibt es in diesem Spiel nicht mehr."
    ],
    "bild": {},
    "fragen": []
   },
   {
    "nr": 2,
    "titel": "Wann erfährst du davon?",
    "text": [
     "Wer Schweinchen hat, behält es zunächst für sich. Die anderen erfahren es erst, wenn das erste Karo-Ass gelegt wurde. Hier hat Frauke beide Karo-Asse und sagt Schweinchen an."
    ],
    "bild": {},
    "fragen": [
     {
      "nr": "2.1",
      "titel": "Wer bekommt den Stich?",
      "text": "Frauke hat beide Karo-Asse. Hinnerk beginnt und legt den Herz-Buben. Wiebke legt die Karo-10, Frauke ein Karo-Ass und du den Pik-Buben. Nachdem du den Pik-Buben gelegt hast, sagt Frauke Schweinchen an. Wer bekommt den Stich?",
      "art": "stich",
      "zeilen": [
       {
        "name": "Hinnerk",
        "karte": "Herz-Bube",
        "text": "Der Herz-Bube ist hier der niedrigste Trumpf."
       },
       {
        "name": "Wiebke",
        "karte": "Karo-10",
        "text": "Normalerweise ist die Karo-10 der höchste Trumpf. Frauke hat aber Schweinchen, und diese sind noch höher."
       },
       {
        "name": "Frauke",
        "karte": "Karo-Ass",
        "text": "Richtig, Frauke bekommt den Stich! Ihr Karo-Ass ist ein Schweinchen und damit höher als die Karo-10.",
        "richtig": true
       },
       {
        "name": "Du",
        "karte": "Pik-Bube",
        "text": "Die Karo-10 und das Karo-Ass sind höher als dein Pik-Bube."
       }
      ]
     },
     {
      "nr": "2.2",
      "titel": "Fuchs oder Schweinchen?",
      "text": "Das sind deine Karten: Karo-10, Kreuz-Dame, Herz-Dame, Pik-Bube, Karo-Ass, Karo-König, Kreuz-Ass, Pik-10, Pik-König und Herz-König. Was ist dein Karo-Ass?",
      "art": "antwort",
      "zeilen": [
       {
        "name": "Ein Fuchs",
        "text": "Richtig! Das andere Karo-Ass hat ein Mitspieler. Also können die Gegner deinen Fuchs fangen.",
        "richtig": true
       },
       {
        "name": "Ein Schweinchen",
        "text": "Leider falsch. Schweinchen hast du nur, wenn du beide Karo-Asse hast."
       },
       {
        "name": "Eine Fehlfarbe",
        "text": "Leider falsch. Alle Karo-Karten sind Trumpf, auch das Karo-Ass."
       }
      ]
     },
     {
      "nr": "2.3",
      "titel": "Das zweite Karo-Ass",
      "text": "Frauke hat Schweinchen. Sie ist deine Gegnerin, beginnt und legt ihr zweites Karo-Ass. Welche Karte legst du am besten?",
      "art": "karte",
      "zeilen": [
       {
        "name": "Karo-10",
        "text": "Das Karo-Ass ist höher. Du verlierst deine Karo-10 und schenkst Frauke 10 Punkte."
       },
       {
        "name": "Kreuz-Dame",
        "text": "Auch die Kreuz-Dame ist niedriger als das Karo-Ass. Behalte sie lieber für einen späteren Stich."
       },
       {
        "name": "Pik-Bube",
        "text": "Richtig! Den Stich bekommst du sowieso nicht. Also legst du einen niedrigen Trumpf, der wenig zählt.",
        "richtig": true
       },
       {
        "name": "Herz-Ass",
        "text": "Das Herz-Ass ist eine Fehlfarbe. Du musst Trumpf bedienen."
       }
      ]
     }
    ]
   },
   {
    "nr": 3,
    "titel": "Beide Kreuz-Damen",
    "text": [
     "Nicht nur die beiden Karo-Asse können bei einem Spieler landen, sondern auch die beiden Kreuz-Damen. Bisher hatten immer zwei Spieler je eine Kreuz-Dame und waren Partner. Hat einer beide, fehlt ihm der Partner.",
     "Dafür gibt es die <b>Hochzeit</b>. Der Spieler sagt vor dem ersten Stich, dass er beide Kreuz-Damen hat, und sucht sich einen Partner."
    ],
    "bild": {},
    "fragen": []
   },
   {
    "nr": 4,
    "titel": "Einen Partner suchen",
    "text": [
     "Dafür hast du die ersten drei Stiche Zeit. Dein Partner wird, wer von den anderen als Erster einen Stich bekommt, der mit einer Fehlfarbe begonnen hat.",
     "Ein Stich, der mit Trumpf begonnen hat, zählt dafür nicht. Auch deine eigenen Stiche zählen nicht. Sobald der Partner feststeht, seid ihr beide Re."
    ],
    "bild": {},
    "fragen": [
     {
      "nr": "4.1",
      "titel": "Der erste Stich",
      "text": "Du spielst eine Hochzeit. Du beginnst und legst das Kreuz-Ass. Hinnerk legt den Kreuz-König, Wiebke die Kreuz-10 und Frauke den anderen Kreuz-König. Wer ist jetzt dein Partner?",
      "art": "antwort",
      "zeilen": [
       {
        "name": "Hinnerk",
        "text": "Leider falsch. Hinnerk hat den Stich nicht bekommen."
       },
       {
        "name": "Wiebke",
        "text": "Leider falsch. Wiebke hat den Stich nicht bekommen."
       },
       {
        "name": "Noch keiner",
        "text": "Richtig! Du hast den Stich selbst bekommen. Dein Partner wird nur, wer dir einen Stich abnimmt.",
        "richtig": true
       }
      ]
     },
     {
      "nr": "4.2",
      "titel": "Der zweite Stich",
      "text": "Du beginnst wieder und legst den Pik-König. Hinnerk legt die Pik-10, Wiebke das Pik-Ass und Frauke den anderen Pik-König. Wer ist jetzt dein Partner?",
      "art": "antwort",
      "zeilen": [
       {
        "name": "Hinnerk",
        "text": "Leider falsch. Hinnerks Pik-10 ist niedriger als Wiebkes Pik-Ass."
       },
       {
        "name": "Wiebke",
        "text": "Richtig! Der Stich hat mit einer Fehlfarbe begonnen, und Wiebke bekommt ihn. Ihr beide seid jetzt Re.",
        "richtig": true
       },
       {
        "name": "Noch keiner",
        "text": "Leider falsch. Der Stich hat mit einer Fehlfarbe begonnen, und ein anderer bekommt ihn. Damit steht dein Partner fest."
       }
      ]
     },
     {
      "nr": "4.3",
      "titel": "Und hier?",
      "text": "Diesmal beginnst du mit dem Karo-Buben. Hinnerk legt den Herz-Buben, Wiebke die Karo-10 und Frauke die Karo-Dame. Wer ist jetzt dein Partner?",
      "art": "antwort",
      "zeilen": [
       {
        "name": "Wiebke",
        "text": "Leider falsch. Wiebke bekommt zwar den Stich, aber er hat mit Trumpf begonnen. Deshalb zählt er nicht."
       },
       {
        "name": "Frauke",
        "text": "Leider falsch. Frauke hat den Stich nicht bekommen, und er hat außerdem mit Trumpf begonnen."
       },
       {
        "name": "Noch keiner",
        "text": "Richtig! Der Karo-Bube ist Trumpf. Es zählt nur ein Stich, der mit einer Fehlfarbe begonnen hat.",
        "richtig": true
       }
      ]
     }
    ]
   },
   {
    "nr": 5,
    "titel": "Kein Partner gefunden",
    "text": [
     "Hat nach drei Stichen noch kein anderer einen Stich bekommen, der mit einer Fehlfarbe begonnen hat, bleibst du allein. Dann spielst du gegen die anderen drei.",
     "Das möchtest du meistens vermeiden. Leg deshalb früh eine niedrige Fehlfarbe, zum Beispiel einen König. Dann bekommt wahrscheinlich ein anderer den Stich und wird dein Partner."
    ],
    "bild": {},
    "fragen": []
   },
   {
    "nr": 6,
    "titel": "Die stille Hochzeit",
    "text": [
     "Du musst eine Hochzeit nicht ansagen. Sagst du nichts, spielst du von Anfang an allein gegen die anderen drei. Das nennt man <b>stille Hochzeit</b>.",
     "Die anderen merken das erst, wenn du auch die zweite Kreuz-Dame legst. Dafür brauchst du aber sehr gute Karten."
    ],
    "bild": {},
    "fragen": [
     {
      "nr": "6.1",
      "titel": "Ansagen oder nicht?",
      "text": "Das sind deine Karten. Was machst du?",
      "art": "antwort",
      "zeilen": [
       {
        "name": "Hochzeit ansagen",
        "text": "Richtig! Du hast nur vier Trümpfe. Damit kannst du nicht allein gegen drei gewinnen und brauchst einen Partner.",
        "richtig": true
       },
       {
        "name": "Nichts sagen",
        "text": "Das ist sehr gewagt. Du hast nur vier Trümpfe und müsstest damit allein gegen drei gewinnen."
       }
      ]
     },
     {
      "nr": "6.2",
      "titel": "Was bedeutet das?",
      "text": "Frauke hat vorhin eine Kreuz-Dame gelegt, und jetzt legt sie auch die zweite. Angesagt hat sie nichts. Was bedeutet das?",
      "art": "antwort",
      "zeilen": [
       {
        "name": "Frauke sucht noch einen Partner",
        "text": "Leider falsch. Dann hätte sie die Hochzeit am Anfang ansagen müssen."
       },
       {
        "name": "Frauke spielt allein",
        "text": "Richtig! Das ist eine stille Hochzeit. Du, Hinnerk und Wiebke seid Partner und spielt gegen Frauke.",
        "richtig": true
       }
      ]
     }
    ]
   },
   {
    "nr": 7,
    "titel": "Das Solo",
    "text": [
     "Bei der stillen Hochzeit spielt einer allein gegen drei. Das geht auch ohne die beiden Kreuz-Damen: Wer sehr gute Karten hat, kann ein <b>Solo</b> ansagen.",
     "Vor jedem Spiel wird reihum gefragt, ob jemand ein Solo spielen will. Der Solospieler beginnt den ersten Stich und braucht mindestens 121 Punkte. Die anderen drei sind Partner."
    ],
    "bild": {},
    "fragen": [
     {
      "nr": "7.1",
      "titel": "Frauke spielt ein Solo",
      "text": "Frauke hat ein Solo angesagt. Du hast eine Kreuz-Dame. Wer ist dein Partner?",
      "art": "antwort",
      "zeilen": [
       {
        "name": "Wer die andere Kreuz-Dame hat",
        "text": "Leider falsch. Beim Solo spielen die Kreuz-Damen dafür keine Rolle."
       },
       {
        "name": "Hinnerk und Wiebke",
        "text": "Richtig! Beim Solo spielen die anderen drei zusammen, egal wer welche Karten hat.",
        "richtig": true
       },
       {
        "name": "Keiner",
        "text": "Leider falsch. Nur Frauke spielt allein. Ihr anderen drei seid Partner."
       }
      ]
     }
    ]
   },
   {
    "nr": 8,
    "titel": "Abrechnung beim Solo",
    "text": [
     "Der Solospieler spielt gegen drei, deshalb zählt das Spiel für ihn dreifach. Zählt es zum Beispiel 4 Punkte und er gewinnt, bekommt er 12 Pluspunkte und die anderen je 4 Minuspunkte. Verliert er, ist es umgekehrt.",
     "Für das Solo gibt es einen Punkt mehr und noch einen für das Klopfen, denn beim Solo ist automatisch geklopft. Dafür gibt es keine Punkte für Fuchs, Karlchen und „Gegen die Alten“."
    ],
    "bild": {},
    "fragen": [
     {
      "nr": "8.1",
      "titel": "Du hast dein Solo gewonnen",
      "text": "Du hast allein gegen die anderen drei gewonnen. Das Spiel zählt 5 Punkte. Wie viele Punkte bekommst du?",
      "art": "antwort",
      "zeilen": [
       {
        "name": "5 Punkte",
        "text": "Leider falsch. So viele Minuspunkte bekommen die anderen. Für dich zählt das Spiel dreifach."
       },
       {
        "name": "10 Punkte",
        "text": "Leider falsch. Für den Solospieler zählt das Spiel nicht doppelt, sondern dreifach."
       },
       {
        "name": "15 Punkte",
        "text": "Richtig! 3 mal 5 sind 15 Punkte. Die anderen bekommen je 5 Minuspunkte.",
        "richtig": true
       }
      ]
     },
     {
      "nr": "8.2",
      "titel": "Frauke hat ihr Solo verloren",
      "text": "Frauke hat ihr Solo verloren, und das Spiel zählt 3 Punkte. Was bekommst du?",
      "art": "antwort",
      "zeilen": [
       {
        "name": "3 Pluspunkte",
        "text": "Richtig! Du, Hinnerk und Wiebke bekommt je 3 Pluspunkte. Frauke bekommt 9 Minuspunkte.",
        "richtig": true
       },
       {
        "name": "9 Pluspunkte",
        "text": "Leider falsch. Dreifach zählt das Spiel nur für Frauke."
       },
       {
        "name": "3 Minuspunkte",
        "text": "Leider falsch. Frauke hat verloren, also hast du mit Hinnerk und Wiebke gewonnen."
       }
      ]
     }
    ]
   },
   {
    "nr": 9,
    "titel": "Das Damen-Solo",
    "text": [
     "Bei den meisten Soli sind andere Karten Trumpf als sonst. Beim <b>Damen-Solo</b> sind es nur die acht Damen. Ihre Rangfolge ist wie immer Kreuz, Pik, Herz, Karo.",
     "Alle anderen Karten sind Fehlfarben, auch Karo. Die Rangfolge ist überall Ass, 10, König und Bube. Ein Bube ist hier also die niedrigste Karte."
    ],
    "bild": {},
    "fragen": [
     {
      "nr": "9.1",
      "titel": "Karo beim Damen-Solo",
      "text": "Du spielst ein Damen-Solo. Du beginnst und legst das Karo-Ass. Hinnerk legt die Karo-10, Wiebke den Karo-König und Frauke den Karo-Buben. Wer bekommt den Stich?",
      "art": "stich",
      "zeilen": [
       {
        "name": "Du",
        "karte": "Karo-Ass",
        "text": "Richtig, du bekommst den Stich! Karo ist hier eine Fehlfarbe, und das Ass ist die höchste Karte.",
        "richtig": true
       },
       {
        "name": "Hinnerk",
        "karte": "Karo-10",
        "text": "Beim Damen-Solo ist die Karo-10 kein Trumpf. Sie ist niedriger als das Karo-Ass."
       },
       {
        "name": "Wiebke",
        "karte": "Karo-König",
        "text": "Der König ist niedriger als das Ass und die 10."
       },
       {
        "name": "Frauke",
        "karte": "Karo-Bube",
        "text": "Der Bube ist beim Damen-Solo die niedrigste Karte einer Fehlfarbe."
       }
      ]
     },
     {
      "nr": "9.2",
      "titel": "Wer sticht ab?",
      "text": "Du spielst wieder ein Damen-Solo. Du beginnst und legst das Pik-Ass. Hinnerk legt den Kreuz-Buben, Wiebke die Karo-Dame und Frauke die Pik-10. Wer bekommt den Stich?",
      "art": "stich",
      "zeilen": [
       {
        "name": "Du",
        "karte": "Pik-Ass",
        "text": "Dein Ass wurde abgestochen, denn einer hat Trumpf gelegt."
       },
       {
        "name": "Hinnerk",
        "karte": "Kreuz-Bube",
        "text": "Beim Damen-Solo sind Buben kein Trumpf. Hinnerk hat nur abgeworfen."
       },
       {
        "name": "Wiebke",
        "karte": "Karo-Dame",
        "text": "Richtig, Wiebke bekommt den Stich! Die Karo-Dame ist der einzige Trumpf in diesem Stich.",
        "richtig": true
       },
       {
        "name": "Frauke",
        "karte": "Pik-10",
        "text": "Frauke hat Pik bedient, aber die Pik-10 ist niedriger als das Pik-Ass."
       }
      ]
     },
     {
      "nr": "9.3",
      "titel": "Womit bedienst du?",
      "text": "Wiebke spielt ein Damen-Solo. Hinnerk beginnt und legt den Pik-Buben. Wiebke legt die Pik-10 und Frauke das Pik-Ass. Mit welcher Karte musst du bedienen?",
      "art": "karte",
      "zeilen": [
       {
        "name": "Herz-Bube",
        "text": "Der Herz-Bube ist hier kein Trumpf, sondern ein Herz. Du musst Pik bedienen."
       },
       {
        "name": "Pik-Dame",
        "text": "Die Pik-Dame ist beim Damen-Solo Trumpf. Als Erstes wurde aber die Fehlfarbe Pik gelegt."
       },
       {
        "name": "Pik-König",
        "text": "Richtig! Der Pik-Bube ist hier ein Pik, also musst du Pik bedienen. Das geht nur mit dem Pik-König.",
        "richtig": true
       },
       {
        "name": "Karo-Ass",
        "text": "Das Karo-Ass ist hier eine andere Fehlfarbe. Du musst Pik bedienen."
       }
      ]
     }
    ]
   },
   {
    "nr": 10,
    "titel": "Das Buben-Solo",
    "text": [
     "Das <b>Buben-Solo</b> funktioniert genauso, nur mit den Buben: Trumpf sind nur die acht Buben, wieder in der Rangfolge Kreuz, Pik, Herz, Karo.",
     "Die Damen gehören hier zu den Fehlfarben. Dort gilt die Rangfolge Ass, 10, König und Dame."
    ],
    "bild": {},
    "fragen": [
     {
      "nr": "10.1",
      "titel": "Wer bekommt den Stich?",
      "text": "Du spielst ein Buben-Solo. Du beginnst und legst den Karo-Buben. Hinnerk legt die Kreuz-Dame, Wiebke den Herz-Buben und Frauke die Karo-10. Wer bekommt den Stich?",
      "art": "stich",
      "zeilen": [
       {
        "name": "Du",
        "karte": "Karo-Bube",
        "text": "Der Karo-Bube ist zwar Trumpf, aber der niedrigste. Der Herz-Bube ist höher."
       },
       {
        "name": "Hinnerk",
        "karte": "Kreuz-Dame",
        "text": "Beim Buben-Solo sind Damen kein Trumpf. Hinnerk hat nur abgeworfen."
       },
       {
        "name": "Wiebke",
        "karte": "Herz-Bube",
        "text": "Richtig, Wiebke bekommt den Stich! Der Herz-Bube ist höher als der Karo-Bube.",
        "richtig": true
       },
       {
        "name": "Frauke",
        "karte": "Karo-10",
        "text": "Beim Buben-Solo ist die Karo-10 kein Trumpf. Frauke hat nur abgeworfen."
       }
      ]
     }
    ]
   },
   {
    "nr": 11,
    "titel": "Das Grand-Solo",
    "text": [
     "Beim <b>Grand-Solo</b> sind alle Damen und alle Buben Trumpf. Die Damen sind höher als die Buben.",
     "Die Karo-Karten sind hier eine Fehlfarbe wie Kreuz, Pik und Herz. Das gilt auch für die Karo-10 und das Karo-Ass."
    ],
    "bild": {},
    "fragen": [
     {
      "nr": "11.1",
      "titel": "Wer bekommt den Stich?",
      "text": "Du spielst ein Grand-Solo. Du beginnst und legst den Kreuz-Buben. Hinnerk legt die Karo-10, Wiebke die Karo-Dame und Frauke den Herz-Buben. Wer bekommt den Stich?",
      "art": "stich",
      "zeilen": [
       {
        "name": "Du",
        "karte": "Kreuz-Bube",
        "text": "Der Kreuz-Bube ist der höchste Bube, aber jede Dame ist höher."
       },
       {
        "name": "Hinnerk",
        "karte": "Karo-10",
        "text": "Beim Grand-Solo ist die Karo-10 kein Trumpf. Hinnerk hat nur abgeworfen."
       },
       {
        "name": "Wiebke",
        "karte": "Karo-Dame",
        "text": "Richtig, Wiebke bekommt den Stich! Damen und Buben sind Trumpf, und jede Dame ist höher als jeder Bube.",
        "richtig": true
       },
       {
        "name": "Frauke",
        "karte": "Herz-Bube",
        "text": "Der Herz-Bube ist Trumpf, aber niedriger als der Kreuz-Bube und die Karo-Dame."
       }
      ]
     }
    ]
   },
   {
    "nr": 12,
    "titel": "Das Fleischlosen-Solo",
    "text": [
     "Beim <b>Fleischlosen-Solo</b> gibt es gar keine Trümpfe. In allen vier Farben gilt die Rangfolge Ass, 10, König, Dame, Bube.",
     "Abstechen kann hier also keiner. Den Stich bekommt immer die höchste Karte in der Farbe, mit der er begonnen hat."
    ],
    "bild": {},
    "fragen": [
     {
      "nr": "12.1",
      "titel": "Wer bekommt den Stich?",
      "text": "Du spielst ein Fleischlosen-Solo. Du beginnst und legst die Herz-10. Hinnerk legt die Kreuz-Dame, Wiebke den Herz-König und Frauke das Karo-Ass. Wer bekommt den Stich?",
      "art": "stich",
      "zeilen": [
       {
        "name": "Du",
        "karte": "Herz-10",
        "text": "Richtig, du bekommst den Stich! Er hat mit Herz begonnen, und deine 10 ist die höchste Karte in Herz.",
        "richtig": true
       },
       {
        "name": "Hinnerk",
        "karte": "Kreuz-Dame",
        "text": "Die Kreuz-Dame ist hier kein Trumpf. Hinnerk hat nur abgeworfen."
       },
       {
        "name": "Wiebke",
        "karte": "Herz-König",
        "text": "Wiebke hat Herz bedient, aber der König ist niedriger als die 10."
       },
       {
        "name": "Frauke",
        "karte": "Karo-Ass",
        "text": "Das Karo-Ass ist hier kein Trumpf. Frauke hat nur abgeworfen, denn der Stich hat mit Herz begonnen."
       }
      ]
     }
    ]
   },
   {
    "nr": 13,
    "titel": "Das Farb-Solo",
    "text": [
     "Beim <b>Farb-Solo</b> suchst du dir die Trumpffarbe selbst aus. Damen und Buben bleiben Trumpf, aber statt Karo kommt deine Farbe dazu.",
     "Beim Kreuz-Solo ist zum Beispiel die Kreuz-10 der höchste Trumpf. Kreuz-Ass und Kreuz-König sind die niedrigsten, und Karo ist eine Fehlfarbe. Beim Karo-Solo sind die Trümpfe wie sonst auch.",
     "Schweinchen gibt es hier ebenfalls, und zwar mit den beiden Assen der Trumpffarbe."
    ],
    "bild": {},
    "fragen": [
     {
      "nr": "13.1",
      "titel": "Ein Kreuz-Solo",
      "text": "Du spielst ein Kreuz-Solo. Du beginnst und legst die Pik-Dame. Hinnerk legt den Kreuz-König, Wiebke die Kreuz-10 und Frauke den Herz-Buben. Wer bekommt den Stich?",
      "art": "stich",
      "zeilen": [
       {
        "name": "Du",
        "karte": "Pik-Dame",
        "text": "Die Pik-Dame ist ein hoher Trumpf, aber die Kreuz-10 ist hier noch höher."
       },
       {
        "name": "Hinnerk",
        "karte": "Kreuz-König",
        "text": "Der Kreuz-König ist beim Kreuz-Solo der niedrigste Trumpf."
       },
       {
        "name": "Wiebke",
        "karte": "Kreuz-10",
        "text": "Richtig, Wiebke bekommt den Stich! Beim Kreuz-Solo ist die Kreuz-10 der höchste Trumpf.",
        "richtig": true
       },
       {
        "name": "Frauke",
        "karte": "Herz-Bube",
        "text": "Der Herz-Bube ist Trumpf, aber jede Dame ist höher."
       }
      ]
     },
     {
      "nr": "13.2",
      "titel": "Ein Herz-Solo",
      "text": "Frauke spielt ein Herz-Solo. Hinnerk beginnt und legt das Karo-Ass. Wiebke legt die Karo-10, Frauke den Herz-König und du legst den Karo-König. Wer bekommt den Stich?",
      "art": "stich",
      "zeilen": [
       {
        "name": "Hinnerk",
        "karte": "Karo-Ass",
        "text": "Karo ist beim Herz-Solo eine Fehlfarbe. Das Karo-Ass wurde abgestochen."
       },
       {
        "name": "Wiebke",
        "karte": "Karo-10",
        "text": "Beim Herz-Solo ist die Karo-10 kein Trumpf."
       },
       {
        "name": "Frauke",
        "karte": "Herz-König",
        "text": "Richtig, Frauke bekommt den Stich! Herz ist hier Trumpf. Damit hat sie das Karo-Ass abgestochen.",
        "richtig": true
       },
       {
        "name": "Du",
        "karte": "Karo-König",
        "text": "Du hast Karo bedient, aber der König ist die niedrigste Karte."
       }
      ]
     }
    ]
   },
   {
    "nr": 14,
    "titel": "Wann spielst du ein Solo?",
    "text": [
     "Ein Solo lohnt sich nur mit sehr guten Karten, denn du spielst allein gegen drei. Diese Faustregeln helfen dir:",
     "Wenn du unsicher bist, kannst du dir in der App einen Tipp geben lassen."
    ],
    "bild": {},
    "fragen": [
     {
      "nr": "14.1",
      "titel": "Welches Solo passt?",
      "text": "Das sind deine Karten. Was würdest du damit spielen?",
      "art": "antwort",
      "zeilen": [
       {
        "name": "Damen-Solo",
        "text": "Richtig! Du hast vier hohe Damen und vier Asse. Damit bekommen die Gegner nur wenige Stiche.",
        "richtig": true
       },
       {
        "name": "Buben-Solo",
        "text": "Leider falsch. Du hast keinen einzigen Buben, also hättest du keinen Trumpf."
       },
       {
        "name": "Kein Solo",
        "text": "Für ein Solo sind diese Karten sehr gut. Du hast vier hohe Damen und vier Asse."
       }
      ]
     },
     {
      "nr": "14.2",
      "titel": "Und mit diesen Karten?",
      "text": "Das sind deine Karten. Was würdest du damit spielen?",
      "art": "antwort",
      "zeilen": [
       {
        "name": "Damen-Solo",
        "text": "Leider falsch. Du hast nur zwei Damen und kein einziges Ass. Die Gegner würden viele Stiche bekommen."
       },
       {
        "name": "Fleischlosen-Solo",
        "text": "Leider falsch. Dafür brauchst du viele Asse, und du hast keins."
       },
       {
        "name": "Kein Solo",
        "text": "Richtig! Mit diesen Karten spielst du besser ein normales Spiel mit einem Partner.",
        "richtig": true
       }
      ]
     }
    ],
    "tabelle": [
     [
      "Solo",
      "Faustregel"
     ],
     [
      "Damen, Buben, Grand",
      "Die Gegner bekommen höchstens 3 Stiche."
     ],
     [
      "Farb-Solo",
      "Du hast mindestens 9 Trümpfe."
     ],
     [
      "Fleischlosen-Solo",
      "Du bekommst mindestens 6 Asse und Zehnen nach Hause."
     ]
    ]
   }
  ],
  "spiele": {
   "H": {
    "titel": "Erstes Probespiel: Hochzeit und Schweinchen",
    "ueberleitung": [
     "Jetzt kennst du Schweinchen und die Hochzeit. Im Probespiel hast du beide Kreuz-Damen und suchst dir selbst einen Partner. Achte auch auf die Karo-Asse, vielleicht hat jemand Schweinchen."
    ],
    "schritte": [
     [
      "H1",
      "Anfang",
      "Schau dir deine Karten an. Fällt dir etwas auf?"
     ],
     [
      "H2",
      "Hochzeit ansagen",
      "Du hast beide Kreuz-Damen! Damit du nicht allein spielen musst, suchst du dir einen Partner. Tippe auf „Hochzeit ansagen“."
     ],
     [
      "H3",
      "Stich 1",
      "Du beginnst. Leg zuerst das Kreuz-Ass. Diesen Stich bekommst du wahrscheinlich selbst, dann hast du danach immer noch zwei Stiche Zeit."
     ],
     [
      "H4",
      "nach Stich 1",
      "Du hast 29 Punkte bekommen, aber noch keinen Partner. Es zählt nur ein Stich, den ein anderer bekommt."
     ],
     [
      "H5",
      "Stich 2",
      "Jetzt soll ein anderer den Stich bekommen. Mit welcher Karte in einer Fehlfarbe klappt das am besten?"
     ],
     [
      "H5",
      "Tipp",
      "Leg den Pik-König. Er ist die niedrigste Karte in Pik, und mit einem Ass oder einer 10 bekommt ihn ein anderer."
     ],
     [
      "H5",
      "Herz-10",
      "Diese Karte darfst du legen. Sie zählt aber 10 Punkte, und vielleicht bekommt sie ein späterer Gegner."
     ],
     [
      "H5",
      "Trumpf",
      "Diese Karte darfst du legen. Ein Stich, der mit Trumpf beginnt, bringt dir aber keinen Partner."
     ],
     [
      "H6",
      "nach Stich 2",
      "Hinnerk bekommt den Stich mit dem Pik-Ass. Er ist jetzt dein Partner, und ihr beide seid Re!"
     ],
     [
      "H7",
      "Stich 3",
      "Hinnerk legt einen kleinen Trumpf. Wiebke legt die Karo-Dame und Frauke ein Karo-Ass. Ist das ein Fuchs? Mit welcher Karte könntest du ihn fangen?"
     ],
     [
      "H7",
      "Tipp",
      "Leg die Pik-Dame. Sie ist höher als die Karo-Dame, und deine höheren Trümpfe brauchst du später noch."
     ],
     [
      "H7",
      "Karo-10",
      "Diese Karte darfst du legen. Behalte deine Karo-10 aber lieber noch."
     ],
     [
      "H7",
      "andere Dame",
      "Diese Karte darfst du legen. Nimm aber lieber eine niedrigere Dame."
     ],
     [
      "H7",
      "anderer Trumpf",
      "Diese Karte darfst du legen. Sie ist aber niedriger als die Karo-Dame."
     ],
     [
      "H7",
      "Fehlfarbe",
      "Diese Karte darfst du nicht legen. Du hast noch Trumpf, also musst du Trumpf bedienen."
     ],
     [
      "H8",
      "nach Stich 3",
      "Das war gar kein Fuchs! Frauke hat beide Karo-Asse, also Schweinchen. Ihr Karo-Ass ist der höchste Trumpf, und sie bekommt den Stich."
     ],
     [
      "H9",
      "Stich 4",
      "Frauke beginnt und legt ihr zweites Karo-Ass. Du weißt jetzt, dass sie Schweinchen hat. Welche Karte legst du?"
     ],
     [
      "H9",
      "Tipp",
      "Das Karo-Ass kannst du nicht überstechen. Leg den Herz-Buben, er zählt nur 2 Punkte."
     ],
     [
      "H9",
      "Karo-10",
      "Diese Karte darfst du legen. Das Karo-Ass ist aber höher. Du verlierst deine Karo-10 und schenkst den Gegnern 10 Punkte."
     ],
     [
      "H9",
      "Kreuz-Dame",
      "Diese Karte darfst du legen. Du bekommst den Stich aber nicht und brauchst sie später noch."
     ],
     [
      "H9",
      "Karo-König",
      "Diese Karte darfst du legen. Sie zählt aber 4 Punkte. Du hast einen Trumpf, der weniger zählt."
     ],
     [
      "H9",
      "Kreuz-Bube",
      "Diese Karte darfst du legen. Heb sie dir aber eher für ein Karlchen auf."
     ],
     [
      "H9",
      "Fehlfarbe",
      "Diese Karte darfst du nicht legen. Du hast noch Trumpf, also musst du Trumpf bedienen."
     ],
     [
      "H10",
      "nach Stich 4",
      "Frauke bekommt den Stich, aber du hast deine Karo-10 behalten. Jetzt sind beide Schweinchen weg."
     ],
     [
      "H11",
      "Stich 5",
      "Frauke legt das Kreuz-Ass. Du hast kein Kreuz mehr, und nach dir kommt noch Wiebke. Welcher Trumpf ist jetzt ganz sicher?"
     ],
     [
      "H11",
      "Tipp",
      "Beide Karo-Asse sind weg. Also ist deine Karo-10 jetzt der höchste Trumpf."
     ],
     [
      "H11",
      "Kreuz-Dame",
      "Diese Karte darfst du legen. Wiebke könnte sie aber mit der anderen Karo-10 überstechen."
     ],
     [
      "H11",
      "anderer Trumpf",
      "Diese Karte darfst du legen. Wiebke könnte sie aber leicht überstechen."
     ],
     [
      "H11",
      "Fehlfarbe",
      "Diese Karte darfst du legen. Damit wirfst du aber nur ab. Den Stich bekommst du nur mit einem Trumpf."
     ],
     [
      "H12",
      "nach Stich 5",
      "Gut, dass du die Karo-10 behalten hast! Der Stich zählt 35 Punkte für euch."
     ],
     [
      "H13",
      "Stich 6",
      "Eine Karo-10 ist noch im Spiel. Höher als deine Kreuz-Dame ist nur sie. Leg eine Kreuz-Dame, dann muss sie wahrscheinlich kommen."
     ],
     [
      "H14",
      "nach Stich 6",
      "Wiebke hatte die andere Karo-10. Jetzt ist deine zweite Kreuz-Dame der höchste Trumpf im Spiel."
     ],
     [
      "H15",
      "Stich 7",
      "Wiebke legt ein Herz-Ass. Du hast nur ein Herz und musst damit bedienen. Leg die Herz-10."
     ],
     [
      "H16",
      "nach Stich 7",
      "Hinnerk hatte kein Herz und hat abgestochen. Der Stich zählt 29 Punkte für euch."
     ],
     [
      "H17",
      "Stich 8",
      "Frauke hat Hinnerks Pik-Ass mit der Herz-Dame abgestochen. Du hast kein Pik und legst als Letzter. Welcher Trumpf reicht?"
     ],
     [
      "H17",
      "Tipp",
      "Von deinen Karten ist nur die Kreuz-Dame höher als die Herz-Dame."
     ],
     [
      "H17",
      "anderer Trumpf",
      "Diese Karte darfst du legen. Sie ist aber niedriger als die Herz-Dame."
     ],
     [
      "H18",
      "nach Stich 8",
      "Du bekommst den Stich. Er zählt 27 Punkte für euch."
     ],
     [
      "H19",
      "Stich 9",
      "Du hast noch den Karo-König und den Kreuz-Buben. Welche Karte legst du zuerst, wenn du ein Karlchen machen willst?"
     ],
     [
      "H19",
      "Tipp",
      "Leg den Karo-König und heb dir den Kreuz-Buben für den letzten Stich auf."
     ],
     [
      "H19",
      "Kreuz-Bube",
      "Diese Karte darfst du legen. Ein Karlchen gibt es aber nur im letzten Stich."
     ],
     [
      "H20",
      "Stich 10",
      "Hinnerk hat den Stich bekommen und legt jetzt den Pik-Buben. Dein Kreuz-Bube ist höher. Leg ihn auf den Tisch."
     ],
     [
      "H21",
      "nach Stich 10",
      "Karlchen! Dafür gibt es noch einen Sonderpunkt. Jetzt wird abgerechnet."
     ],
     [
      "H22",
      "Abrechnung",
      "Gewonnen! Du und Hinnerk habt zusammen 186 Punkte, Wiebke und Frauke haben 54."
     ],
     [
      "H23",
      "Abrechnung",
      "Du und Hinnerk bekommt je 4 Pluspunkte, Wiebke und Frauke je 4 Minuspunkte."
     ],
     [
      "H24",
      "Ende",
      "Eine Hochzeit mit Partner ist ein ganz normales Spiel, auch wenn jemand Schweinchen hat. Als Nächstes lernst du, wie man ein Solo spielt."
     ]
    ]
   },
   "S": {
    "titel": "Zweites Probespiel: Damen-Solo",
    "ueberleitung": [
     "Du kennst jetzt alle Soli und weißt, wann sie sich lohnen. Mit den Karten aus der Frage eben spielst du jetzt selbst ein Damen-Solo."
    ],
    "schritte": [
     [
      "S1",
      "Solo ansagen",
      "Vor jedem Spiel wirst du gefragt, ob du ein Solo spielen willst. Das Damen-Solo ist hier schon ausgewählt. Tippe auf „Solo ansagen“."
     ],
     [
      "S2",
      "Damen markiert",
      "Jetzt sind nur noch die Damen Trumpf. Du hast vier davon, die anderen drei haben zusammen auch vier."
     ],
     [
      "S3",
      "Stich 1",
      "Du beginnst. Deine Asse könnten jetzt noch abgestochen werden. Deshalb sollen die Gegner zuerst ihre Trümpfe hergeben. Welche Karte legst du?"
     ],
     [
      "S3",
      "Tipp",
      "Leg deinen höchsten Trumpf, die Kreuz-Dame. Dann müssen alle Trumpf bedienen."
     ],
     [
      "S3",
      "andere Dame",
      "Eine Dame ist richtig. Fang aber mit der höchsten an."
     ],
     [
      "S3",
      "andere Karte",
      "Diese Karte darfst du legen. Die Gegner haben aber noch vier Damen und könnten sie abstechen."
     ],
     [
      "S4",
      "nach Stich 1",
      "Drei Damen der Gegner sind schon weg. Eine haben sie also noch."
     ],
     [
      "S5",
      "Stich 2",
      "Diese letzte Dame soll auch noch weg. Welche Karte legst du?"
     ],
     [
      "S5",
      "Tipp",
      "Leg die andere Kreuz-Dame. Höher geht es nicht."
     ],
     [
      "S5",
      "andere Dame",
      "Eine Dame ist richtig. Ganz sicher ist aber nur die Kreuz-Dame."
     ],
     [
      "S5",
      "andere Karte",
      "Diese Karte darfst du legen. Ein Gegner hat aber noch eine Dame und könnte sie abstechen."
     ],
     [
      "S6",
      "nach Stich 2",
      "Jetzt haben die Gegner keinen Trumpf mehr. Abstechen kann dich also keiner."
     ],
     [
      "S7",
      "Stich 3",
      "Jetzt kommen deine Asse. In Herz hast du am meisten Karten. Womit fängst du an?"
     ],
     [
      "S7",
      "Tipp",
      "Leg ein Herz-Ass."
     ],
     [
      "S7",
      "Herz-10",
      "Diese Karte darfst du legen. Leg aber zuerst die Asse, dann ist die 10 ganz sicher."
     ],
     [
      "S7",
      "andere Karte",
      "Diese Karte darfst du legen. Fang aber mit Herz an, davon hast du am meisten."
     ],
     [
      "S8",
      "Stich 4",
      "Das hat geklappt. Leg gleich das andere Herz-Ass."
     ],
     [
      "S9",
      "Stich 5",
      "Beide Herz-Asse sind gespielt. Welche Karte ist jetzt die höchste in Herz?"
     ],
     [
      "S9",
      "Tipp",
      "Nach dem Ass kommt die 10. Leg die Herz-10."
     ],
     [
      "S9",
      "andere Karte",
      "Diese Karte darfst du legen. Gesucht ist aber deine höchste Karte in Herz."
     ],
     [
      "S10",
      "Stich 6",
      "Weiter geht es mit den anderen Assen. Leg das Kreuz-Ass."
     ],
     [
      "S11",
      "Stich 7",
      "Und jetzt das Pik-Ass."
     ],
     [
      "S12",
      "Stich 8",
      "Du hast noch zwei Damen und den Karo-König. Einen Stich kannst du abgeben. Welche Karte legst du dafür?"
     ],
     [
      "S12",
      "Tipp",
      "Leg den Karo-König. Den Stich bekommen wahrscheinlich die Gegner, aber deine beiden Damen sind danach sicher."
     ],
     [
      "S12",
      "andere Karte",
      "Diese Karte darfst du legen. Behalte deine Damen aber lieber bis zum Schluss."
     ],
     [
      "S13",
      "nach Stich 8",
      "Hinnerk hat das Karo-Ass und bekommt den Stich mit 35 Punkten. Jetzt beginnt er."
     ],
     [
      "S14",
      "Stich 9",
      "Hinnerk legt das Kreuz-Ass, und du hast kein Kreuz mehr. Welche Dame reicht zum Abstechen?"
     ],
     [
      "S14",
      "Tipp",
      "Es reicht die niedrigere, also die Herz-Dame."
     ],
     [
      "S14",
      "andere Karte",
      "Damit bekommst du den Stich auch. Es reicht aber die niedrigere Dame."
     ],
     [
      "S15",
      "Stich 10",
      "Der letzte Stich gehört auch dir. Leg die Pik-Dame."
     ],
     [
      "S16",
      "nach Stich 10",
      "Die Gegner haben nur einen einzigen Stich bekommen. Jetzt wird abgerechnet."
     ],
     [
      "S17",
      "Abrechnung",
      "Gewonnen! Du hast allein 205 Punkte, die anderen drei haben zusammen 35."
     ],
     [
      "S18",
      "Abrechnung",
      "Für dich zählt das Spiel dreifach. Du bekommst 15 Pluspunkte, die anderen je 5 Minuspunkte."
     ],
     [
      "S19",
      "Ende",
      "Zuerst die Trümpfe, dann die Asse: So spielt man die meisten Soli."
     ]
    ]
   },
   "K": {
    "titel": "Drittes Probespiel: Kreuz-Solo",
    "ueberleitung": [
     "Zum Schluss spielst du noch ein Farb-Solo. Hier haben die Gegner viel mehr Trümpfe als beim Damen-Solo. Du musst also gut überlegen, wann du deine hohen Karten legst."
    ],
    "schritte": [
     [
      "K1",
      "Solo ansagen",
      "Du hast viele Damen, Buben und Kreuz-Karten. Das Kreuz-Solo ist schon ausgewählt. Tippe auf „Solo ansagen“."
     ],
     [
      "K2",
      "Trümpfe markiert",
      "Du hast neun Trümpfe, das reicht nach der Faustregel. Die Kreuz-10 ist hier der höchste Trumpf, und du hast sogar beide."
     ],
     [
      "K3",
      "Stich 1",
      "Du beginnst. Auch hier sollen die Gegner zuerst ihre Trümpfe hergeben. Welche Karte legst du?"
     ],
     [
      "K3",
      "Tipp",
      "Fang mit deinem höchsten Trumpf an, der Kreuz-10."
     ],
     [
      "K3",
      "Herz-Ass",
      "Diese Karte darfst du legen. Die Gegner haben aber noch viele Trümpfe und könnten sie abstechen."
     ],
     [
      "K3",
      "anderer Trumpf",
      "Trumpf ist richtig. Fang aber mit dem höchsten an."
     ],
     [
      "K4",
      "nach Stich 1",
      "Alle drei mussten Trumpf bedienen. Zehn Trümpfe haben die Gegner noch."
     ],
     [
      "K5",
      "Stich 2",
      "Welche Karte legst du jetzt?"
     ],
     [
      "K5",
      "Tipp",
      "Leg wieder deinen höchsten Trumpf, die andere Kreuz-10."
     ],
     [
      "K5",
      "Herz-Ass",
      "Dafür ist es noch zu früh. Die Gegner könnten das Ass abstechen."
     ],
     [
      "K5",
      "anderer Trumpf",
      "Trumpf ist richtig. Du hast aber noch einen höheren."
     ],
     [
      "K6",
      "Stich 3",
      "Beide Kreuz-10 sind gespielt. Welcher Trumpf ist jetzt der höchste?"
     ],
     [
      "K6",
      "Tipp",
      "Nach der Kreuz-10 kommt die Kreuz-Dame. Die Gegner haben zwar auch noch eine, aber deine liegt dann zuerst."
     ],
     [
      "K6",
      "Herz-Ass",
      "Dafür ist es noch zu früh. Die Gegner könnten das Ass abstechen."
     ],
     [
      "K6",
      "andere Dame",
      "Eine Dame ist richtig. Du hast aber noch eine höhere."
     ],
     [
      "K6",
      "anderer Trumpf",
      "Trumpf ist richtig. Du hast aber noch einen höheren."
     ],
     [
      "K7",
      "nach Stich 3",
      "Die Gegner haben noch vier Trümpfe. Einer davon ist die andere Kreuz-Dame, und die ist höher als alle deine Trümpfe."
     ],
     [
      "K8",
      "Stich 4",
      "Die Kreuz-Dame der Gegner soll weg. Dafür gibst du ihnen einen Stich mit möglichst wenig Punkten. Welche Karte legst du?"
     ],
     [
      "K8",
      "Tipp",
      "Ein kleiner Trumpf, der wenig zählt, ist genau richtig. Leg den Herz-Buben."
     ],
     [
      "K8",
      "Kreuz-Bube",
      "Ein Bube ist richtig. Du hast aber noch einen niedrigeren."
     ],
     [
      "K8",
      "Kreuz-Ass",
      "Diese Karte darfst du legen. Sie zählt aber 11 Punkte, und die würden die Gegner bekommen."
     ],
     [
      "K8",
      "Kreuz-König",
      "Diese Karte darfst du legen. Sie zählt aber 4 Punkte, ein Bube nur 2."
     ],
     [
      "K8",
      "andere Dame",
      "Diese Karte darfst du legen. Behalte deine Damen aber eher, ein Bube reicht hier."
     ],
     [
      "K8",
      "Herz-Ass",
      "Diese Karte darfst du legen. Sie zählt aber 11 Punkte, und die Gegner könnten sie abstechen."
     ],
     [
      "K9",
      "nach Stich 4",
      "Hinnerk hat die Kreuz-Dame gelegt und bekommt den Stich mit 19 Punkten. Jetzt haben die Gegner nur noch einen Trumpf, den Kreuz-König."
     ],
     [
      "K10",
      "Stich 5",
      "Hinnerk legt das Pik-Ass. Du hast kein Pik, und nach dir kommt keiner mehr. Welcher Trumpf bringt die meisten Punkte?"
     ],
     [
      "K10",
      "Tipp",
      "Leg das Kreuz-Ass. Es zählt 11 Punkte, und überstechen kann es keiner mehr."
     ],
     [
      "K10",
      "Herz-Ass",
      "Damit wirfst du nur ab, und Hinnerk bekommt den Stich."
     ],
     [
      "K10",
      "anderer Trumpf",
      "Damit bekommst du den Stich auch. Du hast aber einen Trumpf, der mehr Punkte zählt."
     ],
     [
      "K11",
      "nach Stich 5",
      "Der Stich zählt 36 Punkte für dich, und du beginnst wieder."
     ],
     [
      "K12",
      "Stich 6",
      "Die Gegner haben noch den Kreuz-König. Welche Karte legst du, damit er auch noch weg ist?"
     ],
     [
      "K12",
      "Tipp",
      "Leg deinen höchsten Trumpf, die Pik-Dame."
     ],
     [
      "K12",
      "Herz-Ass",
      "Warte damit noch einen Stich. Mit dem Kreuz-König könnten sie das Ass abstechen."
     ],
     [
      "K12",
      "anderer Trumpf",
      "Trumpf ist richtig. Nimm aber deinen höchsten."
     ],
     [
      "K13",
      "Stich 7",
      "Jetzt haben die Gegner keinen Trumpf mehr. Welche Karte ist nun ganz sicher?"
     ],
     [
      "K13",
      "Tipp",
      "Abstechen kann keiner mehr. Leg das Herz-Ass."
     ],
     [
      "K13",
      "anderer Trumpf",
      "Damit bekommst du den Stich auch. Leg aber zuerst dein Ass, deine Trümpfe sind sowieso sicher."
     ],
     [
      "K14",
      "Stich 8 bis 10",
      "Du hast nur noch Trümpfe und die Gegner keinen mehr. Die letzten drei Stiche gehören also dir."
     ],
     [
      "K15",
      "nach Stich 10",
      "Geschafft! Auch hier haben die Gegner nur einen Stich bekommen. Jetzt wird abgerechnet."
     ],
     [
      "K16",
      "Abrechnung",
      "Gewonnen! Du hast allein 221 Punkte, die anderen drei haben zusammen 19."
     ],
     [
      "K17",
      "Abrechnung",
      "Für dich zählt das Spiel dreifach. Du bekommst 18 Pluspunkte, die anderen je 6 Minuspunkte."
     ],
     [
      "K18",
      "Ende",
      "Damit kannst du auch Soli spielen. Jetzt fehlt nur noch der Abschluss."
     ]
    ]
   }
  },
  "abschluss": {
   "titel": "Jetzt kennst du alles!",
   "text": [
    "Du hast auch Teil 2 geschafft! Damit bist du für jedes Spiel gerüstet, ob mit Partner, mit Hochzeit oder als Solo.",
    "Es gibt noch ein paar besondere Regeln wie Fünf Könige und die Bockrunde. Die kannst du in den Spielregeln nachlesen."
   ],
   "bild": {},
   "fragen": []
  }
 }
};
