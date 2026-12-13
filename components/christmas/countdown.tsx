"use client"

import { useEffect, useState } from "react"
import { CHRISTMAS_ENDS } from "@/lib/christmas"

const pad = (n: number) => String(n).padStart(2, "0")

export function Countdown() {
  const [left, setLeft] = useState<number | null>(null)

  useEffect(() => {
    const tick = () => setLeft(Math.max(0, CHRISTMAS_ENDS.getTime() - Date.now()))
    tick()
    const t = setInterval(tick, 1000)
    return () => clearInterval(t)
  }, [])

  // Render nothing on the server and until mounted, so there is no hydration mismatch.
  if (left === null || left === 0) return null

  const s = Math.floor(left / 1000)
  const units = [
    { v: Math.floor(s / 86400), label: "DAYS" },
    { v: Math.floor((s % 86400) / 3600), label: "HRS" },
    { v: Math.floor((s % 3600) / 60), label: "MIN" },
    { v: s % 60, label: "SEC" },
  ]

  return (
    <div className="mt-8">
      <div className="text-[10px] tracking-[0.3em] text-muted-foreground mb-3">OFFERS END 10 JANUARY</div>
      <div className="flex justify-center gap-3 md:gap-4">
        {units.map(u => (
          <div key={u.label} className="w-16 md:w-20 border border-[#ffc94d]/30 bg-background/60 py-3">
            <div className="font-display text-3xl md:text-4xl text-[#ffc94d] leading-none tabular-nums">{pad(u.v)}</div>
            <div className="text-[9px] tracking-[0.2em] text-muted-foreground mt-1.5">{u.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
