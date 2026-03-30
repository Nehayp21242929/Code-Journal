import React from 'react'
import Img1 from '../assets//download (2).jpg'

const AuthLayout = ({children}) => {
  return (
         <div className='min-h-screen flex bg-gradient-to-b from-[#000103] via-[#071e58] to-[#1e41a1]'>
  
  <div className='w-full flex'>
    
    <div className='h-screen hidden md:block md:w-1/2 p-3 relative'>
      
      <img 
        src={Img1} 
        alt="--" 
        className='w-full h-full object-fill rounded-md'
      />
      <div className='absolute top-3/4 text-white p-4'> 
      <p className='font-light mb-2 text-2xl'>Track Your Coding Journey</p>
      <p className='font-light text-xl'>Stay consistent. Solve daily. Improve continuously.</p>
      </div>
    </div>

    <div className="w-full md:w-1/2">
      {children}
    </div>

  </div>

</div>

  )
}

export default AuthLayout
