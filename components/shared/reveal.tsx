"use client"

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react"

import { cn } from "@/lib/utils"

type RevealProps = {
  children: ReactNode
  className?: string
  /** Atraso em ms, para escalonar itens de uma lista. */
  delay?: number
  as?: "div" | "li" | "article"
}

/** Mostra o conteúdo ao entrar na tela. O CSS (.tm-reveal) respeita prefers-reduced-motion. */
export function Reveal({ children, className, delay = 0, as: Tag = "div" }: RevealProps) {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const style = { "--tm-delay": `${delay}ms` } as CSSProperties

  return (
    <Tag
      ref={ref as never}
      data-visible={visible}
      style={style}
      className={cn("tm-reveal", className)}
    >
      {children}
    </Tag>
  )
}
