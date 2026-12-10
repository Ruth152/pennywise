import { Routes, Route } from "react-router-dom"
import Overview from "./pages/overview/overview"
import Transactions from "./pages/transactions/transactions"
import Budgets from "./pages/budgets/budgets"
import Preferences from "./pages/preferences/preferences"
import Nav from "./components/nav"
import Navbar from "./components/navbar"

function App() {
  

  return (
    <div>
      
      <div className="relative min-h-screen">
      <div className="fixed inset-y-0 left-0 z-10">
        <Nav/>
      </div>
      <main className="ml-80 min-h-screen">
        <div className="border-b  border-gray-300">
        <Navbar/>
        </div>
        <Routes>
          <Route path='/' index element={<Overview/>}/>
          <Route path='/transactions' element={<Transactions/>}/>
          <Route path='/budgets' element={<Budgets/>}/>
          <Route path='/preferences'  element={<Preferences/>}/>
        </Routes>
        </main>
      </div>
    </div>
  )
}

export default App
