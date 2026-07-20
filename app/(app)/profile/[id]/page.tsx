import { notFound } from "next/navigation"
import Link from "next/link"
import { createClient } from "@/lib/supabase/server"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  MapPin, 
  Briefcase, 
  Calendar, 
  Link as LinkIcon, 
  Settings, 
  UserPlus,
  UserCheck,
  Clock
} from "lucide-react"
import { ProfilePosts } from "@/components/profile/profile-posts"
import { ConnectionButton } from "@/components/profile/connection-button"
import { format } from "date-fns"

interface ProfilePageProps {
  params: Promise<{ id: string }>
}

export default async function ProfilePage({ params }: ProfilePageProps) {
  const { id } = await params
  const supabase = await createClient()

  const { data: { user: currentUser } } = await supabase.auth.getUser()

  // Fetch profile
  const { data: profile, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", id)
    .single()

  if (error || !profile) {
    notFound()
  }

  // Fetch user's posts
  const { data: posts } = await supabase
    .from("posts")
    .select(`
      *,
      profiles:user_id (
        id,
        full_name,
        avatar_url,
        headline
      ),
      likes (
        id,
        user_id
      ),
      comments (
        id
      )
    `)
    .eq("user_id", id)
    .order("created_at", { ascending: false })
    .limit(20)

  // Check connection status
  let connectionStatus: "none" | "pending" | "connected" = "none"
  if (currentUser && currentUser.id !== id) {
    const { data: connection } = await supabase
      .from("connections")
      .select("status")
      .or(`and(user_id.eq.${currentUser.id},connected_user_id.eq.${id}),and(user_id.eq.${id},connected_user_id.eq.${currentUser.id})`)
      .single()

    if (connection) {
      connectionStatus = connection.status as "pending" | "connected"
    }
  }

  const isOwnProfile = currentUser?.id === id
  const displayName = profile.full_name || "Anonymous"
  const initials = displayName
    .split(" ")
    .map((n: string) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)

  // Count connections
  const { count: connectionCount } = await supabase
    .from("connections")
    .select("*", { count: "exact", head: true })
    .eq("status", "connected")
    .or(`user_id.eq.${id},connected_user_id.eq.${id}`)

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Profile Header */}
      <Card className="overflow-hidden border-primary/20">
        {/* Cover Image */}
        <div className="relative h-36 overflow-hidden bg-[radial-gradient(circle_at_20%_20%,oklch(0.72_0.14_65/.22),transparent_32%),linear-gradient(120deg,var(--wine),var(--plum),#120c14)] sm:h-52"><div className="ambient-grid absolute inset-0 opacity-30"/><div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"/></div>
        
        <CardContent className="relative px-6 pb-6">
          {/* Avatar */}
          <div className="absolute -top-12 left-6 sm:-top-16">
            <Avatar className="avatar-glow h-24 w-24 border-4 border-background sm:h-32 sm:w-32">
              <AvatarImage src={profile.avatar_url || undefined} alt={displayName} />
              <AvatarFallback className="bg-primary text-2xl text-primary-foreground sm:text-3xl">
                {initials}
              </AvatarFallback>
            </Avatar>
          </div>

          {/* Actions */}
          <div className="flex justify-end pt-4">
            {isOwnProfile ? (
              <Button variant="outline" asChild>
                <Link href="/settings/profile">
                  <Settings className="mr-2 h-4 w-4" />
                  Refresh Your Pour
                </Link>
              </Button>
            ) : (
              <ConnectionButton
                targetUserId={id}
                currentUserId={currentUser?.id || ""}
                initialStatus={connectionStatus}
              />
            )}
          </div>

          {/* Profile Info */}
          <div className="mt-8 sm:mt-12">
            <h1 className="font-serif text-2xl font-bold sm:text-3xl">{displayName}</h1>
            {profile.headline && (
              <p className="mt-1 text-lg text-muted-foreground">{profile.headline}</p>
            )}

            <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted-foreground">
              {profile.location && (
                <div className="flex items-center gap-1.5">
                  <MapPin className="h-4 w-4" />
                  {profile.location}
                </div>
              )}
              {profile.company && (
                <div className="flex items-center gap-1.5">
                  <Briefcase className="h-4 w-4" />
                  {profile.company}
                </div>
              )}
              <div className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                Joined {format(new Date(profile.created_at), "MMMM yyyy")}
              </div>
            </div>

            {profile.website && (
              <a
                href={profile.website}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
              >
                <LinkIcon className="h-4 w-4" />
                {profile.website.replace(/^https?:\/\//, "")}
              </a>
            )}

            {profile.bio && (
              <p className="mt-4 text-sm leading-relaxed">{profile.bio}</p>
            )}

            {/* Stats */}
            <div className="mt-6 flex gap-6 border-t border-border pt-6">
              <div>
                <span className="text-2xl font-bold">{connectionCount || 0}</span>
                <span className="ml-1 text-sm text-muted-foreground">at my table</span>
              </div>
              <div>
                <span className="text-2xl font-bold">{posts?.length || 0}</span>
                <span className="ml-1 text-sm text-muted-foreground">recent pours</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Profile Content Tabs */}
      <Tabs defaultValue="posts" className="mt-6">
        <TabsList className="w-full justify-start">
          <TabsTrigger value="posts">Recent Pours</TabsTrigger>
          <TabsTrigger value="about">My Story</TabsTrigger>
        </TabsList>
        
        <TabsContent value="posts" className="mt-6">
          <ProfilePosts
            posts={posts || []}
            currentUserId={currentUser?.id || ""}
          />
        </TabsContent>
        
        <TabsContent value="about" className="mt-6">
          <Card>
            <CardContent className="p-6">
              <h3 className="font-serif text-xl font-semibold">My Story</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {profile.bio || "This member hasn't added a bio yet."}
              </p>

              {(profile.favorite_drink || profile.favorite_venue) && (
                <div className="mt-6 space-y-4 border-t border-border pt-6">
                  {profile.favorite_drink && (
                    <div>
                      <h4 className="text-sm font-medium text-primary">Signature Drink</h4>
                      <p className="mt-1 text-sm text-muted-foreground">{profile.favorite_drink}</p>
                    </div>
                  )}
                  {profile.favorite_venue && (
                    <div>
                      <h4 className="text-sm font-medium text-primary">Preferred Spot</h4>
                      <p className="mt-1 text-sm text-muted-foreground">{profile.favorite_venue}</p>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
