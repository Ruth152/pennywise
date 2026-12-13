
import { createContext, useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const InfoContext = createContext(null)

export function InfoProvider({ children }) {
  const navigate = useNavigate()

  const [name, setName] = useState(() => {
    const savedUser = JSON.parse(
      localStorage.getItem('userInfo') || 'null'
    )
    return savedUser?.name || ''
  })

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  function saveInfo(e) {
    e.preventDefault()

    if (password.length < 8 || !/\d/.test(password) || !/[^A-Za-z0-9]/.test(password)) {
      alert("Use at least 8 characters, including a number and a special character.")
      return
    }

    const userInfo = {
      name,
      email,
      password
    }

    localStorage.setItem(
      'userInfo',
      JSON.stringify(userInfo)
    )

    navigate('/login')
  }

  
  function loginUser(e, loginEmail, loginPassword) {
    e.preventDefault()

    const savedUser = JSON.parse(
      localStorage.getItem('userInfo') || 'null'
    )

    if (
      savedUser &&
      savedUser.email === loginEmail &&
      savedUser.password === loginPassword
    ) {
      setName(savedUser.name)

      localStorage.setItem('isLoggedIn', 'true')

      navigate('/overview')
    } else {
      alert('Invalid email or password')
    }
  }

  return (
    <InfoContext.Provider
      value={{
        name,
        setName,
        email,
        setEmail,
        password,
        setPassword,
        saveInfo,
        loginUser
      }}
    >
      {children}
    </InfoContext.Provider>
  )
}

export function useInfo() {
  return useContext(InfoContext)
}

