/* Einordnung nach Art. 50 der Verordnung (EU) 2024/1689 (KI-Verordnung) als reine Funktion. Eingaben sind die Antworten auf die fünf
   Fragen (src/fragen.js), das Ergebnis nennt Stufe, Absatz von Art. 50 und die Schlüssel der Texte in src/vorlagen.js.
   Grundlage: Art. 50 KI-VO und die Leitlinien der EU-Kommission C/2026/6005 (Rn.), Stand 06.12.2026 */

export const WAS = ['text', 'bild', 'video', 'audio', 'chatbot', 'telefon']
export const MENSCH = ['unveraendert', 'geprueft', 'hilfsmittel']
export const JA_NEIN = ['ja', 'nein']
export const WO = ['website', 'social', 'werbung', 'dialog']

export const STUFEN = ['pflicht', 'empfohlen', 'keine']

/** Erlaubte Werte je Frage */
export const VALUES = { was: WAS, mensch: MENSCH, echt: JA_NEIN, thema: JA_NEIN, wo: WO }

const MEDIEN = ['bild', 'video', 'audio']
const GESPRAECH = ['chatbot', 'telefon']

/**
 * Welche Fragen zur Art gehören: Chatbot und Telefon brauchen nur die Art (Abs. 1 hängt nicht am Inhalt), Bild, Video und Ton fragen nach
 * dem Deepfake (Art. 3 Nr. 60), Text nach dem öffentlichen Interesse (Abs. 4 UAbs. 2)
 */
export const asked = (was) => ({
  was: true,
  mensch: !GESPRAECH.includes(was),
  echt: MEDIEN.includes(was),
  thema: was === 'text',
  wo: !GESPRAECH.includes(was),
})

const pick = (list, value) => (list.includes(value) ? value : list[0])

/** Antworten mit gültigen Werten; Unbekanntes wird die erste Option */
export const normalize = (input) => ({
  was: pick(WAS, input?.was),
  mensch: pick(MENSCH, input?.mensch),
  echt: pick(JA_NEIN, input?.echt),
  thema: pick(JA_NEIN, input?.thema),
  wo: pick(WO, input?.wo),
})

/* Hinweistexte je Art: erzeugt (Pflicht oder Empfehlung) und nur bearbeitet (freiwillig) */
const ERZEUGT = {
  bild: ['v-bild-kurz', 'v-bild-satz', 'v-bild-alt'],
  video: ['v-video-start', 'v-video-text', 'v-video-teil'],
  audio: ['v-audio-ansage', 'v-audio-stimme', 'v-audio-text'],
}
const BEARBEITET = {
  bild: ['v-bild-bearbeitet'],
  video: ['v-video-bearbeitet'],
  audio: ['v-audio-bearbeitet'],
}

/* Auf Social Media kommt ein Satz für den Beitragstext dazu: Auf die Kennzeichnung der Plattform darf sich der Betreiber stützen, bleibt
   aber selbst verantwortlich (Rn. 126) */
const hinweise = (was, wo, n) => {
  const [erster, zweiter, dritter] = ERZEUGT[was]
  return (wo === 'social' ? [erster, 'v-post', zweiter] : [erster, zweiter, dritter]).slice(0, n)
}

const result = (stufe, norm, titel, grund, zusatz, vorlagen) => ({
  stufe,
  norm,
  titel,
  grund,
  zusatz,
  vorlagen,
})

/* Abs. 1 und 5: wer direkt mit Menschen interagiert, sagt es beim ersten Kontakt; verpflichtet ist der Anbieter (Art. 3 Nr. 3, Rn. 11) */
const gespraech = (was) =>
  was === 'telefon'
    ? result(
        'pflicht',
        '1',
        't-pflicht-1',
        'g-telefon',
        ['z-anbieter'],
        ['v-tel-ansage', 'v-tel-kurz', 'v-tel-nachfrage'],
      )
    : result(
        'pflicht',
        '1',
        't-pflicht-1',
        'g-chatbot',
        ['z-anbieter'],
        ['v-chat-gruss', 'v-chat-label', 'v-chat-mail'],
      )

