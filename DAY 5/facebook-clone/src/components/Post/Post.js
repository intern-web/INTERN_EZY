import React from "react";
import { Avatar } from "@mui/material";
import "./Post.css";

const Post = ({ post }) => {
  return (
    <div className="post">
      <div className="post__top">
        <Avatar src={post.profile_pic} />
        <div>
          <h3>{post.username}</h3>
          <p>{new Date(post.created_at).toLocaleString()}</p>
        </div>
      </div>

      <p>{post.message}</p>

      {post.image && (
        <div className="post__image">
          <img src={post.image} alt="" />
        </div>
      )}
    </div>
  );
};

export default Post;
