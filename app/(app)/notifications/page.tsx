import { createClient } from "@/lib/supabase/server"
import { NotificationsList } from "@/components/notifications/notifications-list"

export default async function NotificationsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return null

  // Fetch notifications with actor info
  const { data: notifications } = await supabase
    .from("notifications")
    .select(`
      id,
      type,
      content,
      link,
      is_read,
      created_at,
      actor:actor_id (
        id,
        full_name,
        avatar_url
      )
    `)
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(50)

  return (
    <div className="mx-auto max-w-2xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-6">
        <span className="eyebrow">Your activity</span><h1 className="mt-3 font-serif text-3xl font-semibold">Last Call</h1>
        <p className="mt-1 text-muted-foreground">
          The latest cheers, conversations, and invitations to your table.
        </p>
      </div>

      <NotificationsList
        initialNotifications={notifications || []}
        currentUserId={user.id}
      />
    </div>
  )
}
