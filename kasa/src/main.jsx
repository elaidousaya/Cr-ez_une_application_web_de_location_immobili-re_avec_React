import { StrictMode, use } from 'react'
import { createRoot } from 'react-dom/client'
import './scss/_main.scss';
import App from './App.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
