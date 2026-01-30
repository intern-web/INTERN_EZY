import React, { useState } from "react";
import { Avatar } from "@mui/material";
import { supabase } from "../../supabase";
import "./PostUploader.css";

const PostUploader = ({ user }) => {
  const [text, setText] = useState("");
  const [image, setImage] = useState(null);

  const submitPost = async (e) => {
    e.preventDefault();

    let imageUrl = null;

    if (image) {
      const fileName = `${Date.now()}-${image.name}`;

      const { error } = await supabase.storage
        .from("posts")
        .upload(fileName, image);

      if (!error) {
        const { data } = supabase.storage
          .from("posts")
          .getPublicUrl(fileName);

        imageUrl = data.publicUrl;
      }
    }

    await supabase.from("posts").insert({
      user_id: user.id,
      username: user.user_metadata.name,
      profile_pic: user.user_metadata.avatar_url,
      message: text,
      image: imageUrl,
    });

    setText("");
    setImage(null);
  };

  return (
    <div className="postUploader">
      <div className="postUploader__top">
        <Avatar src={user.user_metadata.avatar_url} />
        <form onSubmit={submitPost}>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="What's on your mind?"
          />
          <input
            type="file"
            onChange={(e) => setImage(e.target.files[0])}
          />
          <button type="submit">Post</button>
        </form>
      </div>
    </div>
  );
};

export default PostUploader;
