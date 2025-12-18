import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import RodocheStore from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
     <RodocheStore />
  </StrictMode>,
)
