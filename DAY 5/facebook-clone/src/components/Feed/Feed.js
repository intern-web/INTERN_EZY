import React, { useEffect, useState } from "react";
import { supabase } from "../../supabase";
import PostUploader from "../PostUploader/PostUploader";
import Post from "../Post/Post";
import StoryReel from "../StoryReel/StoryReel";

const Feed = ({ user }) => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    supabase
      .from("posts")
      .select("*")
      .order("created_at", { ascending: false })
      .then(({ data }) => setPosts(data));
  }, []);

  return (
    <div className="feed">
      {/* 🔴 THIS WAS MISSING */}
      <StoryReel user={user} />

      <PostUploader user={user} />

      {posts.map((p) => (
        <Post key={p.id} post={p} />
      ))}
    </div>
  );
};

export default Feed;
