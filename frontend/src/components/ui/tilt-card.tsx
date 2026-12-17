"use client"

// Adaptado de https://spell.sh/r/tilt-card.json
import { useRef, useState, useCallback } from "react"
import { cn } from "@/lib/utils"
import { useMovimentoReduzido } from "@/lib/movimento"

export interface TiltCardProps {
  tiltLimit?: number
  scale?: number
  perspective?: number
  effect?: "gravitate" | "evade"
  spotlight?: boolean
  origem?: string
  mascara?: string
  className?: string
  style?: React.CSSProperties
  children?: React.ReactNode
}

export function TiltCard({
  tiltLimit = 15,
  scale = 1.05,
  perspective = 1200,
  effect = "evade",
  spotlight = true,
  origem = "50% 50%",
  mascara,
  className,
  style,
  children,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const reduzido = useMovimentoReduzido()
  const neutro = `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`
  const [transform, setTransform] = useState(neutro)
  const [spotlightPos, setSpotlightPos] = useState({ x: 50, y: 50 })
  const [isHovered, setIsHovered] = useState(false)

  const dir = effect === "evade" ? -1 : 1

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (e.pointerType !== "mouse") return
      const el = cardRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const px = (e.clientX - rect.left) / rect.width
      const py = (e.clientY - rect.top) / rect.height
      if (!reduzido) {
        const xRot = (py - 0.5) * (tiltLimit * 2) * dir
        const yRot = (px - 0.5) * -(tiltLimit * 2) * dir
        setTransform(
          `perspective(${perspective}px) rotateX(${xRot}deg) rotateY(${yRot}deg) scale3d(${scale}, ${scale}, ${scale})`
        )
      }
      if (spotlight) {
        setSpotlightPos({ x: px * 100, y: py * 100 })
      }
    },
    [tiltLimit, scale, perspective, dir, spotlight, reduzido]
  )

  const handlePointerEnter = useCallback((e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return
    setIsHovered(true)
  }, [])

  const handlePointerLeave = useCallback(() => {
    setTransform(neutro)
    setIsHovered(false)
  }, [neutro])

  const estiloMascara: React.CSSProperties = mascara
    ? {
        maskImage: `url(${mascara})`,
        WebkitMaskImage: `url(${mascara})`,
        maskSize: "100% 100%",
        WebkitMaskSize: "100% 100%",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
      }
    : {}

  return (
    <div
      ref={cardRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn("will-change-transform relative overflow-hidden", className)}
      style={{
        transform,
        transformOrigin: origem,
        transition: "transform 0.2s ease-out",
        transformStyle: "preserve-3d",
        ...style,
      }}
    >
      {children}
      {spotlight && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
          style={{
            opacity: isHovered ? 1 : 0,
            transition: "opacity 0.3s",
            ...estiloMascara,
          }}
        >
          <div
            className="absolute w-[200%] h-[200%] rounded-full opacity-100"
            style={{
              left: `${spotlightPos.x}%`,
              top: `${spotlightPos.y}%`,
              transform: "translate(-50%, -50%)",
              background:
                "radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 40%)",
            }}
          />
        </div>
      )}
    </div>
  )
}
