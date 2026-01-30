import React, { useState } from "react";
import { Button } from "@mui/material";
import { supabase } from "../../supabase";
import SignupModal from "./SignupModal";
import "./Login.css";

const Login = () => {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginWithEmail = async () => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) alert(error.message);
  };

  const googleLogin = async () => {
    await supabase.auth.signInWithOAuth({ provider: "google" });
  };

  return (
    <div className="login">
      <div className="login__card">
        <div className="login__brand">
          <img
            src="https://static.facebook.com/images/logos/facebook_2x.png"
            alt="Facebook Logo"
            className="login__logoImg"
          />
          <h1 className="login__logoText">facebook</h1>
        </div>

        {/* 🔹 EMAIL / USERNAME */}
        <input
          className="login__input"
          type="email"
          placeholder="Email address or username"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* 🔹 PASSWORD */}
        <input
          className="login__input"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* 🔹 LOGIN BUTTON */}
        <Button className="login__btn primary" onClick={loginWithEmail} variant="contained" color="primary">
          Log In
        </Button>

        <div className="login__divider">or</div>

        {/* 🔹 GOOGLE LOGIN */}
        <Button className="login__btn primary" onClick={googleLogin}>
          Sign in with Google
        </Button>

        {/* 🔹 CREATE ACCOUNT */}
        <Button
          className="login__btn primary outline"
          onClick={() => setOpen(true)}
          variant="contained" color="primary"
        >
          Create New Account
        </Button>
      </div>

      {open && <SignupModal close={() => setOpen(false)} />}
    </div>
  );
};

export default Login;
