"use client"

import { useEffect, useRef, useState } from "react"

type ProjectPreviewProps = {
  name: string
  webmSrc: string
  mp4Src: string
  posterSrc: string
  posterAvifSrc?: string
}

/**
 * Prévia do projeto como parte da página, sem cara de player: sem barra,
 * sem botão. Toca sozinha (muda, em loop) só quando está na tela.
 * Com prefers-reduced-motion fica a imagem parada.
 */
export function ProjectPreview({ name, webmSrc, mp4Src, posterSrc, posterAvifSrc }: ProjectPreviewProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [motionOk, setMotionOk] = useState(false)
  const [near, setNear] = useState(false)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const apply = () => setMotionOk(!media.matches)
    apply()
    media.addEventListener("change", apply)
    return () => media.removeEventListener("change", apply)
  }, [])

  useEffect(() => {
    const node = rootRef.current
    if (!node) return
    const nearObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setNear(true)
      },
      { rootMargin: "320px 0px" },
    )
    const viewObserver = new IntersectionObserver(([entry]) => setInView(Boolean(entry?.isIntersecting)), {
      threshold: 0.25,
    })
    nearObserver.observe(node)
    viewObserver.observe(node)
    return () => {
      nearObserver.disconnect()
      viewObserver.disconnect()
    }
  }, [])

  const mountVideo = motionOk && near

  useEffect(() => {
    const video = videoRef.current
    if (!video || !mountVideo) return
    if (inView) void video.play().catch(() => {})
    else video.pause()
  }, [inView, mountVideo])

  return (
    <div
      ref={rootRef}
      className="relative aspect-video overflow-hidden rounded-3xl bg-navy ring-1 ring-black/5 dark:ring-white/10"
    >
      <picture>
        {posterAvifSrc ? <source srcSet={posterAvifSrc} type="image/avif" /> : null}
        <img
          src={posterSrc}
          alt={`Tela de ${name}`}
          width={1600}
          height={900}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </picture>
      {mountVideo ? (
        <video
          ref={videoRef}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          muted
          loop
          playsInline
          autoPlay
          preload="metadata"
          poster={posterSrc}
          aria-hidden="true"
          tabIndex={-1}
          disablePictureInPicture
        >
          <source src={webmSrc} type="video/webm" />
          <source src={mp4Src} type="video/mp4" />
        </video>
      ) : null}
    </div>
  )
}
