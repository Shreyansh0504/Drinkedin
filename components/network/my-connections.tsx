"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Search, MoreHorizontal, UserMinus, MessageCircle, Loader2 } from "lucide-react"

interface Profile {
  id: string
  full_name: string | null
  avatar_url: string | null
  headline: string | null
}

interface Connection {
  id: string
  created_at: string
  user_id: string
  connected_user_id: string
  requester: Profile
  requested: Profile
}

interface MyConnectionsProps {
  connections: Connection[]
  currentUserId: string
}

export function MyConnections({ connections: initialConnections, currentUserId }: MyConnectionsProps) {
  const router = useRouter()
  const [connections, setConnections] = useState(initialConnections)
  const [searchQuery, setSearchQuery] = useState("")
  const [loadingId, setLoadingId] = useState<string | null>(null)

  const handleRemoveConnection = async (connectionId: string) => {
    setLoadingId(connectionId)
    const supabase = createClient()

    await supabase.from("connections").delete().eq("id", connectionId)

    setConnections((prev) => prev.filter((c) => c.id !== connectionId))
    setLoadingId(null)
    router.refresh()
  }

  // Get the other person's profile from each connection
  const getConnectionProfile = (connection: Connection): Profile => {
    return connection.user_id === currentUserId
      ? connection.requested
      : connection.requester
  }

  const filteredConnections = connections.filter((connection) => {
    const profile = getConnectionProfile(connection)
    const name = profile?.full_name?.toLowerCase() || ""
    const headline = profile?.headline?.toLowerCase() || ""
    const query = searchQuery.toLowerCase()
    return name.includes(query) || headline.includes(query)
  })

  if (connections.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
        <h3 className="font-serif text-xl font-semibold">Your table is ready</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Raise a glass with professionals you want in your circle.
          </p>
          <Button className="mt-4" asChild>
            <Link href="/network?tab=discover">Find People to Toast With</Link>
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Find someone at your table..."
          aria-label="Search your drinking circle"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Connections List */}
      <div className="grid gap-3 sm:grid-cols-2">
        {filteredConnections.map((connection) => {
          const profile = getConnectionProfile(connection)
          const displayName = profile?.full_name || "Anonymous"
          const initials = displayName
            .split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase()
            .slice(0, 2)

          const isLoading = loadingId === connection.id

          return (
            <Card key={connection.id}>
              <CardContent className="flex items-center gap-4 p-4">
                <Link href={`/profile/${profile?.id}`}>
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={profile?.avatar_url || undefined} alt={displayName} />
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                </Link>
                
                <div className="flex-1 min-w-0">
                  <Link
                    href={`/profile/${profile?.id}`}
                    className="font-semibold hover:underline truncate block"
                  >
                    {displayName}
                  </Link>
                  <p className="text-sm text-muted-foreground truncate">
                    {profile?.headline || "DrinkedIn Member"}
                  </p>
                </div>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      {isLoading ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <MoreHorizontal className="h-4 w-4" />
                      )}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem asChild>
                      <Link href={`/profile/${profile?.id}`} className="cursor-pointer">
                        <MessageCircle className="mr-2 h-4 w-4" />
                        View Profile
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => handleRemoveConnection(connection.id)}
                      className="text-destructive focus:text-destructive cursor-pointer"
                    >
                      <UserMinus className="mr-2 h-4 w-4" />
                        Leave the Table
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {filteredConnections.length === 0 && searchQuery && (
        <Card>
          <CardContent className="py-8 text-center">
            <p className="text-sm text-muted-foreground">
              No connections found matching &quot;{searchQuery}&quot;
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
