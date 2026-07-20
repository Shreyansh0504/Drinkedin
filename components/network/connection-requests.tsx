"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { formatDistanceToNow } from "date-fns"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import { Check, X, Loader2 } from "lucide-react"

interface ConnectionRequest {
  id: string
  created_at: string
  user_id: string
  profiles: {
    id: string
    full_name: string | null
    avatar_url: string | null
    headline: string | null
  }
}

interface ConnectionRequestsProps {
  requests: ConnectionRequest[]
  currentUserId: string
}

export function ConnectionRequests({ requests: initialRequests, currentUserId }: ConnectionRequestsProps) {
  const router = useRouter()
  const [requests, setRequests] = useState(initialRequests)
  const [loadingId, setLoadingId] = useState<string | null>(null)

  const handleAccept = async (requestId: string) => {
    setLoadingId(requestId)
    const supabase = createClient()

    await supabase
      .from("connections")
      .update({ status: "connected" })
      .eq("id", requestId)

    setRequests((prev) => prev.filter((r) => r.id !== requestId))
    setLoadingId(null)
    router.refresh()
  }

  const handleDecline = async (requestId: string) => {
    setLoadingId(requestId)
    const supabase = createClient()

    await supabase
      .from("connections")
      .delete()
      .eq("id", requestId)

    setRequests((prev) => prev.filter((r) => r.id !== requestId))
    setLoadingId(null)
    router.refresh()
  }

  if (requests.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
        <h3 className="font-serif text-xl font-semibold">No one is waiting at the door</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Invitations to your table will appear here.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-3">
      {requests.map((request) => {
        const profile = request.profiles
        const displayName = profile?.full_name || "Anonymous"
        const initials = displayName
          .split(" ")
          .map((n) => n[0])
          .join("")
          .toUpperCase()
          .slice(0, 2)

        const isLoading = loadingId === request.id

        return (
          <Card key={request.id}>
            <CardContent className="flex items-center gap-4 p-4">
              <Link href={`/profile/${profile?.id}`}>
                <Avatar className="h-12 w-12">
                  <AvatarImage src={profile?.avatar_url || undefined} alt={displayName} />
                  <AvatarFallback className="bg-primary/10 text-primary">
                    {initials}
                  </AvatarFallback>
                </Avatar>
              </Link>
              
              <div className="flex-1">
                <Link
                  href={`/profile/${profile?.id}`}
                  className="font-semibold hover:underline"
                >
                  {displayName}
                </Link>
                <p className="text-sm text-muted-foreground">
                  {profile?.headline || "DrinkedIn Member"}
                </p>
                <p className="text-xs text-muted-foreground">
                  Sent {formatDistanceToNow(new Date(request.created_at), { addSuffix: true })}
                </p>
              </div>

              <div className="flex gap-2">
                <Button
                  size="sm"
                  onClick={() => handleAccept(request.id)}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <>
                      <Check className="mr-1.5 h-4 w-4" />
                      Let Them In
                    </>
                  )}
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleDecline(request.id)}
                  disabled={isLoading}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
