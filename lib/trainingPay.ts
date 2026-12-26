import data from './trainingPay.json'

/** Pay during training per occupation. Without `base`: average of all collective
 *  agreements on 1 October 2025 (BIBB). `after`: median of all full-time workers (Entgeltatlas 2025). */
export type Training = {
  slug: string; job: string; full: string; months?: number; pay: number[]
  base?: string; from?: string; newer?: [where: string, from: string, pay: number[]][]
  after?: number; atlas?: string | null; first?: [amount: number, unit: 'hour' | 'month']; article?: number; word?: string
}
export const TRAININGS = data as unknown as Training[]
export const searchWord = (t: Training) => t.word ?? t.job
