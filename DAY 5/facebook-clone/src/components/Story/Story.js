import React from "react";
import "./Story.css";
import { supabase } from "../../supabase";

const Story = ({ user }) => {
  if (!user) return null;

  const uploadStory = async () => {
    const input = document.createElement("input");
    input.type = "file";

    input.onchange = async (e) => {
      const file = e.target.files[0];
      if (!file) return;

      const fileName = `${Date.now()}-${file.name}`;

      await supabase.storage.from("stories").upload(fileName, file);
      const { data } = supabase.storage
        .from("stories")
        .getPublicUrl(fileName);

      await supabase.from("stories").insert({
        user_id: user.id,
        username: user.user_metadata?.name || "User",
        profile_pic: user.user_metadata?.avatar_url || "",
        image: data.publicUrl,
      });
    };

    input.click();
  };

  return (
    <div className="story addStory" onClick={uploadStory}>
      <img
        src={user.user_metadata?.avatar_url || "/default-avatar.png"}
        alt=""
      />
      <h4>Add Story</h4>
    </div>
  );
};

export default Story;
