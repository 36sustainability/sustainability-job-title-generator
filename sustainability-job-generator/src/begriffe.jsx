import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Sources from './components/Sources/Sources.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Sources />
  </StrictMode>,
)
