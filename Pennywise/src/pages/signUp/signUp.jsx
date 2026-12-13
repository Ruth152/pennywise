import React from 'react'
import { Link } from 'react-router-dom'
import { useInfo } from '../../context/infoContext'

function SignUp() {
  const {
    name,
    setName,
    email,
    setEmail,
    password,
    setPassword,
    saveInfo
  } = useInfo()

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">

        
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-green-900">
            Create Account
          </h1>

          <p className="text-gray-500 text-sm mt-2">
            Get started with managing your finances
          </p>
        </div>

        
        <form
          onSubmit={saveInfo}
          className="flex flex-col gap-5"
        >

          
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-700">
              Full Name
            </label>

            <input
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100 transition"
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-700">
              Email Address
            </label>

            <input
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100 transition"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-700">
              Password
            </label>

            <input
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100 transition"
              type="password"
              placeholder="Create a password"
              minLength={8}
              pattern="(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}"
              title="Use at least 8 characters, including a number and a special character."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <p className='text-sm font-gray-200'>Password must contain a minimum of eight characters</p>
          </div>

          
          <button
            type="submit"
            className="w-full bg-green-800 text-white font-semibold py-3 rounded-lg hover:bg-green-900 transition duration-200 shadow-sm mt-2"
          >
            Create Account
          </button>

        </form>

        
        <p className="text-center text-sm text-gray-500 mt-7">
          Already have an account?{' '}
          <Link
            to="/login"
            className="text-green-800 font-semibold hover:underline"
          >
            Login
          </Link>
        </p>

      </div>
    </div>
  )
}

export default SignUp

