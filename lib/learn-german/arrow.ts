import { dirFor, type AppLocale } from '@/i18n/routing'

/** The course texts carry their own arrows in some places. Take them out and
 *  let the page draw one, in reading direction. */
export const bare = (text: string) => text.replace(/[←→▶]\uFE0F?/g, '').trim()
export const onward = (locale: string) => (dirFor(locale as AppLocale) === 'rtl' ? '←' : '→')
export const backward = (locale: string) => (dirFor(locale as AppLocale) === 'rtl' ? '→' : '←')
