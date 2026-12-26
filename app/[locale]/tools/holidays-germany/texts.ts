import type { L3 } from '@/lib/toolStrings'

export const NAMES: Record<string, L3> = {
  newYear: { en: 'New Year’s Day' }, epiphany: { en: 'Epiphany' }, women: { en: 'International Women’s Day' }, goodFriday: { en: 'Good Friday' },
  easterSunday: { en: 'Easter Sunday' }, easterMonday: { en: 'Easter Monday' }, labour: { en: 'Labour Day' }, ascension: { en: 'Ascension Day' },
  whitSunday: { en: 'Whit Sunday' }, whitMonday: { en: 'Whit Monday' }, corpus: { en: 'Corpus Christi' }, uprising: { en: 'Anniversary of 17 June 1953 (only in 2028)' },
  peace: { en: 'Peace Festival (only in Augsburg)' }, assumption: { en: 'Assumption Day' }, children: { en: 'World Children’s Day' }, unity: { en: 'Day of German Unity' },
  reformation: { en: 'Reformation Day' }, allSaints: { en: 'All Saints’ Day' }, repentance: { en: 'Day of Repentance and Prayer' }, christmas: { en: 'Christmas Day' }, christmas2: { en: 'Second Day of Christmas' },
}
export const STATE_NAMES: Record<string, L3> = {
  BW: { en: 'Baden-Württemberg' }, BY: { en: 'Bavaria' }, BE: { en: 'Berlin' }, BB: { en: 'Brandenburg' }, HB: { en: 'Bremen' }, HH: { en: 'Hamburg' }, HE: { en: 'Hesse' }, MV: { en: 'Mecklenburg-Western Pomerania' },
  NI: { en: 'Lower Saxony' }, NW: { en: 'North Rhine-Westphalia' }, RP: { en: 'Rhineland-Palatinate' }, SL: { en: 'Saarland' }, SN: { en: 'Saxony' }, ST: { en: 'Saxony-Anhalt' }, SH: { en: 'Schleswig-Holstein' }, TH: { en: 'Thuringia' },
}
export const BREAKS: Record<string, L3> = {
  Herbstferien: { en: 'Autumn holidays' }, Weihnachtsferien: { en: 'Christmas holidays' }, Winterferien: { en: 'Winter holidays' }, Frühjahrsferien: { en: 'Spring holidays' },
  Osterferien: { en: 'Easter holidays' }, Pfingstferien: { en: 'Whitsun holidays' }, Sommerferien: { en: 'Summer holidays' }, day: { en: 'Day off school' },
}
export const T = {
  eyebrow: { en: 'Holidays' } as L3,
  public: { en: 'Public holidays in {place} {year}' } as L3,
  germany: { en: 'Germany' } as L3,
  school: { en: 'School holidays in {place}' } as L3,
  date: { en: 'Date' } as L3,
  holiday: { en: 'Holiday' } as L3,
  where: { en: 'Where' } as L3,
  everywhere: { en: 'all of Germany' } as L3,
  parts: { en: 'parts of {states}' } as L3,
  from: { en: 'First day' } as L3,
  to: { en: 'Last day' } as L3,
  today: { en: 'Is today a public holiday?' } as L3,
  yes: { en: 'Yes: {name} ({where}).' } as L3,
  no: { en: 'No, today is not a public holiday.' } as L3,
  sunday: { en: 'Today is Sunday: most shops are closed.' } as L3,
  next: { en: 'Next public holiday: {name}, {date} ({where}).' } as L3,
  partNote: { en: 'Only in some towns of this state' } as L3,
  source: { en: 'School holidays: list of the education ministers (KMK). Single schools can add free days, and a state can still change a date, so check with your school before you book a trip.' } as L3,
}
