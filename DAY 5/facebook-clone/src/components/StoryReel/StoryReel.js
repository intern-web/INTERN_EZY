import React, { useEffect, useState } from "react";
import { supabase } from "../../supabase";
import Story from "../Story/Story";
import AddStory from "../Story/Story";
import "./StoryReel.css";

const StoryReel = ({ user }) => {
  const [stories, setStories] = useState([]);

  useEffect(() => {
    supabase
      .from("stories")
      .select("*")
      .order("created_at", { ascending: false })
      .then(({ data }) => setStories(data || []));
  }, []);

  // 🔒 GUARD: don't render until user exists
  if (!user) return null;

  return (
    <div className="storyReel">
      <AddStory user={user} />
      {stories.map((s) => (
        <Story
          key={s.id}
          image={s.image}
          profileSrc={s.profile_pic}
          title={s.username}
        />
      ))}
    </div>
  );
};

export default StoryReel;
