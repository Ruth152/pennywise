import { NavLink } from 'react-router-dom'
import { useInfo } from '../context/infoContext'


function Nav() {
  const {name} = useInfo()
  const firstLetter = name.slice(0,1)
  
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 w-full border-t border-gray-200 bg-white px-2 py-2 lg:static lg:inset-auto lg:z-auto lg:flex lg:min-h-screen lg:w-80 lg:flex-col lg:gap-3 lg:border-r lg:border-t-0 lg:border-gray-300 lg:px-7 lg:py-2">
        <div className=' hidden lg:flex lg:items-center lg:gap-3 lg:py-3'>
            <h5 className='bg-green-900 w-10 h-10 text-center p-1 rounded-xl text-white text-xl font-bold'>₦</h5>
            <div>
              <h4 className='text-green-900 font-medium text-2xl'>Penny Wise</h4>
              <p className='text-gray-500 text-sm '>Student money tracker</p>
            </div>
        </div>
        <div className='hidden lg:bg-gray-100 lg:my-3 lg:p-3 lg:rounded-xl lg:flex lg:gap-5 lg:items-center'>
          <span className='bg-green-50 rounded-full px-3 py-2 text-green-950 font-medium text-lg'>{firstLetter}</span>
          <div>
            <h5 className='text-md font-medium text-green-950'>Hey, {name}</h5>
            <p className='text-gray-600'>Your money, in view</p>
          </div>
        </div>
        <div className='grid grid-cols-4 items-center gap-1 lg:mt-4 lg:flex lg:flex-col lg:items-stretch lg:gap-2'>
          <NavLink to='/overview' className='rounded-lg px-1 py-2 text-center text-xs text-green-950 hover:bg-green-50 sm:text-sm lg:px-3 lg:text-left lg:text-base lg:text-gray-800 [&.active]:bg-green-900 [&.active]:font-bold [&.active]:text-white'>Overview</NavLink>
          <NavLink to='/transactions'  className='rounded-lg px-1 py-2 text-center text-xs text-green-950 hover:bg-green-50 sm:text-sm lg:px-3 lg:text-left lg:text-base lg:text-gray-800 [&.active]:bg-green-900 [&.active]:font-bold [&.active]:text-white'>Transactions</NavLink>
          <NavLink to='/budgets'  className='rounded-lg px-1 py-2 text-center text-xs text-green-950 hover:bg-green-50 sm:text-sm lg:px-3 lg:text-left lg:text-base lg:text-gray-800 [&.active]:bg-green-900 [&.active]:font-bold [&.active]:text-white'>Budgets</NavLink>
          <NavLink to='/preferences'  className='rounded-lg px-1 py-2 text-center text-xs text-green-950 hover:bg-green-50 sm:text-sm lg:px-3 lg:text-left lg:text-base lg:text-gray-800 [&.active]:bg-green-900 [&.active]:font-bold [&.active]:text-white'>Preferences</NavLink>
        </div>
        <div className='hidden lg:mt-auto lg:block lg:rounded-xl lg:bg-gray-200 lg:p-3'>
              <h5 className='text-md font-medium'>Small steps add up.</h5>
              <p className='text-sm text-gray-800'>Check your spending once a week to stay on track.</p>
        </div>
        <div className='hidden lg:block lg:border-bs lg:pb-4'>
            <p className='text-xs  text-gray-800'>Made for student life in Nigeria</p>
        </div>
    </div>
  ) 
}

export default Nav






