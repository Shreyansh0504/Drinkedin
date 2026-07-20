"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { formatDistanceToNow } from "date-fns"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Loader2, Send } from "lucide-react"

interface Comment {
  id: string
  content: string
  created_at: string
  user_id: string
  profiles: {
    id: string
    full_name: string | null
    avatar_url: string | null
  }
}

interface CommentSectionProps {
  postId: string
  currentUserId: string
  onCommentAdded: () => void
}

export function CommentSection({ postId, currentUserId, onCommentAdded }: CommentSectionProps) {
  const [comments, setComments] = useState<Comment[]>([])
  const [newComment, setNewComment] = useState("")
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    fetchComments()
  }, [postId])

  const fetchComments = async () => {
    const supabase = createClient()
    const { data } = await supabase
      .from("comments")
      .select(`
        id,
        content,
        created_at,
        user_id,
        profiles:user_id (
          id,
          full_name,
          avatar_url
        )
      `)
      .eq("post_id", postId)
      .order("created_at", { ascending: true })

    setComments(data || [])
    setIsLoading(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newComment.trim() || isSubmitting) return

    setIsSubmitting(true)

    const supabase = createClient()
    const { data, error } = await supabase
      .from("comments")
      .insert({
        post_id: postId,
        user_id: currentUserId,
        content: newComment.trim(),
      })
      .select(`
        id,
        content,
        created_at,
        user_id,
        profiles:user_id (
          id,
          full_name,
          avatar_url
        )
      `)
      .single()

    if (!error && data) {
      setComments((prev) => [...prev, data])
      setNewComment("")
      onCommentAdded()
    }

    setIsSubmitting(false)
  }

  if (isLoading) {
    return (
      <div className="flex w-full justify-center border-t border-border py-4">
        <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
      </div>
    )
  }

  return (
    <div className="w-full border-t border-border">
      {/* Comments List */}
      {comments.length > 0 && (
        <div className="max-h-64 space-y-3 overflow-y-auto p-4">
          {comments.map((comment) => {
            const authorName = comment.profiles?.full_name || "Anonymous"
            const initials = authorName
              .split(" ")
              .map((n) => n[0])
              .join("")
              .toUpperCase()
              .slice(0, 2)

            return (
              <div key={comment.id} className="flex gap-2">
                <Link href={`/profile/${comment.profiles?.id}`}>
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={comment.profiles?.avatar_url || undefined} alt={authorName} />
                    <AvatarFallback className="bg-primary/10 text-xs text-primary">
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                </Link>
                <div className="flex-1 rounded-lg bg-secondary/50 px-3 py-2">
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/profile/${comment.profiles?.id}`}
                      className="text-sm font-semibold hover:underline"
                    >
                      {authorName}
                    </Link>
                    <span className="text-xs text-muted-foreground">
                      {formatDistanceToNow(new Date(comment.created_at), { addSuffix: true })}
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm">{comment.content}</p>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Comment Input */}
      <form onSubmit={handleSubmit} className="flex items-center gap-2 p-4">
        <input
          type="text"
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Join the conversation..."
          aria-label="Join the conversation"
          className="premium-input flex-1 rounded-xl border px-3 py-2 text-sm outline-none"
        />
        <Button type="submit" size="icon" disabled={!newComment.trim() || isSubmitting}>
          {isSubmitting ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Send className="h-4 w-4" />
          )}
        </Button>
      </form>
    </div>
  )
}
