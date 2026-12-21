// Central ad configuration, shared by AdSlot (renders units) and AdRail
// (decides whether to show the rail) so the two never disagree.
//
// AdSense ONLY. Adsterra was removed — its ad quality was too low and a clean
// site (no third-party/pop-under networks) reviews far better for AdSense
// approval. The AdSense client id is hardcoded in AdSlot (it's public page
// source for every visitor); per-placement slot ids come from env.
export type AdFormat = 'vertical' | 'in-article'

// AdSense per-placement slot ids (used once the account is approved). No
// baked-in default — AdSense only drives a slot when its id is set.
export const ADSENSE_SLOT: Record<AdFormat, string | undefined> = {
  vertical: process.env.NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR,
  'in-article': process.env.NEXT_PUBLIC_ADSENSE_SLOT_INARTICLE,
}

/** The rail has something to show when any placement has an ad unit configured. */
export const ADS_CONFIGURED = Boolean(
  ADSENSE_SLOT.vertical || ADSENSE_SLOT['in-article'],
)
