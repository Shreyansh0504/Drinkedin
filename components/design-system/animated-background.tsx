"use client"
import { useEffect, useState } from "react"

export function AnimatedBackground({ subtle = false }: { subtle?: boolean }) {
  const [position, setPosition] = useState({ x: 50, y: 30 })
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) return
    const onMove = (event: PointerEvent) => setPosition({ x: event.clientX / window.innerWidth * 100, y: event.clientY / window.innerHeight * 100 })
    window.addEventListener("pointermove", onMove, { passive: true })
    return () => window.removeEventListener("pointermove", onMove)
  }, [])
  return <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
    <div className="ambient-grid absolute inset-0 opacity-50" />
    <div className="absolute -left-32 top-[8%] h-[30rem] w-[30rem] rounded-full bg-[var(--wine)] opacity-20 blur-[110px] motion-safe:animate-[drift_15s_ease-in-out_infinite]" />
    <div className="absolute -right-40 top-[28%] h-[34rem] w-[34rem] rounded-full bg-[var(--plum)] opacity-25 blur-[130px] motion-safe:animate-[drift_18s_ease-in-out_infinite_reverse]" />
    <div className="absolute bottom-[-18rem] left-[25%] h-[35rem] w-[50rem] rounded-full bg-[var(--copper)] opacity-10 blur-[150px]" />
    {!subtle && <div className="absolute h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,oklch(0.75_0.13_65/.09),transparent_68%)] transition-[left,top] duration-700" style={{ left: `${position.x}%`, top: `${position.y}%` }} />}
    <div className="absolute bottom-0 left-[12%] h-3 w-3 rounded-full border border-primary/30 motion-safe:animate-[bubble_8s_ease-in_infinite]" />
    <div className="absolute bottom-0 left-[72%] h-2 w-2 rounded-full border border-primary/20 motion-safe:animate-[bubble_11s_2s_ease-in_infinite]" />
  </div>
}
