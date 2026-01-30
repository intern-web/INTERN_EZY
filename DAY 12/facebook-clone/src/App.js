import React, { useEffect, useState } from 'react'
import LoginPage from './components/LoginPage/LoginPage'
import HomePage from './components/HomePage/HomePage'
import { supabase } from './supabase';

const App = () => {
  const[user,setUser] = useState(null)// State to track user authorization;

  useEffect(() =>{
    supabase.auth.getSession().then(({data})=>{
      setUser(data.session?.user ?? null);
    });

    supabase.auth.onAuthStateChange((_event, session)=>{
      setUser(session?.user ?? null);
    });
  },[])

  return (
    <div>
      {user ? <HomePage user={user}/> :<LoginPage />} 
      {/* if user is authorized show HomePage otherwise show LoginPage */}
    </div>
  )
}

export default App