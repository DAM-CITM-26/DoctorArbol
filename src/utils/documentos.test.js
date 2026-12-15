import { describe, it, expect } from 'vitest'
import { filtrarPorEstado } from './documentos.js'

describe('Filtrar documentos por estado - Adrián', () => {
  const hoy = '2026-12-15'

  const documentos = [
    { id: 1, caduca: '2026-12-20' },
    { id: 2, caduca: '2026-12-10' },
    { id: 3, caduca: '2027-03-01' },
    { id: 4, caduca: '2027-01-14' }
  ]

  it('muestra los documentos próximos a caducar', () => {
    const resultado = filtrarPorEstado(documentos, 'Por caducar', hoy)

    expect(resultado.map((doc) => doc.id)).toEqual([1, 4])
  })

  it('muestra todos los documentos si el filtro es Todos', () => {
    const resultado = filtrarPorEstado(documentos, 'Todos', hoy)

    expect(resultado).toEqual(documentos)
  })

  it('devuelve una lista vacía si no hay documentos válidos en el filtro', () => {
    const resultado = filtrarPorEstado(documentos, 'Válido', hoy)

    expect(resultado.map((doc) => doc.id)).toEqual([3])
  })
})