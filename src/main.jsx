import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router'
import './index.css'
import App from './App.jsx'
import GuardadosProvider from './context/GuardadosProvider.jsx'

// El Provider permite acceder al Context desde toda la aplicación
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <GuardadosProvider>
        <App />
      </GuardadosProvider>
    </HashRouter>
  </StrictMode>,
)


// Registra el service worker (public/sw.js): con él, la app abre sin conexión.
// Solo en la app publicada (npm run build).
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js')
}