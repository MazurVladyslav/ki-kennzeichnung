# KI-Kennzeichnung nach Art. 50 KI-Verordnung

**Muss das als KI gekennzeichnet werden?** Dieses Modul beantwortet die Frage für Text, Bild, Video, Ton, Chatbot und Telefonassistent nach Art. 50 der KI-Verordnung (EU) 2024/1689, kurz EU AI Act. Fünf Fragen, eine Einordnung mit Fundstelle und fertige Hinweistexte zum Einsetzen. Reines JavaScript, ohne Abhängigkeiten, läuft in Node und im Browser.

Den Check zum Durchklicken gibt es hier: **[vladmazur.de/ki-kennzeichnung](https://vladmazur.de/ki-kennzeichnung/)**.

> *English:* A dependency-free decision engine for the transparency duties in Article 50 of the EU AI Act (Regulation (EU) 2024/1689). It tells you whether AI-generated text, images, video, audio, chatbots or voice assistants need a disclosure, cites the paragraph and returns ready-to-use German disclosure texts. Based on the Commission guidelines C/2026/6005.

## Was es kann

- Ordnet jede der 288 Kombinationen aus den fünf Fragen ein: **Pflicht**, **empfohlen** oder **keine Pflicht**, mit Absatz von Art. 50.
- Begründet die Einordnung in einem Satz, mit Randnummern der Leitlinien der EU-Kommission.
- Liefert Hinweistexte für den Ort, an dem der Inhalt erscheint: am Bild, im Video, in der Ansage des Telefonassistenten, im ersten Satz des Chatbots.
- Nennt Zusätze, die oft übersehen werden: Plattformregeln von Instagram und TikTok, Wettbewerbsrecht bei Werbung, wer beim Chatbot verpflichtet ist.
- Jede Kombination ist durch einen Test abgedeckt, der die Erwartung unabhängig vom Code aufschreibt.

## Die fünf Fragen

| Frage | Werte |
|---|---|
| `was`: Was ist mit KI entstanden? | `text`, `bild`, `video`, `audio`, `chatbot`, `telefon` |
| `mensch`: Wie viel Mensch steckt drin? | `unveraendert`, `geprueft`, `hilfsmittel` |
| `echt`: Wirkt es wie eine echte Aufnahme von Personen, Produkten, Orten oder Ereignissen? | `ja`, `nein` (nur Bild, Video, Ton) |
| `thema`: Informiert der Text über ein Thema von öffentlichem Interesse? | `ja`, `nein` (nur Text) |
| `wo`: Wo erscheint es? | `website`, `social`, `werbung`, `dialog` |

Bei Chatbot und Telefonassistent zählt nur die Art: Art. 50 Abs. 1 gilt, sobald Menschen direkt mit der KI sprechen.

## Schnellstart

```bash
npm install github:MazurVladyslav/ki-kennzeichnung
```

```js
import { einordnen } from 'ki-kennzeichnung'

const ergebnis = einordnen({ was: 'bild', mensch: 'unveraendert', echt: 'ja', wo: 'social' })

ergebnis.stufe        // 'pflicht'
ergebnis.norm         // 'Art. 50 Abs. 4 UAbs. 1'
ergebnis.begruendung  // 'Bild, Video oder Ton, die Personen, Produkte, Orte oder Ereignisse so zeigen, …'
ergebnis.hinweistexte // [{ wo: 'Direkt am Bild', text: 'KI-generiert' }, …]
```

Nur die Logik, ohne Texte: `import { decide } from 'ki-kennzeichnung/rules'`. `decide` gibt Schlüssel zurück, die Texte dazu stehen in `ki-kennzeichnung/vorlagen`. So lassen sich eigene Formulierungen oder eine andere Sprache einsetzen.

## Auf der Kommandozeile

```bash
npx github:MazurVladyslav/ki-kennzeichnung --was chatbot
npx github:MazurVladyslav/ki-kennzeichnung --was text --mensch geprueft --thema ja --wo dialog
npx github:MazurVladyslav/ki-kennzeichnung --was video --echt ja --json
```

`--help` zeigt alle Fragen und Werte.

## Entscheidungstabelle

Ort `website`. Andere Orte ändern die Einordnung nicht, nur die Zusätze und Hinweistexte.

<!-- tabelle:start -->
| Was | Wie viel Mensch | Wirkt echt | Öffentliches Interesse | Ergebnis | Fundstelle | Hinweistext (Beispiel) |
|---|---|---|---|---|---|---|
| Text | Unverändert übernommen | – | ja | **Pflicht** | Art. 50 Abs. 4 UAbs. 2 | „Dieser Text wurde mit KI erstellt.“ |
| Text | Unverändert übernommen | – | nein | **keine Pflicht** | – | „Dieser Text ist mit Unterstützung von KI entstanden.“ |
| Text | Von mir geprüft und verantwortet | – | ja | **empfohlen** | Art. 50 Abs. 4 UAbs. 2 | „Mit Unterstützung von KI erstellt, redaktionell geprüft. Verantwortlich für den Inhalt: siehe Impressum.“ |
| Text | Von mir geprüft und verantwortet | – | nein | **keine Pflicht** | – | „Dieser Text ist mit Unterstützung von KI entstanden.“ |
| Text | KI war nur Hilfsmittel | – | ja | **keine Pflicht** | – | „Dieser Text ist mit Unterstützung von KI entstanden.“ |
| Text | KI war nur Hilfsmittel | – | nein | **keine Pflicht** | – | „Dieser Text ist mit Unterstützung von KI entstanden.“ |
| Bild oder Grafik | Unverändert übernommen | ja | – | **Pflicht** | Art. 50 Abs. 4 UAbs. 1 | „KI-generiert“ |
| Bild oder Grafik | Unverändert übernommen | nein | – | **empfohlen** | – | „KI-generiert“ |
| Bild oder Grafik | Von mir geprüft und verantwortet | ja | – | **Pflicht** | Art. 50 Abs. 4 UAbs. 1 | „KI-generiert“ |
| Bild oder Grafik | Von mir geprüft und verantwortet | nein | – | **empfohlen** | – | „KI-generiert“ |
| Bild oder Grafik | KI war nur Hilfsmittel | ja | – | **keine Pflicht** | – | „Eigene Aufnahme, mit KI nachbearbeitet.“ |
| Bild oder Grafik | KI war nur Hilfsmittel | nein | – | **keine Pflicht** | – | „Eigene Aufnahme, mit KI nachbearbeitet.“ |
| Video | Unverändert übernommen | ja | – | **Pflicht** | Art. 50 Abs. 4 UAbs. 1 | „Dieses Video wurde mit KI erzeugt.“ |
| Video | Unverändert übernommen | nein | – | **empfohlen** | – | „Dieses Video wurde mit KI erzeugt.“ |
| Video | Von mir geprüft und verantwortet | ja | – | **Pflicht** | Art. 50 Abs. 4 UAbs. 1 | „Dieses Video wurde mit KI erzeugt.“ |
| Video | Von mir geprüft und verantwortet | nein | – | **empfohlen** | – | „Dieses Video wurde mit KI erzeugt.“ |
| Video | KI war nur Hilfsmittel | ja | – | **keine Pflicht** | – | „Eigene Aufnahme, Schnitt und Ton mit KI nachbearbeitet.“ |
| Video | KI war nur Hilfsmittel | nein | – | **keine Pflicht** | – | „Eigene Aufnahme, Schnitt und Ton mit KI nachbearbeitet.“ |
| Audio oder Stimme | Unverändert übernommen | ja | – | **Pflicht** | Art. 50 Abs. 4 UAbs. 1 | „Diese Aufnahme wurde mit KI erzeugt.“ |
| Audio oder Stimme | Unverändert übernommen | nein | – | **empfohlen** | – | „Diese Aufnahme wurde mit KI erzeugt.“ |
| Audio oder Stimme | Von mir geprüft und verantwortet | ja | – | **Pflicht** | Art. 50 Abs. 4 UAbs. 1 | „Diese Aufnahme wurde mit KI erzeugt.“ |
| Audio oder Stimme | Von mir geprüft und verantwortet | nein | – | **empfohlen** | – | „Diese Aufnahme wurde mit KI erzeugt.“ |
| Audio oder Stimme | KI war nur Hilfsmittel | ja | – | **keine Pflicht** | – | „Eigene Aufnahme, Ton mit KI nachbearbeitet.“ |
| Audio oder Stimme | KI war nur Hilfsmittel | nein | – | **keine Pflicht** | – | „Eigene Aufnahme, Ton mit KI nachbearbeitet.“ |
| Chatbot oder Assistent auf der Website | – | – | – | **Pflicht** | Art. 50 Abs. 1 | „Hallo, ich bin ein KI-Assistent und beantworte Fragen zu unserem Angebot.“ |
| Telefonassistent | – | – | – | **Pflicht** | Art. 50 Abs. 1 | „Guten Tag, Sie sprechen mit unserem KI-Assistenten. Was kann ich für Sie tun?“ |
<!-- tabelle:ende -->

## Rechtsgrundlage

- [Verordnung (EU) 2024/1689 (KI-Verordnung)](https://eur-lex.europa.eu/legal-content/DE/TXT/HTML/?uri=CELEX:32024R1689): Art. 50 (Transparenzpflichten), Art. 3 Nr. 3 (Anbieter) und Nr. 60 (Deepfake), Art. 2 Abs. 10 (private Nutzung), Art. 99 (Sanktionen).
- [Leitlinien der EU-Kommission zu Art. 50, C/2026/6005](https://eur-lex.europa.eu/legal-content/DE/TXT/HTML/?uri=OJ:C_202606005): die Randnummern (Rn.) in den Begründungen beziehen sich darauf.
- [EU-Zeichen für KI-generierte Inhalte](https://digital-strategy.ec.europa.eu/en/policies/eu-icons-labelling-ai-generated-content), freiwillig.

Art. 50 gilt seit dem 2. August 2026 in der ganzen EU. Inhalte, die davor entstanden sind, müssen nach den Leitlinien nicht nachträglich gekennzeichnet werden. Stand der Texte: 6. Dezember 2026.

## Keine Rechtsberatung

Das Modul gibt eine Einordnung nach dem Wortlaut der Verordnung und den Leitlinien der EU-Kommission. Es ersetzt keine Rechtsberatung im Einzelfall. Wenn sich die Rechtslage ändert, ändern sich Regeln und Texte hier: Hinweise und Korrekturen gern als Issue.

## Mitmachen

```bash
npm test          # 294 Tests, node:test
npm run tabelle   # Entscheidungstabelle in dieser README neu schreiben
```

## Von

**Vlad Mazur**, Webentwickler und Webdesigner aus dem Raum Nürnberg. Ich baue Websites, KI-Chatbots und KI-Telefonassistenten, bei denen die Kennzeichnung von Anfang an eingebaut ist. Mehr unter [vladmazur.de](https://vladmazur.de/).

## Lizenz

[MIT](LICENSE)
