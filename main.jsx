import { StrictMode } from 'react'
import ShopContextProvider from './Context/ShopContext'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  // <StrictMode>
  <ShopContextProvider>
    <App />
  </ShopContextProvider>
  // {/* </StrictMode>, */}
)
