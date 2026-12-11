import { useTransactions } from '../context/transactionContext';

function Navbar() {
   const {setAddTransaction, setTransactionType} = useTransactions([])

 

  return (
    <div>
      <div className='flex items-center justify-between gap-3 px-3 py-3 sm:px-5 sm:py-4 lg:flex lg:justify-between'>
        <div className='flex gap-2 items-center lg:hidden'> 
          <h5 className='bg-green-900 w-8 h-8 md:w-10 md:h-10  lg:w-10 lg:h-10 text-center p-1 rounded-xl text-white text-lg md:text-xl lg:text-xl font-bold'>₦</h5>
          <h4 className='text-green-950 font-medium text-xl md:text-2xl lg:text-2xl'>Penny Wise</h4>
        </div>
        <h5 className='hidden text-gray-600 text-sm lg:block'>Your student money space</h5>
        <button onClick={() => {
          setTransactionType('expense')
          setAddTransaction(true)
        }} className='shrink-0 rounded-xl bg-green-950 px-3 py-2.5 text-xs font-medium text-white sm:px-4 sm:text-sm'>+ Add Transaction</button>
      </div>
    </div>
  )
}

export default Navbar



