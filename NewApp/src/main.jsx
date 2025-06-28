import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Xyz from './Xyz.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    {/* <Xyz/> */}
  </StrictMode>,
)
