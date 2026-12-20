import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      // Raise default 1MB limit so admin can upload larger images and long articles
      bodySizeLimit: '15mb',
    },
  },
  // Dutch (nl) was removed as a locale (replaced by zh, 2026-07). Google and
  // old links still hit /nl/* URLs, which now 404 (it's no longer a valid
  // [locale]). 308-redirect them to the English equivalent of the same path so
  // the link equity is kept and the 404s in Search Console clear. This cleared
  // ~220 of the site's real (non-asset) 404s.
  async redirects() {
    return [
      { source: '/nl', destination: '/en', permanent: true },
      { source: '/nl/:path*', destination: '/en/:path*', permanent: true },
    ]
  },
  // Security headers applied to every response.
  // CSP is intentionally NOT set here yet — the site uses inline <script>
  // tags for next-intl + JSON-LD and inline <style> from Tailwind v4, so
  // a strict CSP would need a careful nonce rollout. Adding the headers
  // below first is a free, low-risk win.
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          // Stops the site being framed by OTHER origins (clickjacking), while
          // allowing our own pages to be embedded same-origin — needed by the
          // live classroom, which iframes the Learn German lessons.
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          // Disables MIME sniffing — uploaded files served as image/png
          // can't be reinterpreted as HTML/JS by the browser.
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          // Cross-origin links don't leak full referrer URLs.
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          // Force HTTPS for the next 2 years on this host + subdomains.
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
          // Allow camera/mic/screen-share for our own pages and the embedded
          // JaaS classroom (8x8.vc); meet.jit.si kept for the legacy full-page
          // room redirect. Block geolocation + payment, which we never use.
          { key: 'Permissions-Policy', value: 'camera=(self "https://8x8.vc" "https://meet.jit.si"), microphone=(self "https://8x8.vc" "https://meet.jit.si"), display-capture=(self "https://8x8.vc" "https://meet.jit.si"), geolocation=(), payment=()' },
        ],
      },
    ]
  },
};

export default withNextIntl(nextConfig);
