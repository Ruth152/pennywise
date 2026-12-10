import { useTransactions } from '../context/transactionContext';

function Navbar() {
   const {setAddTransaction, setTransactionType} = useTransactions([])

 

  return (
    <div>
      <div className='flex justify-between items-center p-7'>
        <h5 className='text-gray-600 text-sm'>Your student money space</h5>
        <button onClick={() => {
          setTransactionType('expense')
          setAddTransaction(true)
        }} className='text-white bg-green-950 p-3 rounded-xl text-sm font-medium'>+ Add Transaction</button>
      </div>
    </div>
  )
}

export default Navbar
