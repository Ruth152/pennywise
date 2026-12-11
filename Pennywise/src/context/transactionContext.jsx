import { useContext, createContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useBudgets } from './budgetContext'


const TransactionContext = createContext(null)

export function TransactionProvider({children}) {
  const { categories: budgetCategories } = useBudgets()

function checkBudget(newTransaction, excludeId = null) {
  // Income does not have a spending limit
  if (newTransaction.type !== 'expense') {
    return true
  }

  const budgetLimits = JSON.parse(
    localStorage.getItem('budgetLimits') || '{}'
  )

  const category = budgetCategories.find(
    item => item.name === newTransaction.category
  )

  if (!category) {
    alert('Category not found')
    return false
  }

  const limit = Number(
    budgetLimits[category.id] ?? 0
  )

  const spent = transactions.reduce((total, item) => {
    if (
      item.id !== excludeId &&
      item.type === 'expense' &&
      item.category === newTransaction.category &&
      item.date?.slice(0, 7) === newTransaction.date?.slice(0, 7)
    ) {
      return total + Number(item.amount || 0)
    }

    return total
  }, 0)

  const newAmount = Number(newTransaction.amount)

  const remaining = limit - spent

  // Reject transaction if it exceeds the limit
  if (spent + newAmount > limit) {
    alert(
      `Budget exceeded! You only have ₦${Math.max(0, remaining).toLocaleString('en-NG')} remaining in ${category.name}.`
    )

    return false
  }

  return true
}

  const navigate = useNavigate();

  const [transactions, setTransactions] = useState(() => {
    const savedTransactions = localStorage.getItem('transactions');
    if (!savedTransactions) return [];

    try {
      const parsedTransactions = JSON.parse(savedTransactions);
      return Array.isArray(parsedTransactions)
        ? parsedTransactions
        : [parsedTransactions];
    } catch (error) {
      console.error('Saved transactions were invalid JSON and have been cleared.', error);
      localStorage.removeItem('transactions');
      return [];
    }
  })
  

  const [amount, setAmount] = useState("");
  const [desc, setDesc] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("")

  function resetForm() {
  setAmount("");
  setDesc("");
  setCategory("");
  setDate("");
}
      
 //Handle form submission
  function handleSubmit(e) {
  e.preventDefault()

  const transaction = {
    id: crypto.randomUUID(),
    type: transactionType,
    amount: Number(amount),
    desc,
    category,
    date
  }

  // Check budget before saving
  if (!checkBudget(transaction)) {
    return
  }

  const updatedTransactions = [
    ...transactions,
    transaction
  ]

  localStorage.setItem(
    'transactions',
    JSON.stringify(updatedTransactions)
  )

  setTransactions(updatedTransactions)

  resetForm()
  closeTransaction()
  navigate("/")
}
  //Add Transaction
  const[addTransaction, setAddTransaction] = useState(false)
  const [transactionType, setTransactionType] = useState(null)
  const categories = transactionType === 'expense'
   ? ['Food', 'Transport', 'Airtime & Data', 'Printing', 'Hostel', 'School Supplies', 'Personal Care', 'Other']
  : ['Allowance', 'Part-time work', 'Gift', 'Scholarship', 'Other']
      
  const closeTransaction = () => {
   setAddTransaction(false)
   setTransactionType(null)
  }
          
  
    
  function removeTransaction(id) {
  setTransactions((currentTransactions) => {
    const updatedTransactions = currentTransactions.filter(
      (transaction) => transaction.id !== id
    );

    localStorage.setItem(
      'transactions',
      JSON.stringify(updatedTransactions)
    );

    return updatedTransactions;
  });
}

  function updateTransaction(updatedTransaction) {
  if (!checkBudget(updatedTransaction, updatedTransaction.id)) {
    return false
  }

  setTransactions(currentTransactions => {
    const updatedTransactions = currentTransactions.map(item =>
      item.id === updatedTransaction.id
        ? updatedTransaction
        : item
    )

    localStorage.setItem(
      'transactions',
      JSON.stringify(updatedTransactions)
    )

    return updatedTransactions
  })

  return true
}
 

  const transCount = transactions.length;

  return (
   <div>
          {addTransaction && (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
       <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
        <div className='flex justify-between'>
          <div>
            <h5 className="text-sm font-medium text-green-950">
              KEEP YOUR MONEY IN VIEW
            </h5>
            <p className="mt-1.5 text-2xl text-green-950 font-medium">
              Add transaction
            </p>
          </div>
          <div>
            <button onClick={closeTransaction} aria-label="Close" className='text-black rounded-full bg-gray-100 py-1 px-3 flex items-center justify-center text-xl'>×</button>
          </div>
        </div>
        <div className='mt-5 grid grid-cols-2 gap-3' role="group" aria-label="Transaction type">
          <button
            type="button"
            onClick={() => {
              setTransactionType('expense');
              setCategory('');
            }}
            aria-pressed={transactionType === 'expense'}
            className={`rounded-lg border p-3 font-medium ${transactionType === 'expense' ? 'border-amber-800 bg-amber-50 text-amber-700' : 'border-gray-200 text-gray-700'}`}
          >
            Expense
          </button>
          <button
            type="button"
            onClick={() => {
              setTransactionType('income');
              setCategory('');
            }}
            aria-pressed={transactionType === 'income'}
            className={`rounded-lg border p-3 font-medium ${transactionType === 'income' ? 'border-green-800 bg-green-50 text-green-900' : 'border-gray-200 text-gray-700'}`}
          >
            Income
          </button>
        </div>
        {transactionType && (
          <div className={`mt-4 rounded-lg border-l-4 p-4 ${transactionType === 'expense' ? 'border-amber-800 bg-red-50/60' : 'border-green-700 bg-green-50/60'}`}>
            <p className={`mb-3 text-sm font-medium ${transactionType === 'expense' ? 'text-amber-800' : 'text-green-900'}`}>
              {transactionType === 'expense' ? 'Money going out' : 'Money coming in'}
            </p>
            <form className='flex flex-col gap-3' onSubmit={handleSubmit}>
              <label className='flex flex-col gap-1 text-sm font-medium text-gray-700'>
                Amount in Naira
                <input type='number' min='1' placeholder='₦0.00' className='rounded-lg border border-gray-300 bg-white p-2.5 font-normal' value={amount} onChange={(e)=> setAmount(e.target.value)} required/>
              </label>
              <label className='flex flex-col gap-1 text-sm font-medium text-gray-700'>
                Description
                <input type='text' placeholder={transactionType === 'expense' ? 'e.g. Lunch at campus' : 'e.g. Monthly allowance'} className='rounded-lg border border-gray-300 bg-white p-2.5 font-normal' value={desc} onChange={(e)=>setDesc(e.target.value)} required/>
              </label>
              <div>
                <label className='flex flex-col gap-1 text-sm font-medium text-gray-700'>
                  Category
                  <select className='rounded-lg border border-gray-300 bg-white p-2.5 font-normal' value={category} onChange={(e)=> setCategory(e.target.value)} required>
                    <option value='' disabled>Select a category</option>
                    {categories.map((category) => <option key={category} value={category}>{category}</option>)}
                  </select>
                </label>
                <label className='flex flex-col gap-1 text-sm font-medium text-gray-700'>
                  Date
                <div className='flex justify-between items-center rounded-lg border border-gray-300 bg-white p-2.5 font-normal'>
                  <input type= 'date' value={date} onChange={(e)=>setDate(e.target.value)}
                   className='outline-none' required/>
                   
                </div>
                </label>
              </div>
               <div className='flex items-center justify-end mt-4 gap-3'>
               <button onClick={closeTransaction} type='button' className='text-green-950 bg-gray-200 font-medium p-2 rounded-xl'>Cancel</button>
               <button disabled={!transactionType} type='submit' className={`font-medium p-2 rounded-xl text-white disabled:cursor-not-allowed disabled:opacity-50 ${transactionType === 'expense' ? 'bg-amber-700' : 'bg-green-950'}`}>Save Transaction</button>
                </div>
            </form>
          </div>
         
        )}
        
    </div>
  </div>
)}
   <TransactionContext.Provider
  value={{
    transactions,
    setAddTransaction,
    setTransactionType,
    removeTransaction,
    updateTransaction,
    transCount,
    transactionType,
    categories
  }}
  >
  {children}
  </TransactionContext.Provider>
   </div>
  )
}

export function useTransactions() {
    const context = useContext(TransactionContext) 

    return context;
}
