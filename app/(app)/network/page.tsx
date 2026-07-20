import { createClient } from "@/lib/supabase/server"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ConnectionRequests } from "@/components/network/connection-requests"
import { MyConnections } from "@/components/network/my-connections"
import { PeopleSuggestions } from "@/components/network/people-suggestions"

export default async function NetworkPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return null

  // Fetch pending connection requests (where I'm the target)
  const { data: pendingRequests } = await supabase
    .from("connections")
    .select(`
      id,
      created_at,
      user_id,
      profiles:user_id (
        id,
        full_name,
        avatar_url,
        headline
      )
    `)
    .eq("connected_user_id", user.id)
    .eq("status", "pending")
    .order("created_at", { ascending: false })

  // Fetch my connections
  const { data: connections } = await supabase
    .from("connections")
    .select(`
      id,
      created_at,
      user_id,
      connected_user_id,
      requester:user_id (
        id,
        full_name,
        avatar_url,
        headline
      ),
      requested:connected_user_id (
        id,
        full_name,
        avatar_url,
        headline
      )
    `)
    .eq("status", "connected")
    .or(`user_id.eq.${user.id},connected_user_id.eq.${user.id}`)
    .order("created_at", { ascending: false })

  // Get IDs of connected users
  const connectedIds = new Set<string>()
  connectedIds.add(user.id)
  connections?.forEach((c) => {
    connectedIds.add(c.user_id)
    connectedIds.add(c.connected_user_id)
  })
  pendingRequests?.forEach((r) => {
    connectedIds.add(r.user_id)
  })

  // Fetch suggested people (random users not yet connected)
  const { data: suggestions } = await supabase
    .from("profiles")
    .select("id, full_name, avatar_url, headline, company")
    .not("id", "in", `(${Array.from(connectedIds).join(",")})`)
    .limit(10)

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-6">
        <span className="eyebrow">Your people</span><h1 className="mt-3 font-serif text-3xl font-semibold">My Circle</h1>
        <p className="mt-1 text-muted-foreground">
          Manage your table and discover professionals worth raising a glass with.
        </p>
      </div>

      <Tabs defaultValue="connections" className="space-y-6">
        <TabsList>
          <TabsTrigger value="connections">
            At My Table
            {connections && connections.length > 0 && (
              <span className="ml-1.5 rounded-full bg-secondary px-2 py-0.5 text-xs">
                {connections.length}
              </span>
            )}
          </TabsTrigger>
          <TabsTrigger value="requests">
            Waiting at the Door
            {pendingRequests && pendingRequests.length > 0 && (
              <span className="ml-1.5 rounded-full bg-primary px-2 py-0.5 text-xs text-primary-foreground">
                {pendingRequests.length}
              </span>
            )}
          </TabsTrigger>
          <TabsTrigger value="discover">People to Toast With</TabsTrigger>
        </TabsList>

        <TabsContent value="connections">
          <MyConnections
            connections={connections || []}
            currentUserId={user.id}
          />
        </TabsContent>

        <TabsContent value="requests">
          <ConnectionRequests
            requests={pendingRequests || []}
            currentUserId={user.id}
          />
        </TabsContent>

        <TabsContent value="discover">
          <PeopleSuggestions
            suggestions={suggestions || []}
            currentUserId={user.id}
          />
        </TabsContent>
      </Tabs>
    </div>
  )
}
