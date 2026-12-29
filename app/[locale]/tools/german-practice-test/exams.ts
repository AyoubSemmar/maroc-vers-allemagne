import type { Exam } from '@/lib/exams/types'
import type { L3 } from '@/lib/toolStrings'
import a1 from '@/lib/exams/a1.json'
import a12 from '@/lib/exams/a1-2.json'
import a13 from '@/lib/exams/a1-3.json'
import a2 from '@/lib/exams/a2.json'
import a22 from '@/lib/exams/a2-2.json'
import b1 from '@/lib/exams/b1.json'
import b12 from '@/lib/exams/b1-2.json'
import b2 from '@/lib/exams/b2.json'
import dtz from '@/lib/exams/dtz.json'

type Info = { exam: Exam; official: string; article: number; meta: L3; desc: L3; title: L3; sub: L3; pass: L3 }
const TELC = { en: 'You need at least 135 of 225 points in the written part and 45 of 75 points in the oral part. That is 60 percent each.' } as L3
const TELC_A1 = 'https://www.telc.net/sprachpruefungen/zertifikatspruefung/deutsch/start-deutsch-1-/-telc-deutsch-a1/'
const START = { en: 'This test has 60 points, 15 for each part. In the real exam they are converted to 100 points: you pass with 60 of 100, that is with about 36 points here, and you must take all four parts.' } as L3
const a1Info = (exam: unknown, n: 1 | 2 | 3): Info => ({
  pass: START, exam: exam as Exam, official: TELC_A1, article: 599,
  meta: [
    { en: 'German A1 Practice Test with Answers (Goethe and telc Format) | GoGermany' } as L3,
    { en: 'German A1 Practice Test 2 with Answers (Start Deutsch 1) | GoGermany' } as L3,
    { en: 'German A1 Practice Test 3 with Answers (Start Deutsch 1) | GoGermany' } as L3,
  ][n - 1],
  desc: [
    { en: 'Free A1 practice test in the format of Goethe and telc Start Deutsch 1: listening, reading, writing and speaking, with answers and reasons. Online or as PDF.' } as L3,
    { en: 'Second free A1 practice test in the format of Start Deutsch 1: listening, reading, a form, a short message and speaking cards, with answers and reasons.' } as L3,
    { en: 'Third free A1 practice test in the format of Start Deutsch 1: new listening and reading texts, form, message and speaking cards, with answers and reasons.' } as L3,
  ][n - 1],
  title: [
    { en: 'German A1 Practice Test with Answers' } as L3,
    { en: 'German A1 Practice Test 2' } as L3,
    { en: 'German A1 Practice Test 3' } as L3,
  ][n - 1],
  sub: { en: 'A full test in the format of the Goethe and telc A1 exam (Start Deutsch 1). Do it online and see at once why an answer is right, or print it.' } as L3,
})
export const EXAMS: Record<string, Info> = {
  a1: a1Info(a1, 1),
  'a1-2': a1Info(a12, 2),
  'a1-3': a1Info(a13, 3),
  a2: {
    pass: { en: 'You need 60 of 100 points in total. At least 45 of the 75 points for listening, reading and writing and 15 of the 25 points for speaking must be among them.' } as L3,
    exam: a2 as unknown as Exam, official: 'https://www.goethe.de/pro/relaunch/prf/de/Durchfuehrungsbestimmungen_A2.pdf', article: 600,
    meta: { en: 'German A2 Practice Test with Answers (Goethe A2 Format) | GoGermany' } as L3,
    desc: { en: 'Free A2 practice test in the format of the Goethe-Zertifikat A2: reading, listening, writing and speaking, with answers and reasons. Online or as PDF.' } as L3,
    title: { en: 'German A2 Practice Test with Answers (Goethe Format)' } as L3,
    sub: { en: 'A full test in the format of the Goethe A2 exam. Two listening tasks use words where the real exam shows pictures. Do it online and see at once why an answer is right, or print it.' } as L3,
  },
  'a2-2': {
    pass: { en: 'This test has 60 points, 15 for each part. You pass with 36 points, that is 60 percent.' } as L3,
    exam: a22 as unknown as Exam, official: 'https://shop.telc.net/media/catalog/product/file/t/e/telc_deutsch_a2_uebungstest_1-1_20241212_5090-b00-010107.pdf', article: 600,
    meta: { en: 'telc A2 Practice Test with Answers (telc Deutsch A2 Format) | GoGermany' } as L3,
    desc: { en: 'Free practice test in the format of telc Deutsch A2: listening with phone notes, reading, a form, an e-mail and speaking, with answers and reasons.' } as L3,
    title: { en: 'German A2 Practice Test with Answers (telc Format)' } as L3,
    sub: { en: 'A full test in the format of the telc Deutsch A2 exam. Do it online and see at once why an answer is right, or print it.' } as L3,
  },
  b1: {
    pass: TELC,
    exam: b1 as unknown as Exam, official: 'https://www.telc.net/en/language-examinations/certificate-exams/german/certificate-german-telc-german-b1/', article: 636,
    meta: { en: 'B1 German Practice Test with Answers (telc B1 Format) | GoGermany' } as L3,
    desc: { en: 'Free B1 practice test in the format of the telc B1 exam: reading, grammar, listening, writing and speaking, with answers and reasons. Online or as PDF.' } as L3,
    title: { en: 'German B1 Practice Test with Answers (telc Format)' } as L3,
    sub: { en: 'A full test in the format of the telc B1 exam. Do it online and see at once why an answer is right, or print it.' } as L3,
  },
  'b1-2': {
    pass: { en: 'Each part has 100 points and is passed with 60. In reading and in listening that is 18 of 30 right answers. You can also take the parts one by one.' } as L3,
    exam: b12 as unknown as Exam, official: 'https://www.goethe.de/pro/relaunch/prf/de/Durchfuehrungsbestimmungen_B1.pdf', article: 601,
    meta: { en: 'German B1 Practice Test with Answers (Goethe B1 Format) | GoGermany' } as L3,
    desc: { en: 'Free B1 practice test in the format of the Goethe-Zertifikat B1: reading, listening, writing and speaking, with answers and reasons. Online or as PDF.' } as L3,
    title: { en: 'German B1 Practice Test with Answers (Goethe Format)' } as L3,
    sub: { en: 'A full test in the format of the Goethe B1 exam. Do it online and see at once why an answer is right, or print it.' } as L3,
  },
  b2: {
    pass: TELC,
    exam: b2 as unknown as Exam, official: 'https://www.telc.net/en/language-examinations/certificate-exams/german/telc-german-b2/', article: 637,
    meta: { en: 'B2 German Practice Test with Answers (telc B2 Format) | GoGermany' } as L3,
    desc: { en: 'Free B2 practice test in the format of the telc B2 exam: reading, grammar, listening, writing and speaking, with answers and reasons. Online or as PDF.' } as L3,
    title: { en: 'German B2 Practice Test with Answers' } as L3,
    sub: { en: 'A full test in the format of the telc B2 exam. Do it online and see at once why an answer is right, or print it.' } as L3,
  },
  dtz: {
    pass: { en: 'Listening and reading count together: from 20 right answers you reach A2, from 33 right answers B1. The result of the whole test is B1 if you reach B1 in speaking and in one other part, and at least A2 in the third part.' } as L3,
    exam: dtz as unknown as Exam, official: 'https://www.gast.de/de/forschung-entwicklung/entwicklung/auftraege/deutsch-test-fuer-zuwanderer-dtz/der-dtz-auf-einen-blick', article: 594,
    meta: { en: 'DTZ Practice Test A2-B1 with Answers, Online and PDF | GoGermany' } as L3,
    desc: { en: 'Free practice test in the format of the Deutsch-Test für Zuwanderer (DTZ): listening, reading, writing and speaking, with answers. Online or as PDF.' } as L3,
    title: { en: 'DTZ Practice Test A2-B1 with Answers' } as L3,
    sub: { en: 'A full test in the format of the final exam of the integration course. Do it online or print it.' } as L3,
  },
}
