import React from 'react'
import Hero from '../components/hero'
import Navbar from '../components/navbar'
import Trending from '../components/trending'
import Reasons from '../components/reasons'
import Freq_asked_question from '../components/freq_asked_question'
import FAQ from '../components/FAQ'
import Footer from '../components/footer'


const Home = () => {
  return (
    <div className='bg-black min-h-screen text-white '>
         <div
        className="bg-cover bg-center"
        style={{
        backgroundImage:
       "linear-gradient(to right, rgba(0,0,0,0.8), rgba(0,0,0,0.3), rgba(0,0,0,0.8)), url('https://i.pinimg.com/1200x/19/8b/2f/198b2f01e73b905772279616eccc7c65.jpg')",
         }}
          >
    <Navbar />
    <Hero />
    </div>
    <div className="relative">
    <div
      className="
      h-24
      rounded-t-[100%]
      border-t-4
      border-pink-500
      bg-gradient-to-b
      from-blue-900/60
      via-blue-950/20
      to-black
    "
  />
       <Trending/>
       <Reasons/>
       <Freq_asked_question/>
       <FAQ/>
       <Footer/>
</div>

    </div>
  )
}

export default Home