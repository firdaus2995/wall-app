"use client";

import Image from "next/image";
import { Post } from "./Wall";

interface PostItemProps {
  post: Post;
}

export default function PostItem({ post }: PostItemProps) {
  const formatTime = (timestamp: string) => {
    const now = new Date();
    const postTime = new Date(timestamp);
    const diffInMinutes = Math.floor(
      (now.getTime() - postTime.getTime()) / (1000 * 60)
    );

    if (diffInMinutes < 1) return "now";
    if (diffInMinutes < 60) return `${diffInMinutes}m`;

    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h`;

    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d`;

    // For older posts, show the actual date
    return postTime.toLocaleDateString();
  };

  return (
    <div className="border-b border-gray-200 last:border-b-0 p-4 mx-4 hover:bg-gray-50 transition-colors">
      <div className="flex space-x-3">
        {/* Profile Image */}
        <div className="w-10 h-10 bg-gray-300 rounded-full overflow-hidden flex-shrink-0">
          <Image
            src="https://wall-demo.vercel.app/profile-photo.jpg"
            alt={"profile"}
            width={100}
            height={100}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Post Content */}
        <div className="flex-grow">
          {/* Header */}
          <div className="flex items-center space-x-2 mb-2 flex-row justify-between">
            <span className="font-semibold text-gray-900">
              {post.author_name}
            </span>
            <span className="text-gray-500 text-sm">
              {formatTime(post.created_at)}
            </span>
          </div>

          {/* Message */}
          <p className="text-gray-800 leading-relaxed mb-3">{post.message}</p>

          {/* Image */}
          {post.image_url && (
            <div className="mb-3">
              <img
                src={post.image_url}
                alt="Post image"
                className="max-w-full h-auto rounded-lg border border-gray-200"
                style={{ maxHeight: "400px" }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
