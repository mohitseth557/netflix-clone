
import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className="flex items-center justify-between px-4 md:px-8 py-3 md:py-4 bg-black/80 fixed w-full top-0 left-0 z-50 shadow-lg">

      {/* LOGO */}
      <div>
        <h3 className="text-red-600 text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-wide">
          NETFLIX
        </h3>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex items-center gap-3 md:gap-6">

        {/* LANGUAGE */}
        <select
          name="language"
          className="bg-transparent border border-gray-500 text-white text-sm md:text-lg px-2 md:px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-red-600 cursor-pointer"
        >
          <option value="en" className="text-black">English</option>
          <option value="hi" className="text-black">Hindi</option>
        </select>

        {/* SIGN IN */}
        <Link
          to="/signin"
          className="text-white bg-red-600 hover:bg-red-700 transition text-sm md:text-lg font-semibold rounded px-4 md:px-6 py-2"
        >
          Sign In
        </Link>

      </div>
    </div>
  )
}

export default Navbar
