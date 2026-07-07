import React from 'react'
import {Link ,Outlet} from 'react-router-dom'

const Signin = () => {
  return (
    <div className='flex justify-center items-center bg-black h-screen'>
        <div className=' text-red-600 text-5xl  font-bold absolute top-5 left-5 px-5 py-4'>
            NETFLIX
        </div>
    
       <div className=' flex w-[50%]  justify-center  flex-col  items-center gap-5'  >
           <div className='flex flex-col  gap-5 items-start'>
           <h1 className='text-white  text-4xl '>ENTER YOUR LOGIN INFO</h1>
           <h3 className=' text-white text-xl ' >or get started with new account</h3>
           <input className='text-white w-[100%] bg-gray-800 rounded px-5 py-3 border-1' type="email" placeholder='Enter Email' />
          <Link to='/browse'
          className="text-white w-[100%] rounded bg-red-600 hover:bg-red-700 px-6 py-3 text- font-semibold transition-colors duration-300">Continue
          </Link> 
           </div>
           
       

       </div>

    </div>
  )
}

export default Signin