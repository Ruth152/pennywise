import { usePreferences } from '../../context/prefContext'
import { useTransactions } from '../../context/transactionContext'

function Preferences() {
  const {name, setName, amount, setAmount, submitForm} = usePreferences()
  const {setTransactions} = useTransactions()

  function resetData() {
    setName("")
    setAmount("")
    setTransactions([])
  }
  

  return (
    <div className='w-full h-full bg-gray-100 px-7 py-9'>
      <div className='leading-5'>
        <h5 className='text-md text-green-900 font-medium'>MAKE IT YOURS</h5>
        <h1 className='text-4xl font-medium text-green-950'>Preferences</h1>
        <p className='text-gray-700'>Your money data stays in this browser on this device</p>
      </div>
      <div className='bg-white p-5 w-170 mt-5 rounded-2xl leading-8'>
        <h5 className='text-xl text-green-950 font-medium'>Your details</h5>
        <p className='text-gray-700 text-sm'>Used to personalize your dashboard</p>
        <form className='flex flex-col gap-2' onSubmit={submitForm}>
          <label className='text-gray-800 font-medium'>What should we call you</label>
          <input className='bg-white outline-green-900 drop-shadow-sm  rounded pl-3' value={name} onChange={(e)=>setName(e.target.value)} type='text' required/>
          <label className='text-gray-800 font-medium'>Expected monthly allowance or income</label>
          <input className='bg-white outline-green-900 drop-shadow-sm  rounded pl-3' value={amount} onChange={(e)=>setAmount(e.target.value)} type="number"/>
          <p className='text-gray-700'>This is a planning reference. Money received is calculated from income transactions.</p>
          <div className='border-t border-gray-300'>
            <div className='flex justify-between pt-2'>
              <p className='text-gray-800'>Currency</p>
              <p className='font-medium'>Nigerian naira(₦)</p>
            </div>
            <button type='submit' className='bg-green-900 p-2 text-white font-medium rounded-xl w-50 h-10 my-5 right-px flex items-center justify-center bottom-4'>Save Preferences</button>
          </div>
        </form>
      </div>
      <div className='bg-white  p-5 w-170 mt-5 leading-8 flex justify-between items-center rounded-2xl'>
        <div className='flex flex-col gap-2'>
          <h5 className='text-xl text-green-950 font-medium'>Reset sample data</h5>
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
