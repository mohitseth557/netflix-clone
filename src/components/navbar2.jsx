
import React, { useState } from 'react'

const Navbar2 = ({ searchText, setSearchText }) => {
  const [showsearch, setShowsearch] = useState(false)

  return (
    <nav className="flex top-0 left-0 z-50 w-full justify-between fixed bg-black/80 backdrop-blur-sm text-white items-center px-3 sm:px-5 md:px-8 py-2">

      {/* LEFT SECTION */}
      <div className="flex items-center gap-4 md:gap-6">

        <h3 className="text-red-700 text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold shrink-0">
          NETFLIX
        </h3>

        {/* NAVIGATION LINKS */}
        <div className="hidden md:flex items-center gap-3 lg:gap-6 text-sm lg:text-xl whitespace-nowrap">
          <h4 className="cursor-pointer hover:text-gray-300">HOME</h4>
          <h4 className="cursor-pointer hover:text-gray-300">SHOW</h4>
          <h4 className="cursor-pointer hover:text-gray-300">MOVIE</h4>
          <h4 className="cursor-pointer hover:text-gray-300">NEW</h4>
          <h4 className="cursor-pointer hover:text-gray-300">NEWS</h4>
        </div>

      </div>


      {/* RIGHT SECTION */}
      <div className="flex items-center gap-3 sm:gap-4 md:gap-5">

        {/* SEARCH */}
        <div className="relative flex items-center">

          <i
            className="ri-search-line text-white text-2xl sm:text-3xl cursor-pointer"
            onClick={() => setShowsearch(!showsearch)}
          ></i>

          {showsearch && (
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search movies..."
              className="absolute right-0 top-12 w-48 sm:w-64 md:w-72 bg-black text-gray-200 p-3 border border-gray-500 rounded-lg text-sm sm:text-base outline-none"
            />
          )}

        </div>


        {/* CHILDREN */}
        <h4 className="hidden md:block text-sm lg:text-xl whitespace-nowrap">
          CHILDREN
        </h4>


        {/* NOTIFICATION */}
        <i className="ri-notification-3-line text-white text-2xl sm:text-3xl cursor-pointer"></i>


        {/* PROFILE */}
        <select
          name="profile"
          id="profile"
          className="bg-red-800 text-white px-2 sm:px-3 md:px-4 py-2 rounded font-bold text-xs sm:text-sm md:text-base max-w-24 sm:max-w-none"
        >
          <option value="MOHIT">mohit</option>
          <option value="harsh">harsh</option>
          <option value="vaibhav">vaibhav</option>
          <option value="abhi">abhi</option>
        </select>

      </div>

    </nav>
  )
}

export default Navbar2
