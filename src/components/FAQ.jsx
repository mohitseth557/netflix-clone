import React from 'react'

const FAQ = () => {
  return (
    <div  className='flex gap-10 flex-col  items-center  justify-center '  >
        <h3 className='text-4xl mb-10 px-10'>Ready to watch? Enter your email to create or restart your membership</h3>
        <div className='flex gap-10 items-center  justify-center '>
        <input className='max-w-[1050px] w-[40vw] bg-gray-800 text-3xl px-18 py-6 rounded border-1 rounded-xl  text-white' type="email" placeholder='Email address' />
        <button className='bg-red-600 text-4xl text-white px-8 py-6  rounded-xl whitespace-nowrap '> Get Started &gt;  </button>
        </div>
    </div>
  )
}

export default FAQ