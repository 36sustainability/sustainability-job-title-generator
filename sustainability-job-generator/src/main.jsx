import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BackgroundProvider } from './contexts/BackgroundContext'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BackgroundProvider>
      <App />
    </BackgroundProvider>
  </StrictMode>,
)
