import type { L3 } from '@/lib/toolStrings'

export type FieldKey =
  | 'name' | 'address' | 'to' | 'toAddress' | 'number' | 'end' | 'flat' | 'landlord' | 'moveIn' | 'people'
  | 'problem' | 'since' | 'deadline' | 'permit' | 'expiry' | 'birth' | 'decision' | 'reason'
export type Values = Record<FieldKey, string>

export type Letter = {
  key: 'contract' | 'flat' | 'landlord' | 'defect' | 'permit' | 'objection'
  icon: string
  name: L3
  when: L3
  fields: FieldKey[]
  optional?: FieldKey[]
  /** What to know before sending it. */
  tips: L3<string[]>
  file: string
  subject: (v: Values) => string
  body: (v: Values) => string[]
  /** A statement signed by somebody else: no recipient, no greeting. */
  form?: boolean
}

export const FIELD: Record<FieldKey, { label: L3; type?: 'date'; example?: string }> = {
  name: { label: { en: 'Your full name' }, example: 'Amina El Fassi' },
  address: { label: { en: 'Your address in Germany' }, example: 'Hauptstraße 12, 50667 Köln' },
  to: { label: { en: 'Recipient (company, office or landlord)' }, example: 'Muster GmbH' },
  toAddress: { label: { en: 'Address of the recipient' }, example: 'Musterweg 3, 10115 Berlin' },
  number: { label: { en: 'Contract, customer or file number' }, example: 'K-123456' },
  end: { label: { en: 'Last day of the contract, if you know it' }, type: 'date' },
  flat: { label: { en: 'Address and position of the flat' }, example: 'Hauptstraße 12, 2. OG links, 50667 Köln' },
  landlord: { label: { en: 'Name and address of the landlord' }, example: 'Petra Schmidt, Lindenallee 5, 50667 Köln' },
  moveIn: { label: { en: 'Day you moved in' }, type: 'date' },
  people: { label: { en: 'Everybody who moved in (first and last names)' }, example: 'Amina El Fassi, Karim El Fassi' },
  problem: { label: { en: 'What is broken? (in German, short)' }, example: 'Die Heizung im Wohnzimmer bleibt kalt.' },
  since: { label: { en: 'Broken since' }, type: 'date' },
  deadline: { label: { en: 'Repair until (about 2 weeks is usual, less if there is no heating or water)' }, type: 'date' },
  permit: { label: { en: 'Type of your residence permit (German name on the card)' }, example: 'Aufenthaltserlaubnis nach § 16a AufenthG' },
  expiry: { label: { en: 'Your permit is valid until' }, type: 'date' },
  birth: { label: { en: 'Your date of birth' }, type: 'date' },
  decision: { label: { en: 'Date on the decision' }, type: 'date' },
  reason: { label: { en: 'Your reason (in German, short). Leave it empty to send it later.' }, example: 'Mein Einkommen wurde falsch berechnet.' },
}

export const germanDate = (iso: string) => {
  const [y, m, d] = iso.split('-')
  return y && m && d ? `${d}.${m}.${y}` : ''
}
const blank = '____________________'
const or = (s: string, empty = blank) => s.trim() || empty

