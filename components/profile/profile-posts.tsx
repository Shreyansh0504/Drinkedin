"use client"

import { useState } from "react"
import { PostCard } from "@/components/feed/post-card"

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

interface ProfilePostsProps {
  posts: Post[]
  currentUserId: string
}

export function ProfilePosts({ posts: initialPosts, currentUserId }: ProfilePostsProps) {
  const [posts, setPosts] = useState<Post[]>(initialPosts)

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
        <h3 className="font-serif text-xl font-semibold">No pours yet</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          This member hasn&apos;t shared any posts yet.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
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
