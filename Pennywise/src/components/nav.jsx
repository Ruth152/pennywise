import { NavLink } from 'react-router-dom'
import './nav.css'
import { usePreferences } from '../context/prefContext'

function Nav() {
  const {data} = usePreferences()
  return (
    <div className="w-80 min-h-screen px-7 py-2 flex flex-col gap-3 border-r border-gray-300">
        <div className='flex items-center gap-3 py-3'>
            <h5 className='bg-green-900 w-10 h-10 text-center p-1 rounded-xl text-white text-xl font-bold'>₦</h5>
            <div>
              <h4 className='text-green-900 font-medium text-2xl'>Penny Wise</h4>
              <p className='text-gray-500 text-sm '>Student money tracker</p>
            </div>
        </div>
        <div className='bg-gray-100 my-3 p-3 rounded-xl'>
          {/* {data.map((item)=> (
            <div key={item.amount}>
              <p className='font-medium text-green-950 text-md'>Hey, {item.name}</p>
            </div>
          ))} */}
          <p className='text-gray-600'>Your money, in view</p>
        </div>
        <div className='flex flex-col gap-5'>
          <NavLink to='/' className='p-3 text-md text-gray-800'>Overview</NavLink>
          <NavLink to='/transactions' className='p-3 text-md text-gray-800'>Transactions</NavLink>
          <NavLink to='/budgets' className='p-3 text-md text-gray-800'>Budgets</NavLink>
          <NavLink to='/preferences' className='p-3 -text-md text-gray-800'>Preferences</NavLink>
        </div>
        <div className='bg-gray-200 rounded-xl p-3 '>
              <h5 className='text-md font-medium'>Small steps add up.</h5>
              <p className='text-sm text-gray-800'>Check your spending once a week to stay on track.</p>
        </div>
        <div className='absolute bottom-8 border-bs '>
            <p className='text-xs  text-gray-800'>Made for student life in Nigeria</p>
        </div>
    </div>
  ) 
}

export default Nav
