import { Routes, Route, Navigate } from "react-router-dom"
import Overview from "./pages/overview/overview"
import Transactions from "./pages/transactions/transactions"
import Budgets from "./pages/budgets/budgets"
import Preferences from "./pages/preferences/preferences"
import Nav from "./components/nav"
import Navbar from "./components/navbar"
import SignUp from "./pages/signUp/signUp"
import Login from "./pages/login/login"



function Home() {
  const savedUser = localStorage.getItem('userInfo')
  const isLoggedIn = localStorage.getItem('isLoggedIn')

  if (!savedUser) {
    return <Navigate to="/signup" replace />
  }

  if (isLoggedIn === 'true') {
    return <Navigate to="/overview" replace />
  }

  return <Navigate to="/login" replace />
}



function ProtectedLayout() {
  const savedUser = localStorage.getItem('userInfo')
  const isLoggedIn = localStorage.getItem('isLoggedIn')

  if (!savedUser || isLoggedIn !== 'true') {
    return <Navigate to="/login" replace />
  }

  return (
    <div className="relative min-h-screen">
      <div className="lg:fixed lg:inset-y-0 lg:left-0 lg:z-10">
        <Nav />
      </div>

      <main className="w-full min-w-0 pb-24 lg:ml-80 lg:w-[calc(100%-20rem)] lg:pb-0 lg:min-h-screen">
        <div className="border-b border-gray-300">
          <Navbar />
        </div>

        <Routes>
          <Route path="/overview" element={<Overview />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/budgets" element={<Budgets />} />
          <Route path="/preferences" element={<Preferences />} />
        </Routes>
      </main>
    </div>
  )
}


function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} />

        <Route path="/*" element={<ProtectedLayout />} />
      </Routes>
    </>
  )
}

export default App


