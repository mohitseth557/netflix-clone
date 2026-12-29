
import React from 'react'

const Footer = () => {
  return (
    <footer className="w-full max-w-full px-4 sm:px-8 md:px-12 py-8 sm:py-10 text-white">

      {/* CONTACT */}
      <p className="text-base sm:text-lg md:text-xl mt-6 mb-8">
        Question? call 000-800-919-1743
      </p>

      {/* FOOTER LINKS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-5 sm:gap-y-6 py-6 text-sm sm:text-base md:text-lg underline">

        <a href="#" className="min-w-0 break-words">FAQ</a>
        <a href="#" className="min-w-0 break-words">Help Centre</a>
        <a href="#" className="min-w-0 break-words">Account</a>
        <a href="#" className="min-w-0 break-words">Media Centre</a>
        <a href="#" className="min-w-0 break-words">Investor Relations</a>
        <a href="#" className="min-w-0 break-words">Jobs</a>
        <a href="#" className="min-w-0 break-words">Ways to Watch</a>
        <a href="#" className="min-w-0 break-words">Terms of Use</a>
        <a href="#" className="min-w-0 break-words">Privacy</a>
        <a href="#" className="min-w-0 break-words">Cookie Preferences</a>
        <a href="#" className="min-w-0 break-words">Corporate Information</a>
        <a href="#" className="min-w-0 break-words">Contact Us</a>

      </div>

      {/* LANGUAGE SELECTOR */}
      <select
        name="language"
        className="bg-transparent border border-gray-500 text-white text-sm sm:text-base px-4 py-3 mt-8 rounded focus:outline-none focus:ring-2 focus:ring-red-600 cursor-pointer"
      >
        <option value="en" className="text-black">English</option>
        <option value="hi" className="text-black">Hindi</option>
      </select>

      {/* FOOTER BOTTOM */}
      <p className="mt-10 mb-6 text-base sm:text-lg">
        Netflix India
      </p>

      <p className="text-xs sm:text-sm text-gray-400 mb-6">
        This page is protected by Google reCAPTCHA to ensure you're not a bot.
      </p>

    </footer>
  )
}

export default Footer
