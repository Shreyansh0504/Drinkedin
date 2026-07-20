import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { AppNav } from "@/components/app-nav"
import { AnimatedBackground } from "@/components/design-system/animated-background"

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  // Fetch user profile
  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, avatar_url, headline")
    .eq("id", user.id)
    .single()

  // Fetch unread notification count
  const { count: notificationCount } = await supabase
    .from("notifications")
    .select("*", { count: "exact", head: true })
    .eq("user_id", user.id)
    .eq("is_read", false)

  return (
    <div className="relative min-h-screen">
      <AnimatedBackground subtle />
      <AppNav
        user={{
          id: user.id,
          email: user.email || "",
          user_metadata: user.user_metadata as {
            first_name?: string
            last_name?: string
            full_name?: string
            avatar_url?: string
          },
        }}
        profile={profile}
        notificationCount={notificationCount || 0}
      />
      <main className="pb-24 sm:pb-4">{children}</main>
    </div>
  )
}
