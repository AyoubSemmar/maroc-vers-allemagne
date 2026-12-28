/**
 * The order in which the answers of a question are shown. The right answer was
 * written as the second or third option far too often, so learners could guess.
 * The order depends only on the key: the same on the server, in the browser and
 * on every visit. Two options (yes/no) keep their order.
 */
export function mixOrder(count: number, key: string): number[] {
  const order = Array.from({ length: count }, (_, i) => i)
  if (count < 3) return order
  let h = 2166136261
  for (let i = 0; i < key.length; i++) h = Math.imul(h ^ key.charCodeAt(i), 16777619)
  for (let i = count - 1; i > 0; i--) {
    h = Math.imul(h ^ (h >>> 15), 2246822507)
    h = Math.imul(h ^ (h >>> 13), 3266489909)
    const j = ((h ^ (h >>> 16)) >>> 0) % (i + 1)
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  return order
}

/** An answer such as "both A and C" only makes sense in the written order. */
export const mixOptions = (options: string[], key: string): string[] =>
  options.some((o) => /\b[A-D]\b.*\b[A-D]\b/.test(o)) ? options : mixOrder(options.length, key).map((i) => options[i])
