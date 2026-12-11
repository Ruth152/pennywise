  import { createContext, useContext, useState } from 'react'
import { useInfo } from './infoContext'

const PrefContext = createContext()

export function PrefProvider({ children }) {
  const { setName: updateUserName } = useInfo()
  const [name, setName] = useState("")
  const [amount, setAmount] = useState("")

  const [data, setData] = useState(() => {
    return JSON.parse(localStorage.getItem("data")) || []
  })

  function submitForm(e) {
    e.preventDefault()

    const preferences = {
      name,
      amount
    }

    const newData = [...data, preferences]

    setData(newData)

    localStorage.setItem("data", JSON.stringify(newData))

    
    updateUserName(name)

    
    const savedUser = JSON.parse(
      localStorage.getItem('userInfo') || 'null'
    )

    if (savedUser) {
      savedUser.name = name

      localStorage.setItem(
        'userInfo',
        JSON.stringify(savedUser)
      )
    }

    setName("")
    setAmount("")
  }

  function resetData() {
    localStorage.clear(
      window.location.reload()
    )
  }

  return (
    <PrefContext.Provider
      value={{
        name,
        setName,
        amount,
        setAmount,
        data,
        submitForm, 
        resetData
      }}
    >
      {children}
    </PrefContext.Provider>
  )
}

export function usePreferences() {
  return useContext(PrefContext);
  }