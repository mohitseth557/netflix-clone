
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const FAQ = () => {
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const handleGetStarted = () => {
    if (!email.trim()) {
      alert('Please enter your email address');
      return;
    }

    navigate('/signin', {
      state: {
        email: email,
        isSignup: true
      }
    });
  };

  return (
    <section className="flex flex-col items-center justify-center gap-6 md:gap-8 px-4 sm:px-6 md:px-10 py-12 md:py-16">

      <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl text-center max-w-5xl">
        Ready to watch? Enter your email to create or restart your membership
      </h3>

      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-stretch justify-center w-full max-w-3xl">

        <input
          className="w-full sm:flex-1 min-w-0 bg-gray-800 text-base sm:text-lg md:text-xl px-4 md:px-6 py-4 rounded-xl border border-gray-500 text-white outline-none focus:border-white"
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button
          onClick={handleGetStarted}
          className="bg-red-600 hover:bg-red-700 text-lg sm:text-xl md:text-2xl text-white px-6 md:px-8 py-4 rounded-xl whitespace-nowrap"
        >
          Get Started &gt;
        </button>

      </div>
    </section>
  );
};

export default FAQ;
