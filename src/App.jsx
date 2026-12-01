import { Routes, Route } from 'react-router'
import Layout from './components/Layout.jsx'
import Vacio from './components/Vacio.jsx'
import Inicio from './pages/Inicio.jsx'
import Proyectos from './pages/Proyectos.jsx'
import NoEncontrado from './pages/NoEncontrado.jsx'
import { useDatos } from './hooks/useDatos.js'

function App() {
   const { documentos, trabajadores, proyectos, hoy } = useDatos()
   
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Inicio documentos={documentos} trabajadores={trabajadores} hoy={hoy} />} />
        <Route path="proyectos" element={<Proyectos proyectos={proyectos} documentos={documentos} hoy={hoy} />} />
        <Route path="misdocs" element={<Vacio icono="👷" texto="Mis documentos llegará en el Sprint 3" />} />
        <Route path="*" element={<NoEncontrado />} />
      </Route>
    </Routes>
  )
}

export default App