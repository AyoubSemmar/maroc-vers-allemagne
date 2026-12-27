'use client'

import { useRef, useState } from 'react'
import { useTranslations } from 'next-intl'

type Photo = { src: string; srcSet?: string; sizes?: string }

/** The photo above an article. Tap it to see the whole picture. */
export default function ZoomPhoto({ photo, alt }: { photo: Photo; alt: string }) {
  const t = useTranslations('landing.banner')
  const box = useRef<HTMLDialogElement>(null)
  const [opened, setOpened] = useState(false) // the large file loads on the first tap only
  const close = () => box.current?.close()

  return (
    <>
      <button
        type="button"
        onClick={() => { setOpened(true); box.current?.showModal() }}
        className="block w-full mb-6 rounded-xl cursor-zoom-in"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img {...photo} alt={alt} fetchPriority="high" className="w-full h-72 object-cover rounded-xl" />
      </button>
      {/* A tap anywhere closes it, as do Escape and the phone's back gesture. */}
      <dialog ref={box} onClick={close} aria-label={alt} className="zoom-photo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {opened && <img src={photo.src} srcSet={photo.srcSet} sizes="96vw" alt={alt} />}
        <button type="button" aria-label={t('dismiss')} title={t('dismiss')}>×</button>
      </dialog>
    </>
  )
}
