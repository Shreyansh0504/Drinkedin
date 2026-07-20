"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { UserPlus, UserCheck, Clock, Loader2 } from "lucide-react"

interface ConnectionButtonProps {
  targetUserId: string
  currentUserId: string
  initialStatus: "none" | "pending" | "connected"
}

export function ConnectionButton({
  targetUserId,
  currentUserId,
  initialStatus,
}: ConnectionButtonProps) {
  const router = useRouter()
  const [status, setStatus] = useState(initialStatus)
  const [isLoading, setIsLoading] = useState(false)

  const handleConnect = async () => {
    if (!currentUserId) {
      router.push("/auth/login")
      return
    }

    setIsLoading(true)
    const supabase = createClient()

    if (status === "none") {
      // Send connection request
      const { error } = await supabase.from("connections").insert({
        user_id: currentUserId,
        connected_user_id: targetUserId,
        status: "pending",
      })

      if (!error) {
        setStatus("pending")
      }
    } else if (status === "pending") {
      // Cancel pending request
      await supabase
        .from("connections")
        .delete()
        .eq("user_id", currentUserId)
        .eq("connected_user_id", targetUserId)

      setStatus("none")
    } else if (status === "connected") {
      // Remove connection
      await supabase
        .from("connections")
        .delete()
        .or(`and(user_id.eq.${currentUserId},connected_user_id.eq.${targetUserId}),and(user_id.eq.${targetUserId},connected_user_id.eq.${currentUserId})`)

      setStatus("none")
    }

    setIsLoading(false)
    router.refresh()
  }

  if (status === "connected") {
    return (
      <Button variant="outline" onClick={handleConnect} disabled={isLoading}>
        {isLoading ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <UserCheck className="mr-2 h-4 w-4" />
        )}
        At the Same Table
      </Button>
    )
  }

  if (status === "pending") {
    return (
      <Button variant="secondary" onClick={handleConnect} disabled={isLoading}>
        {isLoading ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Clock className="mr-2 h-4 w-4" />
        )}
        Waiting at the Door
      </Button>
    )
  }

  return (
    <Button onClick={handleConnect} disabled={isLoading}>
      {isLoading ? (
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <UserPlus className="mr-2 h-4 w-4" />
      )}
      Raise a Glass
    </Button>
  )
}
