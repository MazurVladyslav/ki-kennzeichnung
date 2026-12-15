import fragen from './fragen.js'
import { decide } from './rules.js'
import vorlagen from './vorlagen.js'

export * from './rules.js'
export { fragen, vorlagen }

const TEXTE = Object.fromEntries(vorlagen.map((vorlage) => [vorlage.key, vorlage]))

const NORM = {
  1: 'Art. 50 Abs. 1',
  '4-1': 'Art. 50 Abs. 4 UAbs. 1',
  '4-2': 'Art. 50 Abs. 4 UAbs. 2',
}

/**
 * Einordnung mit fertigen Texten: `stufe` (pflicht, empfohlen, keine), `norm` (Fundstelle oder null), `titel`, `begruendung`,
 * `zusaetze` und `hinweistexte` (je Eintrag `wo` und `text`)
 */
export const einordnen = (antworten) => {
  const ergebnis = decide(antworten)
  return {
    stufe: ergebnis.stufe,
    norm: NORM[ergebnis.norm] ?? null,
    titel: TEXTE[ergebnis.titel].text,
    begruendung: TEXTE[ergebnis.grund].text,
    zusaetze: ergebnis.zusatz.map((key) => TEXTE[key].text),
    hinweistexte: ergebnis.vorlagen.map((key) => ({ wo: TEXTE[key].title ?? null, text: TEXTE[key].text })),
  }
}
