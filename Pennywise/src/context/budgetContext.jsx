import React, { createContext, useContext, useState } from 'react'


const BudgetContext = createContext()

const categories = [
    {id:1, name:'Food', limit:''},
    {id:2, name:'Transport', limit:''},
    {id:3, name:'Airtime & Data', limit:''},
    {id:4, name:'Printing', limit:''},
    {id:5, name:'Hostel', limit:''},
    {id:6, name:'School Supplies', limit:''},
    {id:7, name:'Personal Care', limit:''},
    {id:8, name:'Other', limit:''}
]

export function BudgetProvider({children }) {
  

    const [budgets, setBudgets] = useState(() => {
        try {
        const saved = localStorage.getItem('budgetLimits')
        return saved ? JSON.parse(saved) : {}
        } catch {
        return {}
        }
    })
    
    const [savedMessage, setSavedMessage] = useState(false)
    
    
    function handleLimitChange(id, value) {
        setBudgets(prev => ({
          ...prev,
          [id]: value
    }))
    
    setSavedMessage(false)
    }
    
    function saveBudgets() {
        const validBudgets = {}
    
        categories.forEach(category => {
          const value = budgets[category.id] ?? category.limit
          validBudgets[category.id] = Math.max(0, Number(value) || 0)
        })
    
        localStorage.setItem(
          'budgetLimits',
          JSON.stringify(validBudgets)
        )
    
        setBudgets(validBudgets)
        setSavedMessage(true)
      }
    
      // Format Nigerian currency
      const formatMoney = (amount) =>
        `₦${Number(amount).toLocaleString('en-NG')}`

    const totalLimits = categories.reduce((total, category) => {
  const limit = Number(budgets[category.id] ?? category.limit)

  return total + limit
}, 0)
    
  return (  
    <div>
      <BudgetContext.Provider value={{categories, budgets, formatMoney, handleLimitChange, saveBudgets, savedMessage, totalLimits}}>
        {children}
      </BudgetContext.Provider>
    </div>
  )
}

export function useBudgets() {
    return useContext(BudgetContext)
}

