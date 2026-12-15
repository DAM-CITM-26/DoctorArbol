import { describe, it, expect } from 'vitest'
import { trabajadorPorId } from './documentos.js'

// Comprobamos la búsqueda de un trabajador por su id
describe('trabajadorPorId - Santiago', () => {
  const trabajadores = [
    { id: 1, nombre: 'Marta' },
    { id: 2, nombre: 'Pau' },
  ]

  it('devuelve el trabajador cuando el id existe', () => {
    expect(trabajadorPorId(2, trabajadores)).toEqual({ id: 2, nombre: 'Pau' })
  })

  it('devuelve undefined cuando el id no existe', () => {
    expect(trabajadorPorId(99, trabajadores)).toBeUndefined()
  })

  it('devuelve undefined si la lista está vacía', () => {
    expect(trabajadorPorId(1, [])).toBeUndefined()
  })

  it('no encuentra el trabajador si el id llega como texto', () => {
    expect(trabajadorPorId('1', trabajadores)).toBeUndefined()
  })
})