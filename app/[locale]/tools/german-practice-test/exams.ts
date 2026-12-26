import type { Exam } from '@/lib/exams/types'
import type { L3 } from '@/lib/toolStrings'
import b1 from '@/lib/exams/b1.json'
import b2 from '@/lib/exams/b2.json'
import dtz from '@/lib/exams/dtz.json'

type Info = { exam: Exam; official: string; article: number; meta: L3; desc: L3; title: L3; sub: L3; pass: L3 }
const TELC = { en: 'You need at least 135 of 225 points in the written part and 45 of 75 points in the oral part. That is 60 percent each.' } as L3
export const EXAMS: Record<string, Info> = {
  b1: {
    pass: TELC,
    exam: b1 as unknown as Exam, official: 'https://www.telc.net/en/language-examinations/certificate-exams/german/certificate-german-telc-german-b1/', article: 636,
    meta: { en: 'B1 German Practice Test with Answers (telc B1 Format) | GoGermany' } as L3,
    desc: { en: 'Free B1 practice test in the format of the telc B1 exam: reading, grammar, listening, writing and speaking, with answers and reasons. Online or as PDF.' } as L3,
    title: { en: 'German B1 Practice Test with Answers' } as L3,
    sub: { en: 'A full test in the format of the telc B1 exam. Do it online and see at once why an answer is right, or print it.' } as L3,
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
