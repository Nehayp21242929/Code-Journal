import React,{useState} from 'react'
import {FaRegEye, FaRegEyeSlash} from 'react-icons/fa'

const Input = ({label, value, type, placeholder, onChange}) => {
  const [showPassword, setShowPassword] = useState(false)

  const toggleShowPassword =()=>{
    setShowPassword(!showPassword)
  }
  
    return (
    <div>
        <label className='text-[13px] text-white font-light'>{label}</label>

        <div className='relative'>
            <input 
            type={type==="password" ? (showPassword ? "text" : "password"): type}
            placeholder={placeholder}
            className='w-full bg-rgb(5,5,78) text-slate-100 font-light rounded-md py-2 border border-gray-500 focus:ring-2 focus:ring-blue-500 px-3 pr-10 focus:outline-none'
            value={value}
            onChange={(e) => onChange(e)}
            />

            {type ==="password" && 
             <>
             {showPassword ? (
                <FaRegEye
                className='text-gray-400 cursor-pointer absolute right-3 top-1/2 -translate-y-1/2'
                size='20'
                onClick={toggleShowPassword}
                />
             ):(
                <FaRegEyeSlash
                className='text-gray-400 cursor-pointer absolute right-3 top-1/2 -translate-y-1/2'
                size='20'
                onClick={toggleShowPassword}
                />
             )}
             </>
             }
        </div>
      
    </div>
  )
}

export default Input
