import React from "react";
import "./LoginPage.css";
import { supabase } from "../../supabase/supabaseClient";

function LoginPage() {

  const login = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google"
    });
  };

  return (
    <div className="login">
      <h1>Facebook Clone</h1>
      <button onClick={login}>Login with Google</button>
    </div>
  );
}

export default LoginPage;
