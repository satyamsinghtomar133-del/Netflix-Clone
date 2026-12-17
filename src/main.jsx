import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { App } from './App.jsx'
// import{LoginForm} from './components/login.jsx'
// import {HomePage} from './HomePage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    {/* <HomePage/> */}
    {/* <LoginForm/> */}
  </StrictMode>,
)
