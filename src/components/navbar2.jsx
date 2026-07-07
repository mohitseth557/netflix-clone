import React, { useState } from 'react'



const Navbar2 = ({searchText ,setSearchText}) => {
    const [showsearch ,setShowsearch] =useState(false)
  return (
   <div className='flex top-0 left-0 z-50 w-full justify-between fixed bg-black/80 backdrop-blur-sm text-white items-center px-5 py-2'>
   <div className=' flex p-4 text-xl gap-6 items-center'> 
    <h3 className='text-red-700 text-6xl decoration font-bold'>NETFLIX</h3>
    <h4>HOME</h4>
    <h4>SHOW</h4>
    <h4>MOVIE</h4>
    <h4>NEW </h4>
    <h4>NEWS</h4>
    </div>
   <div className='flex p-4 text-xl gap-6 items-center'>
       
        <div className='flex gap-6 justify-between items-center'>
        <i className="ri-search-line text-white text-4xl cursor-pointer"
        onClick={()=>setShowsearch(!showsearch) }></i>
        { showsearch && 
        <input type="text"
        value={searchText}
        onChange={(e)=>
          setSearchText(e.target.value)
        }
         placeholder='search movies....'
         className='bg-black text-gray-200 p-3 border-2 ' /> }
        </div>
     
        <h4>CHILDREN</h4>
      
        <i className="ri-notification-3-line text-white text-4xl cursor-pointer"></i>
      
        <select name="profile" id="profile" className='bg-red-800 text-white px-4 py-2 rounded font-bold'>
            <option value="MOHIT">mohit</option>
            <option value="harsh">harsh</option>
            <option value="vaibhav">vaibhav</option>
             <option value="abhi">abhi</option>
        </select>
    </div>
   </div>
  )
}

export default Navbar2