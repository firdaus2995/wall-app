'use client'

import { Post } from './Wall'
import PostItem from './PostItem'

interface PostListProps {
  posts: Post[]
}

export default function PostList({ posts }: PostListProps) {
  if (posts.length === 0) {
    return (
      <div className="bg-white border-l border-r border-b border-gray-200 p-8 text-center text-gray-500">
        No posts yet. Share something to get started!
      </div>
    )
  }

  return (
    <div className="bg-white border-l border-r border-b border-gray-200 rounded-b-lg">
      {posts.map((post) => (
        <PostItem key={post.id} post={post} />
      ))}
    </div>
  )
}