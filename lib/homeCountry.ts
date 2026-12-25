import { COUNTRIES, type CountryKey } from '@/lib/documentChecklistData'

// Where a reader most likely comes from. The language gives the first guess
// (it is the same on the server), the clock of the device corrects it.
// The reader can always choose another country.
const BY_LOCALE: Record<string, CountryKey> = {
  ar: 'ma', fr: 'ma', tr: 'tr', fa: 'ir', pt: 'br', hi: 'in', ur: 'pk', zh: 'cn', uk: 'ua', sq: 'al', id: 'id', es: 'co', ru: 'kz', en: 'in', de: 'tr',
}
const BY_ZONE: Record<string, CountryKey> = {
  'Africa/Casablanca': 'ma', 'Africa/El_Aaiun': 'ma', 'Africa/Algiers': 'dz', 'Africa/Tunis': 'tn', 'Africa/Cairo': 'eg', 'Africa/Tripoli': 'ly',
  'Africa/Khartoum': 'sd', 'Africa/Lagos': 'ng', 'Africa/Accra': 'gh', 'Africa/Dakar': 'sn', 'Africa/Abidjan': 'ci', 'Africa/Douala': 'cm',
  'Africa/Kinshasa': 'cd', 'Africa/Addis_Ababa': 'et', 'Africa/Nairobi': 'ke', 'Africa/Dar_es_Salaam': 'tz', 'Africa/Kampala': 'ug',
  'Africa/Kigali': 'rw', 'Africa/Johannesburg': 'za', 'Africa/Harare': 'zw', 'Indian/Antananarivo': 'mg',
  'Europe/Istanbul': 'tr', 'Asia/Istanbul': 'tr', 'Asia/Riyadh': 'sa', 'Asia/Amman': 'jo', 'Asia/Baghdad': 'iq', 'Asia/Tehran': 'ir',
  'Asia/Almaty': 'kz', 'Asia/Baku': 'az', 'Asia/Yerevan': 'am', 'Asia/Bishkek': 'kg', 'Asia/Tashkent': 'uz', 'Asia/Samarkand': 'uz', 'Asia/Tbilisi': 'ge',
  'Asia/Kolkata': 'in', 'Asia/Calcutta': 'in', 'Asia/Shanghai': 'cn', 'Asia/Urumqi': 'cn', 'Asia/Karachi': 'pk', 'Asia/Dhaka': 'bd',
  'Asia/Ho_Chi_Minh': 'vn', 'Asia/Saigon': 'vn', 'Asia/Manila': 'ph', 'Asia/Jakarta': 'id', 'Asia/Pontianak': 'id', 'Asia/Makassar': 'id', 'Asia/Jayapura': 'id',
  'Asia/Ulaanbaatar': 'mn', 'Asia/Kathmandu': 'np', 'Asia/Katmandu': 'np', 'Asia/Colombo': 'lk', 'Asia/Kabul': 'af', 'Asia/Kuala_Lumpur': 'my',
  'Asia/Bangkok': 'th', 'Asia/Tokyo': 'jp', 'Europe/Kyiv': 'ua', 'Europe/Kiev': 'ua', 'Europe/Belgrade': 'rs', 'Europe/Sarajevo': 'ba',
  'Europe/Skopje': 'mk', 'Europe/Podgorica': 'me', 'Europe/Chisinau': 'md', 'Europe/Tirane': 'al', 'Europe/Minsk': 'by',
  'America/Sao_Paulo': 'br', 'America/Bahia': 'br', 'America/Fortaleza': 'br', 'America/Recife': 'br', 'America/Manaus': 'br',
  'America/Bogota': 'co', 'America/Mexico_City': 'mx', 'America/Monterrey': 'mx', 'America/Argentina/Buenos_Aires': 'ar', 'America/Buenos_Aires': 'ar',
  'America/Santiago': 'cl', 'America/Lima': 'pe', 'America/Guayaquil': 'ec', 'America/La_Paz': 'bo', 'America/Asuncion': 'py', 'America/Montevideo': 'uy',
}

export function countryForLocale(locale: string): CountryKey {
  return BY_LOCALE[locale] ?? 'in'
}

/** Browser only: the country of the device's time zone, or null. */
export function countryFromClock(): CountryKey | null {
  try {
    const c = BY_ZONE[Intl.DateTimeFormat().resolvedOptions().timeZone]
    return c && c in COUNTRIES ? c : null
  } catch {
    return null
  }
}

/** Usual school marks: best mark and lowest pass mark. The reader can change both. */
const TWENTY: [number, number] = [20, 10]
const SCALES: Partial<Record<CountryKey, [number, number]>> = {
  ma: TWENTY, dz: TWENTY, tn: TWENTY, sn: TWENTY, ci: TWENTY, cm: TWENTY, ne: TWENTY, td: TWENTY, mg: TWENTY, ir: TWENTY, pe: [20, 11],
  in: [100, 33], pk: [100, 33], cn: [100, 60], ua: [12, 4], kz: [5, 3], kg: [5, 3], uz: [5, 3], by: [10, 3], al: [10, 5], md: [10, 5],
  br: [10, 6], mx: [10, 6], co: [5, 3], cl: [7, 4], ar: [10, 6], rs: [5, 2], ba: [5, 2], mk: [5, 2], me: [5, 2],
}
export const gradeScale = (c: CountryKey): [number, number] => SCALES[c] ?? [100, 50]

/** The official conversion ("modified Bavarian formula"): 1.0 best, 4.0 pass, 5 = not passed. */
export function toGermanGrade(mark: number, best: number, pass: number): number | null {
  if (!(best > pass) || !(mark >= 0) || mark > best) return null
  if (mark < pass) return 5
  return Math.floor((1 + (3 * (best - mark)) / (best - pass)) * 10 + 1e-9) / 10
}
