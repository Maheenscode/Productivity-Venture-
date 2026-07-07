import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Home from "./loginModule/Home"
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Home />
  </StrictMode>,
)
