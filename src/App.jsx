import { Routes, Route, useLocation } from 'react-router'
import Layout from './components/Layout.jsx'
import Inicio from './pages/Inicio.jsx'
import Proyectos from './pages/Proyectos.jsx'
import Documento from './pages/Documento.jsx'
import NoEncontrado from './pages/NoEncontrado.jsx'
import MisDocumentos from './pages/MisDocumentos.jsx'
import { useDatos } from './hooks/useDatos.js'
import { useContext } from 'react'
import { GuardadosContext } from './context/guardados-context.js'

function App() {
   // Comprobamos si la ruta actual necesita datos de la API
  const { pathname } = useLocation()

  const necesitaDatos =
    pathname === '/' ||
    pathname === '/proyectos' ||
    pathname === '/misdocs' ||
    pathname.startsWith('/documento/')
  const {
    documentos,
    trabajadores,
    proyectos,
    hoy,
    cargando,
    error,
    reintentar,
  } = useDatos(necesitaDatos)

 

  
 
  // Recuperamos los proyectos locales y la función de creación
  const { proyectosGuardados, crearProyecto } = useContext(GuardadosContext)

  // Combinamos los proyectos de la API con los creados por el usuario
  const todosLosProyectos = [
    ...proyectos,
    ...proyectosGuardados
  ]

  return (
    <Routes>
      <Route
        element={
          <Layout
            cargando={cargando}
            error={error}
            reintentar={reintentar}
          />
        }
      >
        <Route
          index
          element={
            <Inicio
              documentos={documentos}
              trabajadores={trabajadores}
              hoy={hoy}
            />
          }
        />

        <Route
          path="documento/:id"
          element={
            <Documento
              documentos={documentos}
              trabajadores={trabajadores}
              proyectos={todosLosProyectos}
              hoy={hoy}
              cargando={cargando}
            />
          }
        />

        <Route
          path="proyectos"
          element={
            <Proyectos
              proyectos={todosLosProyectos}
              documentos={documentos}
              trabajadores={trabajadores}
              hoy={hoy}
              onCrearProyecto={crearProyecto}
            />
          }
        />

        <Route
          path="misdocs"
          element={
            <MisDocumentos
              documentos={documentos}
              trabajadores={trabajadores}
              hoy={hoy}
            />}
        />

        <Route path="*" element={<NoEncontrado />} />
      </Route>
    </Routes>
  )
}

export default App