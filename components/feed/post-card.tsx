"use client"

import { useState } from "react"
import Link from "next/link"
import { formatDistanceToNow } from "date-fns"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Heart, MessageCircle, Share2, MoreHorizontal, MapPin, Trash2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { CommentSection } from "./comment-section"

interface Post {
  id: string
  content: string
  venue_name: string | null
  image_url: string | null
  created_at: string
  user_id: string
  likes_count: number
  comments_count: number
  profiles: {
    id: string
    full_name: string | null
    avatar_url: string | null
    headline: string | null
  }
  likes: { id: string; user_id: string }[]
  comments: { id: string }[]
}

interface PostCardProps {
  post: Post
  currentUserId: string
  onUpdate: (post: Post) => void
  onDelete: (postId: string) => void
}

export function PostCard({ post, currentUserId, onUpdate, onDelete }: PostCardProps) {
  const [showComments, setShowComments] = useState(false)
  const [isLiking, setIsLiking] = useState(false)

  const isLiked = post.likes?.some((like) => like.user_id === currentUserId) || false
  const isOwner = post.user_id === currentUserId

  const author = post.profiles
  const authorName = author?.full_name || "Anonymous"
  const initials = authorName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)

  const handleLike = async () => {
    if (isLiking) return
    setIsLiking(true)

    const supabase = createClient()

    if (isLiked) {
      // Unlike
      const likeToRemove = post.likes.find((like) => like.user_id === currentUserId)
      if (likeToRemove) {
        await supabase.from("likes").delete().eq("id", likeToRemove.id)
        onUpdate({
          ...post,
          likes: post.likes.filter((l) => l.id !== likeToRemove.id),
          likes_count: Math.max(0, post.likes_count - 1),
        })
      }
    } else {
      // Like
      const { data: newLike } = await supabase
        .from("likes")
        .insert({ post_id: post.id, user_id: currentUserId })
        .select()
        .single()

      if (newLike) {
        onUpdate({
          ...post,
          likes: [...post.likes, newLike],
          likes_count: post.likes_count + 1,
        })
      }
    }

    setIsLiking(false)
  }

  const handleDelete = async () => {
    const supabase = createClient()
    await supabase.from("posts").delete().eq("id", post.id)
    onDelete(post.id)
  }

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: `Post by ${authorName}`,
        text: post.content,
        url: window.location.href,
      })
    }
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-start gap-3 space-y-0 p-5">
        <Link href={`/profile/${author?.id}`}>
          <Avatar className="avatar-glow h-10 w-10">
            <AvatarImage src={author?.avatar_url || undefined} alt={authorName} />
            <AvatarFallback className="bg-primary/10 text-primary">{initials}</AvatarFallback>
          </Avatar>
        </Link>
        <div className="flex-1">
          <div className="flex items-start justify-between">
            <div>
              <Link href={`/profile/${author?.id}`} className="font-semibold hover:underline">
                {authorName}
              </Link>
              <p className="text-sm text-muted-foreground">{author?.headline || "DrinkedIn Member"}</p>
              <p className="text-xs text-muted-foreground">
                {formatDistanceToNow(new Date(post.created_at), { addSuffix: true })}
              </p>
            </div>
            {isOwner && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem
                    onClick={handleDelete}
                    className="text-destructive focus:text-destructive"
                  >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete post
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="px-4 pb-3">
        <p className="whitespace-pre-wrap text-sm leading-relaxed">{post.content}</p>
        
        {post.venue_name && (
          <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-sm text-primary">
            <MapPin className="h-3.5 w-3.5" />
            {post.venue_name}
          </div>
        )}

        {post.image_url && (
          <div className="mt-3 overflow-hidden rounded-lg">
            <img
              src={post.image_url}
              alt="Post image"
              className="w-full object-cover"
            />
          </div>
        )}
      </CardContent>

      <CardFooter className="flex flex-col gap-3 border-t border-border p-0">
        {/* Stats */}
        {(post.likes_count > 0 || post.comments_count > 0) && (
          <div className="flex w-full items-center justify-between px-4 pt-3 text-sm text-muted-foreground">
            {post.likes_count > 0 && (
              <span>{post.likes_count} {post.likes_count === 1 ? "cheer" : "cheers"}</span>
            )}
            {post.comments_count > 0 && (
              <button
                onClick={() => setShowComments(!showComments)}
                className="hover:text-foreground hover:underline"
              >
                {post.comments_count} {post.comments_count === 1 ? "comment" : "comments"}
              </button>
            )}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex w-full items-center border-t border-border">
          <Button
            variant="ghost"
            className={cn(
              "flex-1 gap-2 rounded-none",
              isLiked && "text-accent"
            )}
            onClick={handleLike}
            disabled={isLiking}
          >
            <Heart className={cn("h-4 w-4", isLiked && "fill-current")} />
            Cheers
          </Button>
          <Button
            variant="ghost"
            className="flex-1 gap-2 rounded-none"
            onClick={() => setShowComments(!showComments)}
          >
            <MessageCircle className="h-4 w-4" />
            Join in
          </Button>
          <Button
            variant="ghost"
            className="flex-1 gap-2 rounded-none"
            onClick={handleShare}
          >
            <Share2 className="h-4 w-4" />
            Pass the Glass
          </Button>
        </div>

        {/* Comments Section */}
        {showComments && (
          <CommentSection
            postId={post.id}
            currentUserId={currentUserId}
            onCommentAdded={() => {
              onUpdate({
                ...post,
                comments_count: post.comments_count + 1,
              })
            }}
          />
        )}
      </CardFooter>
    </Card>
  )
}
