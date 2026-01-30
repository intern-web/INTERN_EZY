import React, { useState } from "react";
import { supabase } from "../../supabase";
import "./SignupModal.css";

const SignupModal = ({ close }) => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
  });

  const signup = async () => {
    const { error } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: {
        data: {
          name: form.name,
          phone: form.phone,
        },
      },
    });

    if (error) alert(error.message);
    else close();
  };

  return (
    <div className="modal">
      <div className="modal__card">
        <h2>Create Account</h2>

        <input placeholder="Name" onChange={(e)=>setForm({...form,name:e.target.value})}/>
        <input placeholder="Mobile" onChange={(e)=>setForm({...form,phone:e.target.value})}/>
        <input placeholder="Email" onChange={(e)=>setForm({...form,email:e.target.value})}/>
        <input type="password" placeholder="Password" onChange={(e)=>setForm({...form,password:e.target.value})}/>

        <button onClick={signup}>Sign Up</button>
        <span onClick={close}>Cancel</span>
      </div>
    </div>
  );
};

export default SignupModal;
