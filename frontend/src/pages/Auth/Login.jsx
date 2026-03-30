import React, { useState } from 'react'
import AuthLayout from '../../components/AuthLayout'
import {Link , useNavigate} from 'react-router-dom'
import Input from '../../components/Inputs/Input'
import { validateEmail } from '../../utils/helper'

const Login = () => {

  const [email,setEmail]= useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const navigate= useNavigate();

  //handle login form submit
  const handleLogin= async(e) =>{
    e.preventDefault();
    
    if(!validateEmail(email)){
      setError("Please enter the correct email!")
      return;
    }
    if(!password){
      setError("Please enter the password!")
      return;
    }
    setError("");
    //login api call


  }

  return (
    <AuthLayout>
      <div className='min-h-full md:h-full flex items-center  px-[10vw] md:px-12 '>
        <div className='w-full max-w-md space-y-6'>
        <h2 className=' text-3xl text-white font-mono '>Welcome back!</h2>
        <p className='text-white font-light'>Please enter your detail to login.</p>

        <form onSubmit={handleLogin} className='space-y-6'>
          <Input
          label="Email Address"
          value={email}
          type="email"
          placeholder="john@example.com"
          onChange={({target}) => setEmail(target.value)}
          />
          <Input
          label="Password"
          value={password}
          type="password"
          placeholder="Minimum 8 characters"
          onChange={({target}) => setPassword(target.value)}
          />

          {error && <p className='text-red-600 text-xs pd-2.5'>{error}</p>}

          <button type='submit' className='w-full  text-gray-500 bg-black rounded-md py-2 active:bg-slate-900 mt-3'>
            LOGIN
          </button>

          <p className='text-white font-light'>Don't have an account?{" "} 
            <Link className='text-[13px] text-slate-400 mt-3 hover:underline' to='/signup'>
            SignUp 
            </Link></p>
        </form>
      </div>
      </div>
    </AuthLayout>
  )
}

export default Login
