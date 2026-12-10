
import { createContext, useContext, useState } from 'react'

const PrefContext = createContext()

export function PrefProvider({ children }) {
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

    setName("")
    setAmount("")
  }

  return (
    <PrefContext.Provider
      value={{
        name,
        setName,
        amount,
        setAmount,
        data,
        submitForm
      }}
    >
      {children}
    </PrefContext.Provider>
  )
}

export function usePreferences() {
  return useContext(PrefContext)
}
