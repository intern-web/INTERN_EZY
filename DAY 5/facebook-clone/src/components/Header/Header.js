import React from "react";
import { Avatar, IconButton } from "@mui/material";
import { Logout} from "@mui/icons-material";
import { supabase } from "../../supabase";
import "./Header.css";

const Header = ({ user }) => {
  const logout = async () => {
    await supabase.auth.signOut();
  };

  return (
    <div className="header">
      <img
        src="https://static.facebook.com/images/logos/facebook_2x.png"
        alt="fb"
      />
      <h1>Facebook</h1>
      <div className="header__right">
        <Avatar src={user.user_metadata.avatar_url} />
        <h4>{user.user_metadata.name}</h4>

        <IconButton onClick={logout}>
          <Logout />
        </IconButton>
      </div>
    </div>
  );
};

export default Header;