/* Abs. 4 UAbs. 1: Deepfake nach Art. 3 Nr. 60. Geringfügige Bearbeitung macht keinen (Rn. 116); die Ausnahme für Geprüftes gilt nur für Text */
const medien = ({ was, mensch, echt, wo }) => {
  const ort = [
    ...(wo === 'social' ? ['z-plattform'] : []),
    ...(wo === 'werbung' ? ['z-uwg-bild'] : []),
  ]
  if (mensch === 'hilfsmittel')
    return result('keine', '', 't-keine', 'g-bearbeitung', ort, BEARBEITET[was])
  if (echt === 'ja')
    return result(
      'pflicht',
      '4-1',
      't-pflicht-4',
      'g-deepfake',
      [...(mensch === 'geprueft' ? ['z-nur-text'] : []), ...ort],
      hinweise(was, wo, 3),
    )
  return result('empfohlen', '', 't-empfohlen', 'g-erkennbar', ort, hinweise(was, wo, 2))
}

/* Abs. 4 UAbs. 2: nur Text, der die Öffentlichkeit über Angelegenheiten von öffentlichem Interesse informiert (Rn. 131); Ausnahme bei
   menschlicher Überprüfung und redaktioneller Verantwortung (Rn. 133–138); Rechtschreibhilfe ist Standardbearbeitung (Rn. 90) */
const text = ({ mensch, thema, wo }) => {
  const ort = [
    ...(wo === 'werbung' ? ['z-uwg'] : []),
    ...(wo === 'social' ? ['z-plattform-text'] : []),
  ]
  if (thema === 'nein') return result('keine', '', 't-keine', 'g-text-frei', ort, ['v-text-frei'])
  if (mensch === 'hilfsmittel')
    return result('keine', '', 't-keine', 'g-text-hilfe', ort, ['v-text-frei'])
  if (mensch === 'geprueft')
    return result(
      'empfohlen',
      '4-2',
      't-empfohlen',
      'g-text-geprueft',
      ['z-nachbearbeitet', ...ort],
      ['v-text-geprueft', 'v-text-geprueft-kurz'],
    )
  return result(
    'pflicht',
    '4-2',
    't-pflicht-4',
    'g-text',
    [...(wo === 'dialog' ? ['z-dialog'] : []), ...ort],
    ['v-text-kopf', 'v-text-kurz', 'v-text-teil'],
  )
}

/**
 * Einordnung zu den Antworten: `stufe` (pflicht, empfohlen, keine), `norm` (Absatz von Art. 50: 1, 4-1, 4-2 oder leer), dazu die Schlüssel
 * von Titel, Begründung, Zusätzen und Hinweistexten in config.templates
 */
export const decide = (input) => {
  const a = normalize(input)
  if (GESPRAECH.includes(a.was)) return gespraech(a.was)
  return a.was === 'text' ? text(a) : medien(a)
}

/** Schlüssel, die `decide` liefern kann und die config.templates deshalb tragen muss */
export const TEMPLATE_KEYS = [
  't-pflicht-1',
  't-pflicht-4',
  't-empfohlen',
  't-keine',
  'g-chatbot',
  'g-telefon',
  'g-deepfake',
  'g-bearbeitung',
  'g-erkennbar',
  'g-text',
  'g-text-geprueft',
  'g-text-hilfe',
  'g-text-frei',
  'z-anbieter',
  'z-nur-text',
  'z-plattform',
  'z-plattform-text',
  'z-uwg',
  'z-uwg-bild',
  'z-dialog',
  'z-nachbearbeitet',
  'v-bild-kurz',
  'v-bild-satz',
  'v-bild-alt',
  'v-bild-bearbeitet',
  'v-video-start',
  'v-video-text',
  'v-video-teil',
  'v-video-bearbeitet',
  'v-audio-ansage',
  'v-audio-stimme',
  'v-audio-text',
  'v-audio-bearbeitet',
  'v-post',
  'v-text-kopf',
  'v-text-kurz',
  'v-text-teil',
  'v-text-geprueft',
  'v-text-geprueft-kurz',
  'v-text-frei',
  'v-chat-gruss',
  'v-chat-label',
  'v-chat-mail',
  'v-tel-ansage',
  'v-tel-kurz',
  'v-tel-nachfrage',
]
