import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter} from 'react-router-dom'
import { TransactionProvider } from './context/transactionContext.jsx'
import { PrefProvider } from './context/prefContext.jsx'
import { BudgetProvider } from './context/budgetContext.jsx'
import { InfoProvider } from './context/infoContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <BudgetProvider>
        <TransactionProvider>
          <InfoProvider>
            <PrefProvider>
              <App />
            </PrefProvider>
          </InfoProvider>
        </TransactionProvider>
     </BudgetProvider>  
    </BrowserRouter>
  </StrictMode>,
)
