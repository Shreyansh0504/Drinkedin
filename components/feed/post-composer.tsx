"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import { ImageIcon, MapPin, Loader2, X } from "lucide-react"
import { cn } from "@/lib/utils"

interface PostComposerProps {
  userId: string
  userAvatar?: string | null
  userName: string
}

export function PostComposer({ userId, userAvatar, userName }: PostComposerProps) {
  const router = useRouter()
  const [content, setContent] = useState("")
  const [venue, setVenue] = useState("")
  const [showVenueInput, setShowVenueInput] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const initials = userName
    ?.split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2) || "?"

  const handleSubmit = async () => {
    if (!content.trim() || !userId) return

    setIsLoading(true)

    const supabase = createClient()

    const { error } = await supabase.from("posts").insert({
      user_id: userId,
      content: content.trim(),
      venue_name: venue.trim() || null,
    })

    if (error) {
      console.error("Error creating post:", error)
      setIsLoading(false)
      return
    }

    setContent("")
    setVenue("")
    setShowVenueInput(false)
    setIsLoading(false)
    router.refresh()
  }

  return (
    <Card className="mb-6">
      <CardContent className="p-5">
        <div className="mb-4 flex items-center justify-between"><div><p className="font-serif text-lg font-semibold">Pour a Thought</p><p className="text-xs text-muted-foreground">What are you bringing to the table?</p></div><span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_12px_var(--primary)]" /></div>
        <div className="flex gap-3">
          <Avatar className="h-10 w-10">
            <AvatarImage src={userAvatar || undefined} alt={userName} />
            <AvatarFallback className="bg-primary/10 text-primary">{initials}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Share an idea, a great spot, or open a conversation..."
              aria-label="Pour a thought"
              className="min-h-[100px] w-full resize-none rounded-xl border border-transparent bg-white/[.02] p-3 text-sm transition-all placeholder:text-muted-foreground focus:border-primary/25 focus:bg-white/[.035] focus:outline-none focus:ring-0"
            />
            
            {showVenueInput && (
              <div className="mt-2 flex items-center gap-2 rounded-lg border border-border bg-secondary/50 px-3 py-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  value={venue}
                  onChange={(e) => setVenue(e.target.value)}
                  placeholder="Which bar or venue?"
                  className="flex-1 bg-transparent text-sm placeholder:text-muted-foreground focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => {
                    setVenue("")
                    setShowVenueInput(false)
                  }}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}

            <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
              <div className="flex items-center gap-1">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="h-8 gap-1.5 text-muted-foreground"
                  disabled
                >
                  <ImageIcon className="h-4 w-4" />
                  <span className="hidden sm:inline">Add a photo</span>
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className={cn(
                    "h-8 gap-1.5",
                    showVenueInput ? "text-primary" : "text-muted-foreground"
                  )}
                  onClick={() => setShowVenueInput(!showVenueInput)}
                >
                  <MapPin className="h-4 w-4" />
                  <span className="hidden sm:inline">Check In at the Bar</span>
                </Button>
              </div>
              <Button
                onClick={handleSubmit}
                disabled={!content.trim() || isLoading}
                size="sm" className="liquid-button"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Posting...
                  </>
                ) : (
                    "Serve"
                )}
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
