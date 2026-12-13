import 'react-calendar/dist/Calendar.css';
import { useTransactions } from '../../context/transactionContext';
import { useNavigate } from 'react-router-dom';
import { useBudgets } from '../../context/budgetContext'
import {MoveRight} from 'lucide-react'
import { MoveUpRight } from 'lucide-react';
import { MoveDownRight } from 'lucide-react';
import { useState } from 'react';
import { useInfo } from '../../context/infoContext';

function Overview() {
  const {name} = useInfo()
  const currentHour = new Date().getHours()

  let greeting = ''

  if (currentHour < 12) {
    greeting = 'Good Morning'
  } else if (currentHour < 17) {
    greeting = 'Good Afternoon'
  } else {
    greeting = 'Good Evening'
  }
  
  const {setAddTransaction, setTransactionType, transactions} = useTransactions([])

  const {totalLimits, categories, formatMoney, budgets} =useBudgets()

  const [selectedMonth, setSelectedMonth] = useState(
  new Date().toISOString().slice(0, 7)
)
const monthlyTransactions = transactions.filter(item => {
  return item.date?.slice(0, 7) === selectedMonth
})

   const spentByCategory = monthlyTransactions.reduce((total, item) => {
  
    if (item.type === 'expense') {
  
      const category = item.category
  
      total[category] = (total[category] || 0) + Number(item.amount || 0)
  
    }
  
    return total
  
  }, {})

   const totalSpent = Object.values(spentByCategory)
    .reduce((total, amount) => total + amount, 0)

    const remaining = totalLimits - totalSpent
    const progressTracker = totalLimits > 0 ? Math.min((totalSpent / totalLimits) * 100, 100) : 0
    

    const monthlyExpenses = monthlyTransactions.filter(item=>item.type === 'expense').reduce((total,item) => total + Number(item.amount || 0 ), 0)
    const monthlyIncome = monthlyTransactions.filter(item=>item.type === 'income').reduce((total, item) => total + Number(item.amount || 0), 0)
    const balanceLeft = monthlyIncome - monthlyExpenses

    

  const navigateTo = useNavigate()
  const showBudget = () => {
    navigateTo("/budgets")
  }

 const navigate = useNavigate()
  const showTransaction =() => {
   navigate("/transactions")
  }

  return (
    <div className='w-full'>  
      <div className='w-full min-w-0 bg-gray-100 px-4 py-6 sm:px-6 sm:py-8 lg:px-7'>
        <div className="flex flex-col justify-between gap-5 lg:flex lg:flex-row lg:items-center lg:justify-between">
          <div className='leading-10'>
            <h5 className='text-sm text-green-950 font-medium'>YOUR MONEY AT A GLANCE</h5>
            <h1 className='flex flex-wrap items-center gap-2 text-2xl font-bold text-green-950 sm:text-3xl md:text-4xl lg:text-4xl'>{greeting}, {name} <span className='text-amber-700'>✦</span></h1>
            <p className='text-gray-600'>See what came in, what went out, what's left.</p>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm text-gray-600">
              Month
            </label>

            <input
              className="h-10 w-full  rounded-lg border border-gray-200 bg-white px-3 outline-green-900"
              type="month"
              value={selectedMonth}
              onChange={(e)=>setSelectedMonth(e.target.value)}
            />
          </div>

        </div>

        <div className='grid grid-cols-1 gap-5 py-5 xl:grid-cols-3'>
          <div className='min-w-0 rounded-2xl bg-white p-5'>
            <div className='flex justify-between items-center mb-2'>
             <h5 className='font-medium text-gray-700 text-sm'>Money received</h5>
             <span className='text-medium bg-gray-200 rounded p-2'><MoveDownRight size={16} color="green" strokeWidth={1.5} /></span>
            </div>
            <p className='text-green-950 text-3xl font-bold'>₦{monthlyIncome}</p>
            <p className='text-gray-700 font-light text-sm pt-2'>Income recorded this month</p>
          </div>

          <div className='min-w-0 rounded-2xl bg-white p-5'>
            <div className='flex justify-between items-center mb-2'>
              <h5 className='font-medium text-gray-700 text-sm'>Money spent</h5>
              <span className='text-md bg-gray-200 rounded p-2'><MoveUpRight size={16} color="green" strokeWidth={1.5} /></span>
            </div>
            <p className='text-green-950 text-3xl font-bold'>₦{monthlyExpenses}</p>
            <p className='text-gray-700 font-light text-sm pt-2'>Expenses recorded this month</p>
          </div>

          <div className='min-w-0 rounded-2xl bg-green-950 p-5'>
            <div className='flex justify-between items-center mb-2'>
              <h5 className='font-medium text-white text-md'>Balance left</h5>
              <span className='text-white text-md rounded p-1'>₦</span>
            </div>
            <p className='text-white text-3xl font-bold'>₦{balanceLeft}</p>
            <p className='text-white font-light text-sm pt-2'>Within your recorded income</p>
          </div>
        </div>
        <div  className='mt-2 w-full min-w-0 rounded-2xl bg-white p-4'>
          <div className='flex justify-between flex-wrap items-center'>
            <div>
              <h5 className='text-xs text-green-950 font-medium'>MONTHLY SPENDING LIMITS</h5>
              <p className='text-lg font-medium text-green-950'>Budget Progress</p>
            </div>
            <div>
              <button onClick={showBudget} className='text-green-900 flex items-center gap-1 font-medium text-sm'>Manage budgets <MoveRight size={16} color="green" strokeWidth={1.5} /></button>
            </div>
          </div>
          <div className='flex justify-between pt-7'>
            <p className='text-sm text-gray-600'>₦{totalSpent} spent</p>
            <p className='text-sm font-medium'>₦{remaining} left of ₦{totalLimits}</p>
            
          </div>
          <div className="w-full h-2 bg-[#EDF1EE] rounded-full overflow-hidden">

            <div className="h-full rounded-full transition-all duration-300"
            style={{width:`${progressTracker}%`, backgroundColor:'green'}}/>
          </div>
        </div>

        <div className='grid grid-cols-1 gap-5 xl:grid-cols-2'>
          <div className='mt-5 min-w-0 rounded-2xl bg-white p-4'>
            <div>
              <h5 className='text-xl font-medium text-green-950'>Spending by category</h5>
              <p className='text-gray-600'>Where your money went this month</p>
            </div>

            {categories.length === 0 ? (
              <p className='mt-2 text-sm text-gray-600 text-center'>No expenses recorrded this month yet</p>
            ) : (            
            <div className='flex flex-col gap-5 mt-5'>
              {categories.map((category) => {
               const limit = Number(
            budgets[category.id] ?? category.limit
          )

              const spent = Number(
            spentByCategory[category.name] || 0
           )
           const progress = limit > 0
            ? Math.min((spent / limit) * 100, 100)
            : 0
            return (
              <div key={category.id}>
                  <div className='flex justify-between'>
                    <span className="text-sm text-gray-700">
                      {category.name}
                    </span>
                    <div className='flex gap-2 items-end'>
                      <span className="text-md text-gray-800 font-medium">
                      {formatMoney(spent)} 
                      </span>
                      <span className='text-sm text-gray-600 font-light'>{progress}%</span>
                    </div>
                  </div>
                  <div className="w-full h-2 bg-[#EDF1EE] rounded-full overflow-hidden">

                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${progress}%`,
                        backgroundColor: category.color
                      }}
                    />
                  </div>
              </div>
            )

              })}
            </div>
            )}
          </div>
        

          <div className='mt-5 min-w-0 rounded-2xl bg-white p-4'>
            <div className='flex justify-between items-center'>
              <div>
                <h2 className='text-lg font-medium text-green-950'>Recent Activity</h2>
                <p className='text-gray-600'>Your latest money moves</p>
              </div>
              <button onClick={showTransaction} className='text-green-900 flex items-center gap-1 font-medium'>See all <MoveRight size={16} color="green" strokeWidth={1.5} /></button>
            </div>
            {monthlyTransactions.length === 0 ? (
              <p className='mt-2 text-sm text-gray-600 text-center'>No transactions saved yet.</p>
            ) : (
              <ul className='mt-3'>
                {monthlyTransactions.map((transaction, index) => (
                  <li key={`${transaction.date}-${index}`} className='flex justify-between rounded-lg py-4 border-b border-gray-200'>
                    <div>
                      <p className='font-medium'>{transaction.desc}</p>
                      <p className='text-sm text-gray-600'>
                        {transaction.category} · {transaction.date}
                      </p>
                    </div>
                    <p className={transaction.type === 'expense' ? 'text-amber-700' : 'text-green-900'}>
                      {transaction.type === 'expense' ? '−' : '+'} ₦{Number(transaction.amount).toLocaleString()}
                    </p>
                  </li>
                ))}
              </ul>
            )}
            <button
            onClick={() => {
              setAddTransaction(true)
              setTransactionType('expense')
            }}
          className='text-white mt-7 bg-green-950 p-3 rounded-xl text-sm font-medium w-full'>+ Add Transaction</button>
          </div>
        </div>
      </div>
      <div>
       
      </div>
    </div>
  )
}

export default Overview



