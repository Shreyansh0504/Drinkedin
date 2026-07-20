"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { formatDistanceToNow } from "date-fns"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import { 
  Heart, 
  MessageCircle, 
  UserPlus, 
  UserCheck, 
  Bell,
  CheckCheck,
  Loader2
} from "lucide-react"
import { cn } from "@/lib/utils"

interface Notification {
  id: string
  type: string
  content: string
  link: string | null
  is_read: boolean
  created_at: string
  actor: {
    id: string
    full_name: string | null
    avatar_url: string | null
  } | null
}

interface NotificationsListProps {
  initialNotifications: Notification[]
  currentUserId: string
}

const notificationIcons: Record<string, typeof Heart> = {
  like: Heart,
  comment: MessageCircle,
  connection_request: UserPlus,
  connection_accepted: UserCheck,
}

export function NotificationsList({ initialNotifications, currentUserId }: NotificationsListProps) {
  const router = useRouter()
  const [notifications, setNotifications] = useState(initialNotifications)
  const [isMarkingAllRead, setIsMarkingAllRead] = useState(false)

  useEffect(() => {
    const supabase = createClient()

    // Subscribe to new notifications
    const channel = supabase
      .channel("notifications")
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "notifications",
          filter: `user_id=eq.${currentUserId}`,
        },
        async (payload) => {
          // Fetch the complete notification with actor info
          const { data: newNotification } = await supabase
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
            .eq("id", payload.new.id)
            .single()

          if (newNotification) {
            setNotifications((prev) => [newNotification, ...prev])
          }
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [currentUserId])

  const handleMarkAllRead = async () => {
    setIsMarkingAllRead(true)
    const supabase = createClient()

    await supabase
      .from("notifications")
      .update({ is_read: true })
      .eq("user_id", currentUserId)
      .eq("is_read", false)

    setNotifications((prev) =>
      prev.map((n) => ({ ...n, is_read: true }))
    )
    setIsMarkingAllRead(false)
    router.refresh()
  }

  const handleNotificationClick = async (notification: Notification) => {
    if (!notification.is_read) {
      const supabase = createClient()
      await supabase
        .from("notifications")
        .update({ is_read: true })
        .eq("id", notification.id)

      setNotifications((prev) =>
        prev.map((n) =>
          n.id === notification.id ? { ...n, is_read: true } : n
        )
      )
    }

    if (notification.link) {
      router.push(notification.link)
    }
  }

  const unreadCount = notifications.filter((n) => !n.is_read).length

  if (notifications.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <div className="mb-4 flex justify-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
              <Bell className="h-6 w-6 text-muted-foreground" />
            </div>
          </div>
          <h3 className="font-serif text-xl font-semibold">The bar is quiet right now</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            When someone interacts with your posts or profile, you&apos;ll see it here.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {/* Mark All Read Button */}
      {unreadCount > 0 && (
        <div className="flex justify-end">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleMarkAllRead}
            disabled={isMarkingAllRead}
          >
            {isMarkingAllRead ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <CheckCheck className="mr-2 h-4 w-4" />
            )}
            Clear the Bar ({unreadCount})
          </Button>
        </div>
      )}

      {/* Notifications List */}
      <div className="space-y-2">
        {notifications.map((notification) => {
          const Icon = notificationIcons[notification.type] || Bell
          const actor = notification.actor
          const actorName = actor?.full_name || "Someone"
          const initials = actorName
            .split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase()
            .slice(0, 2)

          return (
            <Card
              key={notification.id}
              className={cn(
                "cursor-pointer transition-colors hover:bg-secondary/50",
                !notification.is_read && "bg-primary/5 border-primary/30 shadow-[0_0_28px_oklch(0.72_0.14_65/.08)]"
              )}
              onClick={() => handleNotificationClick(notification)}
            >
              <CardContent className="flex items-start gap-3 p-4">
                {/* Actor Avatar */}
                <div className="relative">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={actor?.avatar_url || undefined} alt={actorName} />
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-background">
                    <Icon className={cn(
                      "h-3 w-3",
                      notification.type === "like" && "text-red-500",
                      notification.type === "comment" && "text-blue-500",
                      notification.type === "connection_request" && "text-primary",
                      notification.type === "connection_accepted" && "text-green-500"
                    )} />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm">
                    <Link
                      href={`/profile/${actor?.id}`}
                      className="font-semibold hover:underline"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {actorName}
                    </Link>{" "}
                    {notification.content}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {formatDistanceToNow(new Date(notification.created_at), { addSuffix: true })}
                  </p>
                </div>

                {/* Unread Indicator */}
                {!notification.is_read && (
                  <div className="h-2 w-2 rounded-full bg-primary" />
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
