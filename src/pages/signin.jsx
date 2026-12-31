import React, { useState } from 'react';
import { Link, useNavigate , useLocation} from 'react-router-dom';

const Signin = () => {
  const location = useLocation();

  const [isSignup, setIsSignup] = useState(
    location.state?.isSignup || false
  );

  const [name, setName] = useState('');
  const [email, setEmail] = useState(
  location.state?.email || ''
);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError('');

    if (isSignup && password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    try {
      setLoading(true);

      const endpoint = isSignup ? 'signup' : 'login';

      const response = await fetch(
        `http://localhost:5001/api/auth/${endpoint}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(
            isSignup
              ? { name, email, password }
              : { email, password }
          ),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Authentication failed');
      }

      // Store authentication information
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));

      // Redirect after successful authentication
      navigate('/browse');

    } catch (err) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center bg-black min-h-screen px-5">

      <Link to="/" className="text-red-600 text-4xl sm:text-5xl font-bold absolute top-5 left-5">
        NETFLIX
      </Link>

      <div className="w-full max-w-md bg-black/80 p-8 sm:p-10 rounded-lg">

        <h1 className="text-white text-3xl font-bold mb-3">
          {isSignup ? "Create Account" : "Sign In"}
        </h1>

        <p className="text-gray-400 mb-7">
          {isSignup
            ? "Create your account to get started."
            : "Welcome back! Please enter your details."}
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">

          {isSignup && (
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-gray-800 text-white rounded px-5 py-3 outline-none border border-gray-700 focus:border-red-600"
              required
            />
          )}

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-gray-800 text-white rounded px-5 py-3 outline-none border border-gray-700 focus:border-red-600"
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-gray-800 text-white rounded px-5 py-3 outline-none border border-gray-700 focus:border-red-600"
            minLength={8}
            required
          />

          {isSignup && (
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full bg-gray-800 text-white rounded px-5 py-3 outline-none border border-gray-700 focus:border-red-600"
              minLength={8}
              required
            />
          )}

          {error && (
            <p className="text-red-500 text-sm">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white rounded px-6 py-3 font-semibold transition-colors"
          >
            {loading
              ? "Please wait..."
              : isSignup
                ? "Sign Up"
                : "Sign In"}
          </button>

        </form>

        <p className="text-gray-400 mt-7">
          {isSignup
            ? "Already have an account? "
            : "New to Netflix? "}

          <button
            type="button"
            onClick={() => {
              setIsSignup(!isSignup);
              setError('');
              setPassword('');
              setConfirmPassword('');
            }}
            className="text-white hover:underline font-semibold"
          >
            {isSignup ? "Sign In" : "Create an account"}
          </button>
        </p>

      </div>
    </div>
  );
};

export default Signin;