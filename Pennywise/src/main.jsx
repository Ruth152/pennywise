import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter} from 'react-router-dom'
import { TransactionProvider } from './context/transactionContext.jsx'
import { PrefProvider } from './context/prefContext.jsx'
import { BudgetProvider } from './context/budgetContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <TransactionProvider>
      <PrefProvider>
       <BudgetProvider>
        <App />
       </BudgetProvider>
      </PrefProvider>
    </TransactionProvider>
    </BrowserRouter>
  </StrictMode>,
)
