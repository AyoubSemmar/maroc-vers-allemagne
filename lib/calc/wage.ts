// Hourly and monthly pay. A month has 52 / 12 = 13 / 3 = 4.33 weeks.
export const WEEKS = 52 / 12
export const hourly = (month: number, week: number) => (week > 0 ? month / (week * WEEKS) : 0)
export const monthly = (hour: number, week: number) => Math.round(hour * week * WEEKS * 100) / 100
