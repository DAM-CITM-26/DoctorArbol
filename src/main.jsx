import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.jsx'
import GuardadosProvider from './context/GuardadosProvider.jsx'

// El Provider permite acceder al Context desde toda la aplicación
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <GuardadosProvider>
        <App />
      </GuardadosProvider>
    </BrowserRouter>
  </StrictMode>,
)