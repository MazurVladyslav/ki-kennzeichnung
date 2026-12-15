/* Die fünf Fragen mit ihren Antworten, in der Reihenfolge des Checks. Welche Fragen zur Art gehören, sagt asked() in rules.js */

export default [
  {
    "name": "was",
    "frage": "Was ist mit KI entstanden?",
    "optionen": [
      {
        "wert": "text",
        "label": "Text"
      },
      {
        "wert": "bild",
        "label": "Bild oder Grafik"
      },
      {
        "wert": "video",
        "label": "Video"
      },
      {
        "wert": "audio",
        "label": "Audio oder Stimme"
      },
      {
        "wert": "chatbot",
        "label": "Chatbot oder Assistent auf der Website"
      },
      {
        "wert": "telefon",
        "label": "Telefonassistent"
      }
    ]
  },
  {
    "name": "mensch",
    "frage": "Wie viel Mensch steckt drin?",
    "optionen": [
      {
        "wert": "unveraendert",
        "label": "Unverändert übernommen"
      },
      {
        "wert": "geprueft",
        "label": "Von mir geprüft und verantwortet"
      },
      {
        "wert": "hilfsmittel",
        "label": "KI war nur Hilfsmittel"
      }
    ]
  },
  {
    "name": "echt",
    "frage": "Zeigt es Personen, Produkte, Orte oder Ereignisse so, dass man es für echt halten kann?",
    "optionen": [
      {
        "wert": "ja",
        "label": "Ja, es wirkt echt"
      },
      {
        "wert": "nein",
        "label": "Nein, erkennbar künstlich"
      }
    ]
  },
  {
    "name": "thema",
    "frage": "Informiert der Text über ein Thema von öffentlichem Interesse?",
    "optionen": [
      {
        "wert": "ja",
        "label": "Ja, etwa Gesundheit, Sicherheit, Umwelt, Politik oder Finanzen"
      },
      {
        "wert": "nein",
        "label": "Nein, Werbung, Produkttext oder Unterhaltung"
      }
    ]
  },
  {
    "name": "wo",
    "frage": "Wo erscheint es?",
    "optionen": [
      {
        "wert": "website",
        "label": "Eigene Website"
      },
      {
        "wert": "social",
        "label": "Social Media"
      },
      {
        "wert": "werbung",
        "label": "Werbung oder Anzeige"
      },
      {
        "wert": "dialog",
        "label": "Newsletter oder Kundendialog"
      }
    ]
  }
]
