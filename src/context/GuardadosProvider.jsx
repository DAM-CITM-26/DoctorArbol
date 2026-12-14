import {useState, useEffect} from "react";
import {GuardadosContext} from "./guardados-context.js";


// Recuperamos los proyectos almacenados en localStorage
function recuperarProyectos() {
  try {
    const datos = localStorage.getItem('doctor-arbol-proyectos')
    
    // Si no hay datos guardados, empezamos con un array vacío
    if (!datos) {
      return []
    }

    // Convertimos el texto JSON en datos de JavaScript
    const proyectos = JSON.parse(datos)

    // Comprobamos que los datos recuperados sean un array
    return Array.isArray(proyectos) ? proyectos : []

  } catch {
    // Si los datos no se pueden recuperar, devolvemos un array vacío
    return []
  }
}

export default function GuardadosProvider({children}) {
  // Inicializamos el estado con los proyectos guardados anteriormente
    const [proyectosGuardados, setProyectosGuardados] = useState(recuperarProyectos);
    
    // Sincronizamos localStorage cada vez que cambia el estado
    useEffect(() => {
    try {
        localStorage.setItem(
        'doctor-arbol-proyectos',
        JSON.stringify(proyectosGuardados)
    )
    } catch (error) {
        console.error('Error al guardar los proyectos:', error)
     }
    }, [proyectosGuardados])
  
    // Recibimos los datos del formulario y creamos un nuevo proyecto
    function crearProyecto({nombre, cliente, trabajadores}){
      const nuevoProyecto = {
         // El prefijo local evita coincidir con los IDs numéricos de la API  
          id:`local-${Date.now()}`,
          nombre,
          cliente,
          trabajadores,
      }
      // Añadimos el nuevo proyecto sin modificar el array anterior
      setProyectosGuardados(proyectosAnteriores => 
          [...proyectosAnteriores, 
          nuevoProyecto]);
    }

     // Compartimos los proyectos guardados y la función para crearlos
    return (
        <GuardadosContext.Provider value={{ proyectosGuardados, crearProyecto }}>
            {children}
        </GuardadosContext.Provider>
    );
}
