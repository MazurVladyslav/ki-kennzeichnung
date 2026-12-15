import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import {
  JA_NEIN,
  MENSCH,
  STUFEN,
  TEMPLATE_KEYS,
  VALUES,
  WAS,
  WO,
  asked,
  decide,
  einordnen,
  fragen,
  normalize,
  vorlagen,
} from '../src/index.js'

const ALLE = WAS.flatMap((was) =>
  MENSCH.flatMap((mensch) =>
    JA_NEIN.flatMap((echt) => JA_NEIN.flatMap((thema) => WO.map((wo) => ({ was, mensch, echt, thema, wo })))),
  ),
)

/* Erwartung je Kombination, unabhängig von rules.js aufgeschrieben (Art. 50 Abs. 1 und 4, Leitlinien C/2026/6005) */
const erwartet = ({ was, mensch, echt, thema }) => {
  if (was === 'chatbot' || was === 'telefon') return ['pflicht', '1']
  if (was === 'text') {
    if (thema === 'nein' || mensch === 'hilfsmittel') return ['keine', '']
    return mensch === 'geprueft' ? ['empfohlen', '4-2'] : ['pflicht', '4-2']
  }
  if (mensch === 'hilfsmittel') return ['keine', '']
  return echt === 'ja' ? ['pflicht', '4-1'] : ['empfohlen', '']
}

describe('decide', () => {
  it('deckt alle 288 Kombinationen ab', () => assert.equal(ALLE.length, 288))

  for (const antworten of ALLE) {
    const name = Object.values(antworten).join(', ')
    it(`ordnet ${name} ein`, () => {
      const ergebnis = decide(antworten)
      assert.deepEqual([ergebnis.stufe, ergebnis.norm], erwartet(antworten))
      assert.ok(STUFEN.includes(ergebnis.stufe))
      for (const key of [ergebnis.titel, ergebnis.grund, ...ergebnis.zusatz, ...ergebnis.vorlagen]) {
        assert.ok(TEMPLATE_KEYS.includes(key), key)
      }
    })
  }

  it('fragt bei Chatbot und Telefon nur nach der Art', () => {
    for (const was of ['chatbot', 'telefon']) {
      assert.deepEqual(asked(was), { was: true, mensch: false, echt: false, thema: false, wo: false })
    }
  })

  it('setzt Unbekanntes auf die erste Option', () => {
    assert.deepEqual(normalize({ was: 'gedicht' }), {
      was: 'text',
      mensch: 'unveraendert',
      echt: 'ja',
      thema: 'ja',
      wo: 'website',
    })
  })
})

describe('Texte', () => {
  it('hat für jeden Schlüssel genau einen Text', () => {
    const keys = vorlagen.map((vorlage) => vorlage.key)
    assert.deepEqual([...keys].sort(), [...TEMPLATE_KEYS].sort())
    assert.equal(new Set(keys).size, keys.length)
  })

  it('kennt in den Fragen genau die erlaubten Werte', () => {
    for (const frage of fragen) {
      assert.deepEqual(
        frage.optionen.map((option) => option.wert),
        VALUES[frage.name],
      )
    }
  })

  it('liefert für jede Kombination Titel, Begründung und Fundstelle', () => {
    for (const antworten of ALLE) {
      const ergebnis = einordnen(antworten)
      assert.ok(ergebnis.titel && ergebnis.begruendung)
      assert.equal(ergebnis.norm === null, ergebnis.stufe === 'keine' || (ergebnis.stufe === 'empfohlen' && antworten.was !== 'text'))
    }
  })
})
