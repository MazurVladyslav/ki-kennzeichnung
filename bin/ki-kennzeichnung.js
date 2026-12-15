#!/usr/bin/env node
import { parseArgs } from 'node:util'

import { VALUES, asked, einordnen, fragen, normalize } from '../src/index.js'

const { values } = parseArgs({
  options: {
    was: { type: 'string' },
    mensch: { type: 'string' },
    echt: { type: 'string' },
    thema: { type: 'string' },
    wo: { type: 'string' },
    json: { type: 'boolean' },
    help: { type: 'boolean', short: 'h' },
  },
})

if (values.help || !values.was) {
  console.log('Muss das als KI gekennzeichnet werden? (Art. 50 KI-Verordnung)\n')
  console.log('Aufruf: ki-kennzeichnung --was <art> [--mensch …] [--echt …] [--thema …] [--wo …] [--json]\n')
  for (const frage of fragen) {
    console.log(`  --${frage.name.padEnd(7)} ${frage.frage}`)
    for (const option of frage.optionen) console.log(`             ${option.wert.padEnd(13)} ${option.label}`)
  }
  console.log('\nBeispiel: ki-kennzeichnung --was bild --mensch unveraendert --echt ja --wo social')
  process.exit(values.was ? 0 : 1)
}

for (const [name, erlaubt] of Object.entries(VALUES)) {
  if (values[name] !== undefined && !erlaubt.includes(values[name])) {
    console.error(`--${name} kennt nur: ${erlaubt.join(', ')}`)
    process.exit(1)
  }
}

const antworten = normalize(values)
const ergebnis = einordnen(antworten)

if (values.json) {
  console.log(JSON.stringify({ antworten, ...ergebnis }, null, 2))
  process.exit(0)
}

const gefragt = asked(antworten.was)
const angaben = Object.keys(gefragt).filter((name) => gefragt[name]).map((name) => `${name}=${antworten[name]}`)
console.log(`${angaben.join(' · ')}\n`)
console.log(`▽ ${ergebnis.titel}${ergebnis.norm ? ` (${ergebnis.norm})` : ''}\n`)
console.log(`${ergebnis.begruendung}\n`)
for (const zusatz of ergebnis.zusaetze) console.log(`· ${zusatz}\n`)
if (ergebnis.hinweistexte.length) {
  console.log('Hinweistexte:')
  for (const hinweis of ergebnis.hinweistexte) console.log(`  ${hinweis.wo ? `${hinweis.wo}: ` : ''}„${hinweis.text}“`)
}