export const LETTERS: Letter[] = [
  {
    key: 'contract', icon: '📱', file: 'Kuendigung',
    name: { en: 'Cancel a contract' },
    when: { en: 'Mobile phone, internet, gym, insurance, electricity' },
    fields: ['name', 'address', 'to', 'toAddress', 'number', 'end'], optional: ['number', 'end'],
    tips: { en: [
      'For most consumer contracts an e-mail is enough. Save the sent message and the answer.',
      'Contracts made online in Germany usually also have a cancel button (“Verträge hier kündigen”) on the website.',
      'Check the notice period in your contract. For phone, internet and gym contracts it is often one month.',
      'Do not stop paying before the contract has ended.',
    ] },
    subject: (v) => `Kündigung${v.number.trim() ? ` – Vertrags-/Kundennummer ${v.number.trim()}` : ''}`,
    body: (v) => [
      `hiermit kündige ich den oben genannten Vertrag fristgerecht ${v.end ? `zum ${germanDate(v.end)}, hilfsweise zum nächstmöglichen Zeitpunkt` : 'zum nächstmöglichen Zeitpunkt'}.`,
      'Bitte bestätigen Sie mir den Eingang dieser Kündigung und das Datum des Vertragsendes schriftlich.',
      'Eine eventuell erteilte Einzugsermächtigung widerrufe ich zum Vertragsende.',
    ],
  },
  {
    key: 'flat', icon: '🏠', file: 'Kuendigung_Wohnung',
    name: { en: 'Give notice on your flat' },
    when: { en: 'You are moving out of a rented flat or room' },
    fields: ['name', 'address', 'to', 'toAddress', 'flat', 'end'], optional: ['end'],
    tips: { en: [
      'The normal notice period for tenants is three months. The month counts only if the letter arrives by the third working day.',
      'It must be a letter on paper with your handwritten signature. An e-mail or a photo is not valid.',
      'Everybody named in the rental contract must sign.',
      'Send it by registered post (Einschreiben) or hand it over with a witness.',
    ] },
    subject: (v) => `Kündigung des Mietvertrags – ${or(v.flat)}`,
    body: (v) => [
      `hiermit kündige ich den Mietvertrag über die Wohnung ${or(v.flat)} fristgerecht ${v.end ? `zum ${germanDate(v.end)}, hilfsweise zum nächstmöglichen Zeitpunkt` : 'zum nächstmöglichen Zeitpunkt'}.`,
      'Bitte bestätigen Sie mir den Eingang der Kündigung und das Ende des Mietverhältnisses schriftlich.',
      'Bitte schlagen Sie mir außerdem einen Termin für die Übergabe der Wohnung vor. Meine neue Anschrift und meine Bankverbindung für die Rückzahlung der Kaution teile ich Ihnen bei der Übergabe mit.',
    ],
  },
  {
    key: 'landlord', icon: '🔑', file: 'Wohnungsgeberbestaetigung', form: true,
    name: { en: 'Landlord’s confirmation for the Anmeldung' },
    when: { en: 'You register your address and the landlord has no form' },
    fields: ['landlord', 'flat', 'moveIn', 'people'],
    tips: { en: [
      'Without this paper you cannot register. The rental contract alone is not enough.',
      'Your landlord must sign it, not you. If you rent from the main tenant, the main tenant signs.',
      'You have two weeks after moving in to register at the Bürgeramt.',
      'If the flat belongs to somebody else than the person who rents it to you, the owner’s name must be added.',
    ] },
    subject: () => 'Wohnungsgeberbestätigung nach § 19 Bundesmeldegesetz',
    body: (v) => [
      `Wohnungsgeber (Name und Anschrift): ${or(v.landlord)}`,
      'Eigentümer der Wohnung, falls nicht der Wohnungsgeber: ____________________',
      `Anschrift der Wohnung: ${or(v.flat)}`,
      `In die Wohnung ist eingezogen am: ${germanDate(v.moveIn) || blank}`,
      `Folgende Personen sind eingezogen: ${or(v.people)}`,
      'Hiermit bestätige ich den Einzug der genannten Personen. Mir ist bekannt, dass es verboten ist, eine Wohnanschrift für eine Anmeldung anzubieten, wenn ein tatsächlicher Bezug der Wohnung nicht stattfindet.',
    ],
  },
  {
    key: 'defect', icon: '🔧', file: 'Maengelanzeige',
    name: { en: 'Report damage in the flat' },
    when: { en: 'Heating, water, mould, a broken window' },
    fields: ['name', 'address', 'to', 'toAddress', 'problem', 'since', 'deadline'],
    tips: { en: [
      'Report damage at once. If you wait, you may have to pay for what gets worse.',
      'Take photos with the date and keep a copy of the letter.',
      'Do not simply pay less rent. Ask a tenants’ association (Mieterverein) first how much is allowed.',
      'No heating in winter or no water is an emergency: also call the landlord or the caretaker.',
    ] },
    subject: () => 'Mängelanzeige',
    body: (v) => [
      `in meiner Wohnung (${or(v.address)}) besteht seit dem ${germanDate(v.since) || blank} folgender Mangel:`,
      or(v.problem),
      `Ich bitte Sie, den Mangel bis zum ${germanDate(v.deadline) || blank} zu beseitigen. Bitte nennen Sie mir dafür einen Termin.`,
      'Bis zur Beseitigung des Mangels zahle ich die Miete unter Vorbehalt.',
    ],
  },
  {
    key: 'permit', icon: '🛂', file: 'Verlaengerung_Aufenthaltstitel',
    name: { en: 'Extend your residence permit' },
    when: { en: 'You cannot get an appointment and your permit is ending' },
    fields: ['name', 'birth', 'address', 'to', 'toAddress', 'permit', 'expiry', 'number'], optional: ['number'],
    tips: { en: [
      'Apply before the last day of your permit. If you are in time, the old permit usually stays valid until the decision.',
      'Ask for the Fiktionsbescheinigung. With it you can show your employer and landlord that you may stay.',
      'Many cities have an online form. Use it if there is one, and keep the confirmation.',
      'Add copies: passport, permit, work contract or enrolment, last three payslips, rental contract, health insurance.',
    ] },
    subject: (v) => `Antrag auf Verlängerung meines Aufenthaltstitels${v.number.trim() ? ` – Aktenzeichen ${v.number.trim()}` : ''}`,
    body: (v) => [
      `mein Aufenthaltstitel (${or(v.permit)}) ist gültig bis zum ${germanDate(v.expiry) || blank}. Hiermit beantrage ich die Verlängerung.`,
      `Name: ${or(v.name)}, geboren am ${germanDate(v.birth) || blank}, wohnhaft: ${or(v.address)}`,
      'Einen Termin konnte ich bisher nicht vereinbaren. Bitte teilen Sie mir einen Termin mit und senden Sie mir eine Fiktionsbescheinigung nach § 81 Abs. 5 AufenthG.',
      'Kopien meiner Unterlagen füge ich bei. Sollten weitere Unterlagen fehlen, bitte ich um eine kurze Nachricht.',
    ],
  },
  {
    key: 'objection', icon: '⚖️', file: 'Widerspruch',
    name: { en: 'Object to a decision (Widerspruch)' },
    when: { en: 'Jobcenter, health insurance, family benefits or another office said no' },
    fields: ['name', 'address', 'to', 'toAddress', 'number', 'decision', 'reason'], optional: ['reason'],
    tips: { en: [
      'You usually have one month after you received the decision. The exact period and address are at the end of the decision (Rechtsbehelfsbelehrung).',
      'Sign the letter by hand and send it by post. A normal e-mail is not enough.',
      'You can object first and send the reason later.',
      'Not every decision allows an objection. If the last page says “Klage”, you need the court: get advice quickly. For a refused visa an objection has not been possible since July 2025.',
      'Advice is free or cheap at the Migrationsberatung, the VdK or a social counselling office.',
    ] },
    subject: (v) => `Widerspruch gegen den Bescheid vom ${germanDate(v.decision) || blank} – Aktenzeichen ${or(v.number)}`,
    body: (v) => [
      `gegen Ihren Bescheid vom ${germanDate(v.decision) || blank} lege ich hiermit Widerspruch ein.`,
      ...(v.reason.trim() ? [`Begründung: ${v.reason.trim()}`, 'Ich bitte Sie, den Bescheid zu prüfen und zu ändern.'] : ['Eine Begründung reiche ich nach.']),
      'Bitte bestätigen Sie mir den Eingang dieses Widerspruchs schriftlich.',
    ],
  },
]
