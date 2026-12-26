import type { L3 } from '@/lib/toolStrings'

// Shared by the prayer times pages and the Ramadan calendar.
export const NAMES = {
  fajr: { en: 'Fajr' } as L3,
  sunrise: { en: 'Sunrise' } as L3,
  dhuhr: { en: 'Dhuhr' } as L3,
  asr: { en: 'Asr' } as L3,
  maghrib: { en: 'Maghrib' } as L3,
  isha: { en: 'Isha' } as L3,
}
export const METHOD_NAMES = {
  diyanet: { en: 'Diyanet (DITIB)' } as L3,
  mwl: { en: 'Muslim World League (18° / 17°)' } as L3,
  deg15: { en: '15° / 15°' } as L3,
}
export const T = {
  eyebrow: { en: 'Prayer times' } as L3,
  method: { en: 'Calculation method' } as L3,
  city: { en: 'City' } as L3,
  date: { en: 'Date' } as L3,
  asrRule: { en: 'Asr' } as L3,
  asr1: { en: 'Standard (Shafi’i, Maliki, Hanbali)' } as L3,
  asr2: { en: 'Later (Hanafi)' } as L3,
  today: { en: 'Prayer times today in {city}' } as L3,
  next: { en: 'Next: {prayer} at {time}, in {left}' } as L3,
  left: { en: '{h} h {m} min' } as L3,
  month: { en: 'Prayer times in {city}: {month}' } as L3,
  prev: { en: 'Previous month' } as L3,
  nextMonth: { en: 'Next month' } as L3,
  near: { en: 'Use my location' } as L3,
  nearName: { en: 'your location' } as L3,
  nearNo: { en: 'We could not find a location in Germany. Please choose a city.' } as L3,
  nearNote: { en: 'Your location stays on your device. We do not store it.' } as L3,
  hijri: { en: 'Hijri date' } as L3,
  hijriNote: { en: 'calculated, may differ by one day' } as L3,
  print: { en: 'Print' } as L3,
  mosque: { en: 'Your mosque can publish times that differ by a few minutes, and in summer by more. In doubt, follow your mosque.' } as L3,
}
