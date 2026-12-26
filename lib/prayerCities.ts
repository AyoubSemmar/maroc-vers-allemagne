// Cities with their own prayer times page. Names: lib/germanCities.ts (key =
// Arabic name); cities that aren't listed there carry their names here.
import type { AppLocale } from '@/i18n/routing'
import { cityLabel } from './germanCities'
import type { Place } from './prayerTimes'

type City = Place & { de: string; key?: string; ar?: string; fa?: string; ru?: string }

export const PRAYER_CITIES: Record<string, City> = {
  berlin: { de: 'Berlin', key: 'برلين', lat: 52.52, lon: 13.405 },
  hamburg: { de: 'Hamburg', key: 'هامبورغ', lat: 53.5511, lon: 9.9937 },
  muenchen: { de: 'München', key: 'ميونخ', lat: 48.1374, lon: 11.5755 },
  koeln: { de: 'Köln', key: 'كولونيا', lat: 50.9375, lon: 6.9603 },
  frankfurt: { de: 'Frankfurt', key: 'فرانكفورت', lat: 50.1109, lon: 8.6821 },
  stuttgart: { de: 'Stuttgart', key: 'شتوتغارت', lat: 48.7758, lon: 9.1829 },
  duesseldorf: { de: 'Düsseldorf', key: 'دوسلدورف', lat: 51.2277, lon: 6.7735 },
  dortmund: { de: 'Dortmund', key: 'دورتموند', lat: 51.5136, lon: 7.4653 },
  essen: { de: 'Essen', key: 'إيسن', lat: 51.4556, lon: 7.0116 },
  duisburg: { de: 'Duisburg', key: 'دويسبورغ', lat: 51.4344, lon: 6.7623 },
  bochum: { de: 'Bochum', key: 'بوخوم', lat: 51.4818, lon: 7.2162 },
  wuppertal: { de: 'Wuppertal', key: 'فوبرتال', lat: 51.2562, lon: 7.1508 },
  bielefeld: { de: 'Bielefeld', key: 'بيليفيلد', lat: 52.0302, lon: 8.5325 },
  bonn: { de: 'Bonn', key: 'بون', lat: 50.7374, lon: 7.0982 },
  muenster: { de: 'Münster', key: 'مونستر', lat: 51.9607, lon: 7.6261 },
  gelsenkirchen: { de: 'Gelsenkirchen', key: 'غلزنكيرشن', lat: 51.5177, lon: 7.0857 },
  moenchengladbach: { de: 'Mönchengladbach', ar: 'مونشنغلادباخ', fa: 'مونشن‌گلادباخ', ru: 'Мёнхенгладбах', lat: 51.1805, lon: 6.4428 },
  aachen: { de: 'Aachen', key: 'آخن', lat: 50.7753, lon: 6.0839 },
  krefeld: { de: 'Krefeld', ar: 'كريفيلد', fa: 'کرفلد', ru: 'Крефельд', lat: 51.3388, lon: 6.5853 },
  oberhausen: { de: 'Oberhausen', ar: 'أوبرهاوزن', fa: 'اوبرهاوزن', ru: 'Оберхаузен', lat: 51.4963, lon: 6.8638 },
  hagen: { de: 'Hagen', ar: 'هاغن', fa: 'هاگن', ru: 'Хаген', lat: 51.3671, lon: 7.4633 },
  hamm: { de: 'Hamm', ar: 'هام', fa: 'هام', ru: 'Хамм', lat: 51.6739, lon: 7.815 },
  herne: { de: 'Herne', ar: 'هيرنه', fa: 'هرنه', ru: 'Херне', lat: 51.5369, lon: 7.2009 },
  solingen: { de: 'Solingen', ar: 'زولينغن', fa: 'زولینگن', ru: 'Золинген', lat: 51.1652, lon: 7.0671 },
  hannover: { de: 'Hannover', key: 'هانوفر', lat: 52.3759, lon: 9.732 },
  bremen: { de: 'Bremen', key: 'بريمن', lat: 53.0793, lon: 8.8017 },
  braunschweig: { de: 'Braunschweig', key: 'براونشفايغ', lat: 52.2689, lon: 10.5268 },
  osnabrueck: { de: 'Osnabrück', ar: 'أوسنابروك', fa: 'اوسنابروک', ru: 'Оснабрюк', lat: 52.2799, lon: 8.0472 },
  kiel: { de: 'Kiel', key: 'كيل', lat: 54.3233, lon: 10.1228 },
  luebeck: { de: 'Lübeck', key: 'لوبيك', lat: 53.8655, lon: 10.6866 },
  rostock: { de: 'Rostock', key: 'روستوك', lat: 54.0924, lon: 12.0991 },
  leipzig: { de: 'Leipzig', key: 'لايبزيغ', lat: 51.3397, lon: 12.3731 },
  dresden: { de: 'Dresden', key: 'درسدن', lat: 51.0504, lon: 13.7373 },
  chemnitz: { de: 'Chemnitz', key: 'كيمنيتس', lat: 50.8278, lon: 12.9214 },
  magdeburg: { de: 'Magdeburg', key: 'ماغدبورغ', lat: 52.1205, lon: 11.6276 },
  halle: { de: 'Halle (Saale)', key: 'هاله', lat: 51.4828, lon: 11.9697 },
  erfurt: { de: 'Erfurt', key: 'إيرفورت', lat: 50.9848, lon: 11.0299 },
  potsdam: { de: 'Potsdam', key: 'بوتسدام', lat: 52.3906, lon: 13.0645 },
  mainz: { de: 'Mainz', key: 'ماينز', lat: 49.9929, lon: 8.2473 },
  wiesbaden: { de: 'Wiesbaden', key: 'فيسبادن', lat: 50.0782, lon: 8.2398 },
  offenbach: { de: 'Offenbach', ar: 'أوفنباخ', fa: 'اوفن‌باخ', ru: 'Оффенбах', lat: 50.0956, lon: 8.7761 },
  hanau: { de: 'Hanau', ar: 'هاناو', fa: 'هاناو', ru: 'Ханау', lat: 50.1264, lon: 8.9283 },
  darmstadt: { de: 'Darmstadt', ar: 'دارمشتات', fa: 'دارمشتات', ru: 'Дармштадт', lat: 49.8728, lon: 8.6512 },
  kassel: { de: 'Kassel', ar: 'كاسل', fa: 'کاسل', ru: 'Кассель', lat: 51.3127, lon: 9.4797 },
  mannheim: { de: 'Mannheim', key: 'مانهايم', lat: 49.4875, lon: 8.466 },
  ludwigshafen: { de: 'Ludwigshafen', ar: 'لودفيغسهافن', fa: 'لودویگس‌هافن', ru: 'Людвигсхафен', lat: 49.4774, lon: 8.4452 },
  heidelberg: { de: 'Heidelberg', key: 'هايدلبرغ', lat: 49.3988, lon: 8.6724 },
  karlsruhe: { de: 'Karlsruhe', key: 'كارلسروه', lat: 49.0069, lon: 8.4037 },
  heilbronn: { de: 'Heilbronn', ar: 'هايلبرون', fa: 'هایلبرون', ru: 'Хайльбронн', lat: 49.1427, lon: 9.2109 },
  ulm: { de: 'Ulm', ar: 'أولم', fa: 'اولم', ru: 'Ульм', lat: 48.4011, lon: 9.9876 },
  freiburg: { de: 'Freiburg', key: 'فرايبورغ', lat: 47.999, lon: 7.8421 },
  saarbruecken: { de: 'Saarbrücken', key: 'زاربروكن', lat: 49.2402, lon: 6.9969 },
  nuernberg: { de: 'Nürnberg', key: 'نورنبرغ', lat: 49.4521, lon: 11.0767 },
  augsburg: { de: 'Augsburg', key: 'أوغسبورغ', lat: 48.3705, lon: 10.8978 },
  ingolstadt: { de: 'Ingolstadt', ar: 'إنغولشتات', fa: 'اینگولشتات', ru: 'Ингольштадт', lat: 48.7665, lon: 11.4258 },
}

export function prayerCityName(slug: string, locale: AppLocale): string {
  const c = PRAYER_CITIES[slug]
  if (c.key) return cityLabel(c.key, locale)
  return (locale === 'ar' && c.ar) || (locale === 'fa' && c.fa) || (locale === 'ru' && c.ru) || c.de
}
