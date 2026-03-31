import React, { useState } from 'react'
import AuthLayout from '../../components/AuthLayout'
import {Link , useNavigate} from 'react-router-dom'
import Input from '../../components/Inputs/Input'
import { validateEmail } from '../../utils/helper'

const SignUp = () => {
  const [email,setEmail] = useState("");
  const [fullName,setFullName]= useState("");
  const [password, setPassword]= useState("");
  const [error, setError]= useState(null);

  const handleSignup= (e) =>{
    e.preventDefault();

    if(!fullName){
      setError("Please enter your FullName!");
      return;
    }
    if(!validateEmail(email)){
      setError("Please enter correct email!");
      return;
    }
    if(!password){
      setError("Please enter the password!");
      return;
    }
    setError("");

    //Signup api call
  }

  return (
    <AuthLayout>
      <div className='min-h-full md:h-full flex items-center  px-[10vw] md:px-12 '>
        <div className='w-full max-w-md space-y-6'>
        <h2 className=' text-3xl text-white font-mono '>Create an Account</h2>
        <p className='text-white font-light'>Join us today by entering your details.</p>

        <form onSubmit={handleSignup} className='space-y-6'>
          <Input
          label="FullName"
          value={fullName}
          type="text"
          placeholder="eg: John Kennedy"
          onChange={({target}) => setFullName(target.value)}
          />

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

          {error && <p className='text-red-600 text-xs p-1'>{error}</p>}

          <button type='submit' className='w-full  text-gray-500 bg-black rounded-md py-2 active:bg-slate-900 mt-3'>
            SIGNUP
          </button>

          <p className='text-white font-light'>Already have an account?{" "} 
            <Link className='text-[14px] text-slate-400 mt-3 hover:underline' to='/login'>
            login
            </Link></p>
        </form>
      </div>
      </div>

      
    </AuthLayout>
  )
}

export default SignUp
