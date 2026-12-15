import { useState, useEffect } from 'react'

import {
    obtenerTrabajadores,
    obtenerDocumentos,
    obtenerProyectos
} from '../data/api.js'

import { hoyLocal } from '../utils/fechas.js' 
// Custom hook que centraliza la carga y gestión de los datos de la aplicación.
export function useDatos(necesitaDatos = true) {
     // Estados que almacenan los datos adaptados de la API.
    const [trabajadores, setTrabajadores] = useState([])
    const [documentos, setDocumentos] = useState([])
    const [proyectos, setProyectos] = useState([])
     // Estados para gestionar la carga, los errores y los reintentos.
    const [cargando, setCargando] = useState(true)
    const [error, setError] = useState(null)
    const [intento, setIntento] = useState(0)

// Carga los datos al montar el componente y cuando cambia intento.
useEffect(() => {
     // Si la ruta no necesita datos, no realizamos peticiones.
    if (!necesitaDatos) return
    // Permite ignorar respuestas de efectos que ya no están activos.
    let cancelado = false
    async function cargar() {
        // Iniciamos la carga y eliminamos posibles errores anteriores.
        setCargando(true)
        setError(null)

        try {
            // Realizamos las tres peticiones en paralelo y esperamos
            // a que todas terminen correctamente.
          const [listaTrabajadores, listaDocumentos, listaProyectos] =
                await Promise.all([
                    obtenerTrabajadores(),
                    obtenerDocumentos(),
                    obtenerProyectos()
                ])
        // Guardamos los datos únicamente si el efecto sigue activo.
        if(!cancelado) {
            setTrabajadores(listaTrabajadores)
            setDocumentos(listaDocumentos)
            setProyectos(listaProyectos)
        }

        } catch (e) {
            // Guardamos el mensaje de error para mostrarlo en la interfaz.
            if (!cancelado){
                setError(e.message)
            }

        } finally {
            // Finalizamos la carga tanto si funciona como si falla.
            if (!cancelado){
                setCargando(false)
            }
        }
    }

    cargar()
    // Cleanup: invalida el efecto anterior al desmontar el componente
    // o antes de volver a ejecutarlo por un cambio de dependencia.
    return () => {
        cancelado = true

    }

}, [intento, necesitaDatos])
// Incrementa intento para provocar una nueva ejecución del efecto.
function reintentar() {
    setIntento(prev => prev + 1)
}
// Obtenemos la fecha local para calcular la caducidad de los documentos.
const hoy = hoyLocal()
// Exponemos los datos y funciones que necesitan los componentes.
return {
    trabajadores,
    documentos,
    proyectos,
    cargando: necesitaDatos ? cargando : false,
    error: necesitaDatos ? error : null,
    reintentar,
    hoy
}
}