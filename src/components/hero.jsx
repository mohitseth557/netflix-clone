import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Hero = () => {
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const handleGetStarted = () => {
    if (!email.trim()) {
      alert('Please enter your email address');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert('Please enter a valid email address');
      return;
    }

    navigate('/signin', {
      state: {
        email,
        isSignup: true
      }
    });
  };

  return (
    <div>
      <div className="flex flex-col justify-center items-center min-h-[90vh] px-4 py-16">

        <h1 className="text-white text-4xl sm:text-5xl md:text-6xl lg:text-8xl xl:text-9xl font-bold text-center leading-tight">
          Unlimited movies,
          <br />
          shows, and more
        </h1>

        <h3 className="text-white text-lg sm:text-xl md:text-2xl lg:text-3xl font-medium mt-4 text-center">
          Unlimited movies, shows, and more
        </h3>

        <h4 className="text-white text-base sm:text-lg md:text-xl font-medium mt-6 text-center max-w-3xl">
          Ready to watch? Enter your email to create or restart your membership.
        </h4>

        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 p-4 sm:p-6 w-full max-w-2xl">

          <input
            className="w-full sm:flex-1 min-w-0 px-4 py-3 sm:py-4 text-white bg-gray-900/80 border border-gray-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <button
            onClick={handleGetStarted}
            className="w-full sm:w-auto bg-red-600 hover:bg-red-700 transition rounded-lg text-white whitespace-nowrap px-6 py-3 sm:py-4 text-lg sm:text-xl font-semibold"
          >
            Get Started
          </button>

        </div>

      </div>
    </div>
  );
};

export default Hero;