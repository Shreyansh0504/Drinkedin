import { createClient } from "@/lib/supabase/server"
import { PostComposer } from "@/components/feed/post-composer"
import { FeedList } from "@/components/feed/feed-list"

export default async function FeedPage() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()

  // Fetch initial posts with author info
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
    .order("created_at", { ascending: false })
    .limit(20)

  // Get user's profile
  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, avatar_url")
    .eq("id", user?.id)
    .single()

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6"><span className="eyebrow">The social lounge</span><h1 className="mt-3 font-serif text-3xl font-semibold">The Pour</h1><p className="mt-1 text-sm text-muted-foreground">Ideas, moments, and conversations from your circle.</p></div>
      <PostComposer
        userId={user?.id || ""}
        userAvatar={profile?.avatar_url}
        userName={profile?.full_name || ""}
      />
      <FeedList
        initialPosts={posts || []}
        currentUserId={user?.id || ""}
      />
    </div>
  )
}
