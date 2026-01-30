import React from 'react'
import { Button } from '@mui/material';
import {supabase} from '../../supabase'; 
import './LoginPage.css'

const LoginPage = () => {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');

  const loginWithEmail =  async () =>{
    const {error} = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if(error) alert(error.message);
  };

  const googleLogin = async () =>{
     await supabase.auth.signInWithOAuth({provider: 'google'})
  };

  return (
    <div className='login'>
      <div className='login__container'>
        <h1>FACEBOOK</h1>
      </div>
      <input className='login__input' type="email" placeholder='Email or Phone number' value={email} onChange={(e) => setEmail(e.target.value)}/>
      <input  className='login__input' type="password" placeholder='Password' value={password} onChange={(e) => setPassword(e.target.value)}/>
      <Button  variant="contained" onClick={loginWithEmail} className='login__btn primary'>LOG IN</Button>

      <div className='login__divider'>OR</div>

      <Button variant="contained" onClick={googleLogin} className='login__btn primary'>Login with Google</Button>
      <Button variant="contained" className='login__btn primary outline'>Create New Account</Button>


    </div>
  )
}

export default LoginPage