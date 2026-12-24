'use client'

import { useSearchParams } from 'next/navigation'

const TEXT: Record<string, string> = {
  wrong: 'Wrong password. Please try again.',
  wait: 'Too many wrong tries. Please wait 15 minutes, or log in with your admin account.',
}

export default function LoginNotice() {
  const text = TEXT[useSearchParams().get('login') ?? '']
  return text ? <p role="alert" style={{ color: '#c0392b', fontWeight: 600 }}>{text}</p> : null
}
