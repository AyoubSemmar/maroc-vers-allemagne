import { notFound } from 'next/navigation'

// Any address that no other page answers. Without this file Next.js shows its own
// bare 404 screen instead of app/[locale]/not-found.tsx.
export default function UnknownAddress() {
  notFound()
}
