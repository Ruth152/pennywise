import { useBudgets } from '../../context/budgetContext'
import { useTransactions } from '../../context/transactionContext';


function Budgets() {
  const {categories, budgets, formatMoney, handleLimitChange, saveBudgets, savedMessage, totalLimits} = useBudgets()
  
  const { transactions } = useTransactions()

  const selectedMonth = new Date().toISOString().slice(0, 7)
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

  return (
    <div className='w-full min-w-0 bg-gray-100 px-4 py-6 sm:px-6 sm:py-8 lg:px-7'>
      <div className='leading-10'>
        <h5 className='text-green-950 text-sm font-medium'>PLAN BEFORE THE MONTH GETS BUSY</h5>
        <h5 className='text-3xl font-medium text-green-950 sm:text-4xl'>Monthly budgets</h5>
        <p className='text-gray-700'>Set spending limits that make sense for student life</p>
      </div>

      <div className='my-6 grid grid-cols-1 gap-4 sm:grid-cols-2'>
        <div className='min-w-0 rounded-2xl bg-white p-4'>
          <p className='text-gray-600'>Total category limits</p>
          <p className='text-green-950 text-3xl font-bold'>₦{totalLimits}</p>
        </div>
        <div className='min-w-0 rounded-2xl bg-white p-4'>
          <p className='text-gray-600'>Spent this month</p>
          <p className='text-green-950 text-3xl font-bold'>₦{totalSpent}</p>
        </div>
      </div>

    <div className='bg-white rounded-2xl p-4'>
      <div className='flex flex-col items-start justify-between gap-3 border-b border-gray-200 pb-4 sm:flex-row sm:items-center'>
        <div>
         <h5 className='text-xl font-medium text-green-950'>Limits by category</h5>
         <p className='text-gray-600'>Set a monthly maximum for each type of spending.</p>
        </div> 
        <div>
          <p className='bg-gray-200 text-xs font-medium text-green-900 rounded-full p-2'>Monthly</p>
        </div>
      </div>
      <div className='mt-5'>
        <div className="flex flex-col gap-7">

        {categories.map(category => {

          const limit = Number(
            budgets[category.id] ?? category.limit
          )

          const spent = Number(
            spentByCategory[category.name] || 0
          )

          const remaining = limit - spent

          const progress = limit > 0
            ? Math.min((spent / limit) * 100, 100)
            : 0

          return (
            <div
              key={category.id}
              className="border-b border-gray-100 pb-6 last:border-0"
            >

              {/* Category name and amount spent */}
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">

                <div className="flex items-center gap-2">

                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: category.color }}
                  />

                  <span className="text-sm text-gray-700">
                    {category.name}
                  </span>

                </div>

                <span className="text-sm text-gray-800 font-medium">
                  {formatMoney(spent)} spent
                </span>

              </div>

              {/* Progress bar */}
              <div className="w-full h-2 bg-[#EDF1EE] rounded-full overflow-hidden">

                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${progress}%`,
                    backgroundColor: category.color
                  }}
                />

              </div>

              {/* Remaining amount and limit input */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">

                <span className="text-xs text-gray-500">

                  {limit === 0
                    ? 'No limit set'
                    : remaining >= 0
                      ? `${formatMoney(remaining)} left`
                      : `${formatMoney(Math.abs(remaining))} over budget`
                  }

                </span>

                <div className="flex items-center gap-2">

                  <label
                    htmlFor={`limit-${category.id}`}
                    className="text-xs text-gray-500"
                  >
                    Limit ₦
                  </label>

                  <input
                    id={`limit-${category.id}`}
                    type="number"
                    min="0"
                    value={budgets[category.id] ?? category.limit}
                    onChange={(e) =>
                      handleLimitChange(category.id, e.target.value)
                    }
                    className="w-24 h-10 border border-gray-200 rounded-lg text-center text-sm text-gray-700 outline-none focus:border-green-700"
                    placeholder={budgets[category.id ?? category.limit]}
                  />

                </div>

              </div>

            </div>
          )
        })}

      </div>
        <div className="flex justify-end mt-2">

        <button
          onClick={saveBudgets}
          className="bg-[#176B56] hover:bg-[#125542] text-white text-sm font-semibold px-5 py-3 rounded-lg transition-colors"
        >
          Save budget limits
        </button>

      </div>

      {/* Save confirmation */}
      {savedMessage && (
        <p className="text-green-700 text-sm text-right mt-3">
          Budget limits saved successfully!
        </p>
      )}
      </div>
      
    </div>
      
    </div>
  )
}

export default Budgets

