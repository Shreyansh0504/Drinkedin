"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import { UserPlus, Loader2, Briefcase } from "lucide-react"

interface Profile {
  id: string
  full_name: string | null
  avatar_url: string | null
  headline: string | null
  company: string | null
}

interface PeopleSuggestionsProps {
  suggestions: Profile[]
  currentUserId: string
}

export function PeopleSuggestions({ suggestions: initialSuggestions, currentUserId }: PeopleSuggestionsProps) {
  const router = useRouter()
  const [suggestions, setSuggestions] = useState(initialSuggestions)
  const [loadingId, setLoadingId] = useState<string | null>(null)
  const [sentRequests, setSentRequests] = useState<Set<string>>(new Set())

  const handleConnect = async (profileId: string) => {
    setLoadingId(profileId)
    const supabase = createClient()

    const { error } = await supabase.from("connections").insert({
      user_id: currentUserId,
      connected_user_id: profileId,
      status: "pending",
    })

    if (!error) {
      setSentRequests((prev) => new Set(prev).add(profileId))
    }

    setLoadingId(null)
    router.refresh()
  }

  if (suggestions.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
        <h3 className="font-serif text-xl font-semibold">The bar is quiet right now</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Check back later to discover more professionals to connect with.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        People you may want to toast with
      </p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {suggestions.map((profile) => {
          const displayName = profile.full_name || "Anonymous"
          const initials = displayName
            .split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase()
            .slice(0, 2)

          const isLoading = loadingId === profile.id
          const hasSentRequest = sentRequests.has(profile.id)

          return (
            <Card key={profile.id} className="overflow-hidden">
              {/* Card Background */}
              <div className="h-16 bg-gradient-to-r from-primary/20 via-primary/10 to-accent/20" />
              
              <CardContent className="relative pt-0 pb-4 px-4">
                {/* Avatar */}
                <div className="-mt-8 mb-3">
                  <Link href={`/profile/${profile.id}`}>
                    <Avatar className="h-16 w-16 border-4 border-background">
                      <AvatarImage src={profile.avatar_url || undefined} alt={displayName} />
                      <AvatarFallback className="bg-primary text-lg text-primary-foreground">
                        {initials}
                      </AvatarFallback>
                    </Avatar>
                  </Link>
                </div>

                <Link
                  href={`/profile/${profile.id}`}
                  className="font-semibold hover:underline block truncate"
                >
                  {displayName}
                </Link>
                <p className="text-sm text-muted-foreground truncate">
                  {profile.headline || "DrinkedIn Member"}
                </p>
                
                {profile.company && (
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Briefcase className="h-3 w-3" />
                    {profile.company}
                  </p>
                )}

                <Button
                  className="mt-4 w-full"
                  variant={hasSentRequest ? "secondary" : "default"}
                  size="sm"
                  onClick={() => handleConnect(profile.id)}
                  disabled={isLoading || hasSentRequest}
                >
                  {isLoading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : hasSentRequest ? (
                    "Request Sent"
                  ) : (
                    <>
                      <UserPlus className="mr-2 h-4 w-4" />
                      Raise a Glass
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
