import React from 'react'

function Login() {
  return (
    <div>
      <form>
        <label>Name</label>
        <input type='text' placeholder='Enter your neme' />
        <label>Email</label>
        <input type='email' placeholder='Enter your email' />
        <label>Password</label>
        <input type='password' placeholder='Enter your password' />
        <button>Create Account</button>
      </form>
      <p>Don't have an account? </p>
    </div>
  )
}

export default Login
