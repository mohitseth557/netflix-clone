import React from 'react'
import tvIcon from "../assets/tv.svg";
import downloadIcon from "../assets/download.svg";

const Reasons = () => {
  return (

  <div className='p-20'>
      <h3 className='text-5xl mb-10 px-10'>More Reasons to Join</h3>
      <div className='flex  gap-10 '>
<div className="bg-gradient-to-br  from-[#1a1026] to-[#090909] min-h-[250px] w-1/4  rounded-3xl p-8">
  <h3 className="text-5xl p-10 mb-10 font-bold mb-3">
    Enjoy on your TV
  </h3>

  <p className="text-gray-400">
    Watch on smart TVs, PlayStation, Xbox,
    Chromecast, Apple TV and more.
  </p>

  <div className="flex justify-end mt-8">
    <img src={tvIcon} alt="TV" className="w-20 h-20" />
  </div>
</div>
<div className="bg-gradient-to-br from-[#1a1026] to-[#090909]  min-h-[250px] w-1/4 rounded-3xl p-8">
<h3 className="text-5xl p-10 mb-10 font-bold mb-3">
Download your shows to watch offline
  </h3>

  <p className="text-gray-400">
    Watch on smart TVs, PlayStation, Xbox,
    Chromecast, Apple TV and more.
  </p>

  <div className="flex justify-end mt-8">
    <img src={downloadIcon} alt="download" className="w-20 h-20" />
  </div>
</div>
<div className="bg-gradient-to-br from-[#1a1026] to-[#090909] min-h-[250px] w-1/4  rounded-3xl p-8">
<h3 className="text-5xl p-10 mb-10 font-bold mb-3">
   Watch everywhere
  </h3>

  <p className="text-gray-400">
    Watch on smart TVs, PlayStation, Xbox,
    Chromecast, Apple TV and more.
  </p>

  <div className="flex justify-end mt-8">
    <img src={tvIcon} alt="TV" className="w-20 h-20" />
  </div>
</div>
<div className="bg-gradient-to-br from-[#1a1026] to-[#090909] min-h-[250px] w-1/4  rounded-3xl p-8">
<h3 className="text-5xl p-10 mb-10 font-bold mb-3">
    Create profiles for kids
  </h3>

  <p className="text-gray-400">
    Watch on smart TVs, PlayStation, Xbox,
    Chromecast, Apple TV and more.
  </p>

  <div className="flex justify-end mt-8">
    <img src={tvIcon} alt="TV" className="w-20 h-20" />
  </div>
</div>
    </div>
  </div>
  )
}

export default Reasons