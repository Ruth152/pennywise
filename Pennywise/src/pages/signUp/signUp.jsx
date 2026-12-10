import React from 'react'

function SignUp() {
  return (
    <div className='flex flex-col gap-7'>
      <form>
        <label>Name</label>
        <input type='text' placeholder='Enter your neme' />
        <label>Email</label>
        <input type='email' placeholder='Enter your email' />
        <label>Password</label>
        <input type='password' placeholder='Enter your password' />
        <button>Create Account</button>
      </form>
      <p>Have an account? </p>
    </div>
  )
}

export default SignUp
