import { usePreferences } from '../../context/prefContext'
import { useTransactions } from '../../context/transactionContext'

function Preferences() {
  const {name, setName, amount, setAmount, submitForm, resetData} = usePreferences()
  const {setTransactions} = useTransactions()

  function handleReset() {
    const confirmReset = window.confirm('Are you sure you want to reset data? This action cannot be undone.')

    if (confirmReset) {
      resetData()
    }
    
  }
  

  return (
    <div className='w-full min-w-0 bg-gray-100 px-4 py-6 sm:px-6 sm:py-8 lg:px-7'>
      <div className='leading-5'>
        <h5 className='text-md text-green-900 font-medium'>MAKE IT YOURS</h5>
        <h1 className='text-3xl font-medium text-green-950 sm:text-4xl'>Preferences</h1>
        <p className='text-gray-700'>Your money data stays in this browser on this device</p>
      </div>
      <div className='mt-5 w-full max-w-3xl rounded-2xl bg-white p-4 leading-8 sm:p-5'>
        <h5 className='text-xl text-green-950 font-medium'>Your details</h5>
        <p className='text-gray-700 text-sm'>Used to personalize your dashboard</p>
        <form className='flex flex-col gap-2' onSubmit={submitForm}>
          <label className='text-gray-800 font-medium'>What should we call you</label>
          <input className='w-full rounded bg-white pl-3 shadow-sm outline-green-900' value={name} onChange={(e)=>setName(e.target.value)} type='text' required/>
          <label className='text-gray-800 font-medium'>Expected monthly allowance or income</label>
          <input className='w-full rounded bg-white pl-3 shadow-sm outline-green-900' value={amount} onChange={(e)=>setAmount(e.target.value)} type="number"/>
          <p className='text-gray-700'>This is a planning reference. Money received is calculated from income transactions.</p>
          <div className='border-t border-gray-300'>
            <div className='flex justify-between pt-2'>
              <p className='text-gray-800'>Currency</p>
              <p className='font-medium'>Nigerian naira(₦)</p>
            </div>
            <button type='submit' className='my-5 flex h-10 w-full items-center justify-center rounded-xl bg-green-900 p-2 font-medium text-white sm:w-52'>Save Preferences</button>
          </div>
        </form>
      </div>
      <div className='mt-5 flex w-full max-w-3xl flex-col items-start justify-between gap-4 rounded-2xl bg-white p-4 leading-8 sm:flex-row sm:items-center sm:p-5'>
        <div className='flex flex-col gap-2'>
          <h5 onClick={handleReset} className='text-xl text-green-950 font-medium'>Reset sample data</h5>
          <p className='text-gray-700 text-sm'>This replaces your records in this browser with the original example data</p>
        </div>
        <button type='button' className='bg-red-100 text-red-900 font-bold rounded-xl px-4 h-10' onClick={resetData}>Reset data</button>
      </div>
      <div>
        <p className='text-gray-700 pt-5 text-sm'>This demo does not connect to a bank or send your data to a server. Clearing this browser's site data removes your records.</p>
      </div>
    </div>
  )
}

export default Preferences


