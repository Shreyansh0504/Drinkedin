import * as React from "react"
import { cn } from "@/lib/utils"

export function GlassCard({ className, strong = false, ...props }: React.ComponentProps<"div"> & { strong?: boolean }) {
  return <div className={cn(strong ? "glass-strong" : "glass", "glass-card rounded-2xl", className)} {...props} />
}
export function SectionHeading({ eyebrow, title, description, align = "center" }: { eyebrow?: string; title: React.ReactNode; description?: string; align?: "left" | "center" }) {
  return <div className={cn("reveal", align === "center" && "mx-auto max-w-3xl text-center")}>
    {eyebrow && <span className="eyebrow">{eyebrow}</span>}
    <h2 className="mt-5 font-serif text-3xl font-semibold tracking-tight sm:text-5xl">{title}</h2>
    {description && <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">{description}</p>}
  </div>
}
