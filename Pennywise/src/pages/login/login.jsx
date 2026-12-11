
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useInfo } from '../../context/infoContext'

function Login() {
  const { loginUser } = useInfo()

  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">

        
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-green-900">
            Welcome Back
          </h1>

          <p className="text-gray-500 mt-2 text-sm">
            Login to manage your finances
          </p>
        </div>

        
        <form
          onSubmit={(e) =>
            loginUser(e, loginEmail, loginPassword)
          }
          className="flex flex-col gap-5"
        >

          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-700">
              Email Address
            </label>

            <input
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100 transition"
              type="email"
              placeholder="Enter your email"
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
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
              placeholder="Enter your password"
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-800 text-white font-semibold py-3 rounded-lg hover:bg-green-900 transition duration-200 shadow-sm"
          >
            Login
          </button>

        </form>

        
        <p className="text-center text-sm text-gray-500 mt-7">
          Don't have an account?{' '}
          <Link
            to="/signup"
            className="text-green-800 font-semibold hover:underline"
          >
            Sign up
          </Link>
        </p>

      </div>
    </div>
  )
}

export default Login
