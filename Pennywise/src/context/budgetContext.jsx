import React, { createContext, useContext, useState } from 'react'


const BudgetContext = createContext()

const categories = [
    {id:1, name:'Food', limit:'', color: '#ED9C41'},
    {id:2, name:'Transport', limit:'', color: '#168A65'},
    {id:3, name:'Airtime & Data', limit:'', color: '#39A9BD'},
    {id:4, name:'Printing', limit:'', color: '#8B6BCB'},
    {id:5, name:'Hostel', limit:'', color: '#D45B91'},
    {id:6, name:'School Supplies', limit:'', color: '#8BA33D'},
    {id:7, name:'Personal Care', limit:'', color: '#E4775D'},
    {id:8, name:'Other', limit:'', color: '#87938F'}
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

