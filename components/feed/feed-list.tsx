"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { PostCard } from "./post-card"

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

interface FeedListProps {
  initialPosts: Post[]
  currentUserId: string
}

export function FeedList({ initialPosts, currentUserId }: FeedListProps) {
  const [posts, setPosts] = useState<Post[]>(initialPosts)

  useEffect(() => {
    const supabase = createClient()

    // Subscribe to new posts
    const channel = supabase
      .channel("posts-feed")
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "posts",
        },
        async (payload) => {
          // Fetch the complete post with relations
          const { data: newPost } = await supabase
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
            .eq("id", payload.new.id)
            .single()

          if (newPost) {
            setPosts((prev) => [newPost, ...prev])
          }
        }
      )
      .on(
        "postgres_changes",
        {
          event: "DELETE",
          schema: "public",
          table: "posts",
        },
        (payload) => {
          setPosts((prev) => prev.filter((p) => p.id !== payload.old.id))
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  const handlePostUpdate = (updatedPost: Post) => {
    setPosts((prev) =>
      prev.map((p) => (p.id === updatedPost.id ? updatedPost : p))
    )
  }

  const handlePostDelete = (postId: string) => {
    setPosts((prev) => prev.filter((p) => p.id !== postId))
  }

  if (posts.length === 0) {
    return (
      <div className="rounded-xl border border-border bg-card p-12 text-center">
        <h3 className="font-serif text-xl font-semibold">The bar is quiet right now</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Be the first to pour a thought for your circle.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-5">
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          currentUserId={currentUserId}
          onUpdate={handlePostUpdate}
          onDelete={handlePostDelete}
        />
      ))}
    </div>
  )
}
