import { describe, it, expect } from 'vitest'
import { proyectoEnRegla } from './proyectos.js'

describe('proyectoEnRegla', () => {
  const hoy = '2026-12-14'
  const proyecto = {
    id: 1,
    nombre: 'Proyecto de prueba',
    cliente: 'Cliente de prueba',
    trabajadores: [1, 2],
  }

  it('devuelve false si un trabajador tiene un documento caducado', () => {
    const documentos = [
      { id: 1, trabajadorId: 1, caduca: '2027-06-01' },
      { id: 2, trabajadorId: 2, caduca: '2026-12-13' },
    ]

    expect(proyectoEnRegla(proyecto, documentos, hoy)).toBe(false)
  })

  it('devuelve true con documentos válidos y por caducar', () => {
    const documentos = [
      { id: 1, trabajadorId: 1, caduca: '2027-06-01' },
      { id: 2, trabajadorId: 2, caduca: '2026-12-20' },
    ]

    expect(proyectoEnRegla(proyecto, documentos, hoy)).toBe(true)
  })

  it('ignora documentos caducados de trabajadores ajenos al proyecto', () => {
    const documentos = [
      { id: 1, trabajadorId: 1, caduca: '2027-06-01' },
      { id: 2, trabajadorId: 3, caduca: '2026-12-01' },
    ]

    expect(proyectoEnRegla(proyecto, documentos, hoy)).toBe(true)
  })

  it('devuelve true cuando no hay documentos, siguiendo la referencia', () => {
    expect(proyectoEnRegla(proyecto, [], hoy)).toBe(true)
  })

  it('no considera caducado un documento que caduca hoy', () => {
    const documentos = [
      { id: 1, trabajadorId: 1, caduca: hoy },
    ]

    expect(proyectoEnRegla(proyecto, documentos, hoy)).toBe(true)
  })
})