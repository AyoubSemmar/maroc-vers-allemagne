// Live gold and silver price in euros. Source: gold-api.com, free, no key,
// commercial use allowed (https://gold-api.com/terms, section 9). Never call
// it the "LBMA price": that name is licensed.
const OUNCE = 31.1034768

export type MetalPrices = { gold: number; silver: number; at: string }

/** Price of one gram of pure metal, or null if the source doesn't answer. */
export async function metalPrices(): Promise<MetalPrices | null> {
  try {
    const [gold, silver] = await Promise.all(['XAU', 'XAG'].map(async (symbol) => {
      const res = await fetch(`https://api.gold-api.com/price/${symbol}/EUR`, { next: { revalidate: 300 }, signal: AbortSignal.timeout(8000) })
      const data = await res.json()
      if (!res.ok || data.currency !== 'EUR' || !(data.price > 0)) throw new Error(`${symbol} ${res.status}`)
      return data as { price: number; updatedAt: string }
    }))
    return { gold: gold.price / OUNCE, silver: silver.price / OUNCE, at: gold.updatedAt }
  } catch (e) {
    console.error('[gold-price]', e instanceof Error ? e.message : e)
    return null
  }
}

/** Share of pure gold per carat; 22 carat = 916 as stamped on jewellery. */
export const CARATS = [[24, 1], [22, 0.916], [21, 0.875], [18, 0.75], [14, 0.585]] as const
/** Turkish coins, 22 carat (Darphane): weight in grams. */
export const COINS = [['ceyrek', 1.754], ['yarim', 3.508], ['tam', 7.016], ['ata', 7.216]] as const
export const COIN_PURITY = 22 / 24
export const OUNCE_GRAMS = OUNCE
