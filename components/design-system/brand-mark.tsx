import { Wine } from "lucide-react"
import { cn } from "@/lib/utils"
export function BrandMark({ compact = false, className }: { compact?: boolean; className?: string }) {
  return <span className={cn("inline-flex items-center gap-2.5", className)}><span className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-primary/30 bg-[linear-gradient(145deg,var(--wine),var(--plum))] shadow-[0_0_28px_oklch(0.6_0.17_25/.25)]"><Wine className="h-5 w-5 text-[#ffe5b0]" /><span className="absolute inset-x-2 top-1 h-px bg-white/30" /></span>{!compact && <span className="font-serif text-xl font-semibold tracking-tight">Drinked<span className="text-primary">In</span></span>}</span>
}
