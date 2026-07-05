import React from 'react'
import './LoginSignup.css'

const LoginSignup = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 to-blue-400 font-sans">

      <div className="w-full max-w-md bg-white/20 backdrop-blur-lg rounded-2xl shadow-xl p-10 text-white">

        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-semibold">Sign in</h1>
          <p className="mt-2 text-sm opacity-80">
            Welcome back. Please enter your details.
          </p>
        </div>

        {/* Form */}
        <form className="space-y-6">

          {/* Email */}
          <div className="space-y-1">
            <label className="text-sm">Email address</label>
            <input
              type="email"
              placeholder="name@company.com"
              className="w-full px-4 py-2.5 bg-white/30 border border-white/30 rounded-lg text-sm placeholder-white/70 focus:ring-2 focus:ring-white outline-none"
              required
            />
          </div>

          {/* Password */}
          <div className="space-y-1">
            <label className="text-sm">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full px-4 py-2.5 bg-white/30 border border-white/30 rounded-lg text-sm placeholder-white/70 focus:ring-2 focus:ring-white outline-none"
              required
            />
          </div>

          {/* Options */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="accent-white" />
              Remember me
            </label>
            <a href="#" className="hover:underline">Forgot password?</a>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-white text-indigo-600 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            Sign in
          </button>

        </form>

        {/* Footer */}
        <p className="text-center text-sm mt-8 opacity-90">
          Don’t have an account?
          <a href="#" className="ml-1 font-medium underline">
            Create one
          </a>
        </p>

      </div>

    </div>
  )
}

export default LoginSignup