import React from 'react'

const Footer = () => {
  return (
    <footer className='p-10 gap-6 '> 
        <p className='text-2xl mt-14 mb-8'>Question? call 000-800-919-1743 </p>
        <div className='grid grid-cols-2 md:grid-cols-4 gap-4  p-15  underline      text-2xl'>
        <a href="#">FAQ</a>

        <a href="#">Help Centre</a>

        <a href="#">Account</a>

        <a href="#">Media Centre</a>

        <a href="#">Investor Relations</a>
        
        <a href="#">Jobs</a>

        <a href="#">Ways to Watch</a>

        <a href="#">Terms of Use</a>

        <a href="#">Privacy</a>

        <a href="#">Cookie Preferences</a>

        <a href="#">Corporate Information</a>

        <a href="#">Contact Us</a>
        </div>

        <select
            name="language"
            id=""
            className="bg-transparent border m-20 text-3xl border-gray-500 text-white px-20 py-5 rounded focus:outline-none focus:ring-2 focus:ring-red-600 cursor-pointer"
          >
            <option value="en" className="text-black">English</option>
            <option value="hi" className="text-black">Hindi</option>
          </select>

         <p className='mt-10 mb-10 text-2xl ml-5'>Netflix India</p>
         <p className='m-5'>  This page is protected by Google reCAPTCHA to ensure you're not a bot.</p>


    </footer>
    
  )
}

export default Footer