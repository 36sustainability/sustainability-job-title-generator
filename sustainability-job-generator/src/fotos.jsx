import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Photos from './components/Photos/Photos.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Photos />
  </StrictMode>,
)
