"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabaseClient";
import PostForm from "./PostForm";
import PostList from "./PostList";
import Image from "next/image";

export interface Post {
  id: string;
  author_name: string;
  message: string;
  image_url?: string;
  created_at: string;
}

export default function Wall() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch initial posts
  const fetchPosts = async () => {
    try {
      const { data, error } = await supabase
        .from("posts")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(50);

      if (error) {
        console.error("Error fetching posts:", error);
        return;
      }

      setPosts(data || []);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
    // Set up real-time subscription
    const channel = supabase
      .channel("posts_changes")
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "posts",
        },
        (payload) => {
          const newPost = payload.new as Post;
          setPosts((prev) => [newPost, ...prev]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [supabase]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-blue-600 text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className=" p-4">
        {/* Header */}
        <div className="bg-blue-600 text-white p-4 rounded-t-lg">
          <h1 className="text-xl font-semibold">wall</h1>
        </div>

        <div className="flex flex-col md:flex-row">
          <div className="bg-white p-4 border-l border-r border-gray-200">
            <div className="flex flex-row md:flex-col items-start">
              {/* Profile Image */}
              <div className="w-40 h-40 bg-gray-300 rounded-lg overflow-hidden flex-shrink-0">
                <Image
                  src="https://wall-demo.vercel.app/profile-photo.jpg"
                  alt={"profile"}
                  width={100}
                  height={100}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Profile Info */}
              <div className="flex flex-col w-full mt-4 ml-4 md:ml-0">
                <h2 className="text-xl font-semibold text-gray-900 mb-1">
                  Greg Wientjes
                </h2>
                <div className="text-sm text-gray-600 space-y-1">
                  <div>
                    <span className="font-medium">Networks</span>
                    <div>Stanford Alum</div>
                  </div>
                  <div>
                    <span className="font-medium">Current City</span>
                    <div>Palo Alto, CA</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col w-full">
            {/* Post Form */}
            <PostForm />

            {/* Posts List */}
            <PostList posts={posts} />
          </div>
        </div>
      </div>
    </div>
  );
}
