import React from 'react'

const Hero = () => {
  return (
    <div >
       <div className="flex flex-col justify-center items-center h-[90vh] ">
         <h1 className="text-white text-[150px] font-bold text-center">Unlimited movies, <br />shows, and more</h1>
         <h3 className="text-white text-5xl font-medium mt-3 text-center">Unlimited movies, shows, and more</h3>
         <h4 className='text-white text-4xl font medium mt-15 text-center'>Ready to watch? Enter your email to create or restart your membership.</h4>
         <div className=' flex gap-4 p-10 '>
        <input className=' px-20  py-4  w-[50vh] h-[6vh] text-white bg-gray-900 border-1 rounded-xl ' type='email' placeholder='ENTER EMAIL'/>
        <button className='bg-red-500 rounded text-white whitespace-nowrap p-4 text-3xl' >get started</button>
       </div>
       </div >
     
  
    </div>
  )
}

export default Hero