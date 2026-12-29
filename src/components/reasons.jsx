
import React from 'react'
import tvIcon from "../assets/tv.svg";
import downloadIcon from "../assets/download.svg";

const Reasons = () => {
  return (
    <section className="px-4 sm:px-6 md:px-10 lg:px-16 xl:px-20 py-10 md:py-14">

      <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 md:mb-10">
        More Reasons to Join
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">

        <div className="bg-gradient-to-br from-[#1a1026] to-[#090909] min-h-[260px] rounded-3xl p-6 md:p-7 flex flex-col">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Enjoy on your TV
          </h3>

          <p className="text-gray-400 text-sm md:text-base">
            Watch on smart TVs, PlayStation, Xbox,
            Chromecast, Apple TV and more.
          </p>

          <div className="flex justify-end mt-auto pt-6">
            <img src={tvIcon} alt="TV" className="w-14 h-14 md:w-16 md:h-16" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#1a1026] to-[#090909] min-h-[260px] rounded-3xl p-6 md:p-7 flex flex-col">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Download your shows to watch offline
          </h3>

          <p className="text-gray-400 text-sm md:text-base">
            Save your favourites easily and always have something to watch.
          </p>

          <div className="flex justify-end mt-auto pt-6">
            <img src={downloadIcon} alt="Download" className="w-14 h-14 md:w-16 md:h-16" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#1a1026] to-[#090909] min-h-[260px] rounded-3xl p-6 md:p-7 flex flex-col">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Watch everywhere
          </h3>

          <p className="text-gray-400 text-sm md:text-base">
            Stream unlimited movies and TV shows on your phone, tablet, laptop and TV.
          </p>

          <div className="flex justify-end mt-auto pt-6">
            <img src={tvIcon} alt="Devices" className="w-14 h-14 md:w-16 md:h-16" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#1a1026] to-[#090909] min-h-[260px] rounded-3xl p-6 md:p-7 flex flex-col">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Create profiles for kids
          </h3>

          <p className="text-gray-400 text-sm md:text-base">
            Send kids on adventures with their favourite characters in a space made just for them.
          </p>

          <div className="flex justify-end mt-auto pt-6">
            <img src={tvIcon} alt="Kids profiles" className="w-14 h-14 md:w-16 md:h-16" />
          </div>
        </div>

      </div>
    </section>
  )
}

export default Reasons
