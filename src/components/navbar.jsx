import React from 'react'
import {Link} from 'react-router-dom'
const Navbar = () => {
  return (
   
      <div className="flex items-center justify-between px-8 py-4 bg-black bg-opacity-80 fixed w-full top-0 left-0 z-50 shadow-lg">
        <div>
          <h3 className="text-red-600 text-8xl font-extrabold tracking-wider drop-shadow-lg">NETFLIX</h3>
        </div>
        <div className='flex justify-center items-center gap-8'>
        <div>
          <select
            name="language"
            id=""
            className="bg-transparent border  text-3xl border-gray-500 text-white px-20 py-5 rounded focus:outline-none focus:ring-2 focus:ring-red-600 cursor-pointer"
          >
            <option value="en" className="text-black">English</option>
            <option value="hi" className="text-black">Hindi</option>
          </select>
        </div>
       <div >
       <Link 
         to="/signin" 
         className="text-white bg-red-600 text-3xl rounded px-20 py-5 flex items-center justify-center"
         style={{ textDecoration: 'none' }}
       >
         Sign In
       </Link>
  
       </div>
        </div>
      </div>
 
   
  )
}

export default Navbar