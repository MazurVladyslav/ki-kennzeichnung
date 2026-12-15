/* Schreibt die Entscheidungstabelle zwischen die Marker in README.md: npm run tabelle */
import { readFileSync, writeFileSync } from 'node:fs'

import { MENSCH, JA_NEIN, asked, einordnen, fragen } from '../src/index.js'

const label = (name, wert) =>
  fragen.find((frage) => frage.name === name).optionen.find((option) => option.wert === wert).label

const STUFE = { pflicht: 'Pflicht', empfohlen: 'empfohlen', keine: 'keine Pflicht' }

const zeilen = []
for (const was of ['text', 'bild', 'video', 'audio', 'chatbot', 'telefon']) {
  const gefragt = asked(was)
  const menschen = gefragt.mensch ? MENSCH : [null]
  const echt = gefragt.echt ? JA_NEIN : [null]
  const thema = gefragt.thema ? JA_NEIN : [null]
  for (const m of menschen)
    for (const e of echt)
      for (const t of thema) {
        const ergebnis = einordnen({ was, mensch: m ?? undefined, echt: e ?? undefined, thema: t ?? undefined, wo: 'website' })
        zeilen.push(
          `| ${label('was', was)} | ${m ? label('mensch', m) : '–'} | ${e ? (e === 'ja' ? 'ja' : 'nein') : '–'} | ${t ? (t === 'ja' ? 'ja' : 'nein') : '–'} | **${STUFE[ergebnis.stufe]}** | ${ergebnis.norm ?? '–'} | ${ergebnis.hinweistexte[0] ? `„${ergebnis.hinweistexte[0].text}“` : '–'} |`,
        )
      }
}

const tabelle = [
  '| Was | Wie viel Mensch | Wirkt echt | Öffentliches Interesse | Ergebnis | Fundstelle | Hinweistext (Beispiel) |',
  '|---|---|---|---|---|---|---|',
  ...zeilen,
].join('\n')

const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8')
const neu = readme.replace(
  /<!-- tabelle:start -->[\s\S]*<!-- tabelle:ende -->/,
  `<!-- tabelle:start -->\n${tabelle}\n<!-- tabelle:ende -->`,
)
writeFileSync(new URL('../README.md', import.meta.url), neu)
console.log(`${zeilen.length} Zeilen`)
