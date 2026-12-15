import { describe, it, expect } from 'vitest'
import { diasHasta, estadoDocumento } from './documentos.js'

// Comprobamos el cálculo de días entre dos fechas
describe('diasHasta - Joel', () => {

  it('devuelve los días positivos para una fecha futura', () => {
    expect(diasHasta('2026-12-25', '2026-12-15')).toBe(10)
  })

  it('devuelve los días negativos para una fecha pasada', () => {
    expect(diasHasta('2026-12-10', '2026-12-15')).toBe(-5)
  })

  it('devuelve cero cuando las fechas coinciden', () => {
    expect(diasHasta('2026-12-15', '2026-12-15')).toBe(0)
  })

  it('calcula correctamente los días entre dos años', () => {
    expect(diasHasta('2027-01-01', '2026-12-31')).toBe(1)
  })

})

// Comprobamos los estados de los documentos según su caducidad
describe('estadoDocumento - Joel', () => {
  const hoy = '2026-12-15'

  it('devuelve Caducado si la fecha de caducidad ya ha pasado', () => {
    const documento = { caduca: '2026-12-14' }

    expect(estadoDocumento(documento, hoy)).toBe('Caducado')
  })

  it('devuelve Por caducar si el documento caduca hoy', () => {
    const documento = { caduca: '2026-12-15' }

    expect(estadoDocumento(documento, hoy)).toBe('Por caducar')
  })

  it('devuelve Por caducar si faltan 15 días', () => {
    const documento = { caduca: '2026-12-30' }

    expect(estadoDocumento(documento, hoy)).toBe('Por caducar')
  })

  it('devuelve Por caducar si faltan exactamente 30 días', () => {
    const documento = { caduca: '2027-01-14' }

    expect(estadoDocumento(documento, hoy)).toBe('Por caducar')
  })

  it('devuelve Válido si faltan 31 días', () => {
    const documento = { caduca: '2027-01-15' }

    expect(estadoDocumento(documento, hoy)).toBe('Válido')
  
    it('devuelve Sin verificar cuando falta la fecha de caducidad', () => {
        expect(estadoDocumento({ caduca: null }, '2026-12-15'))
            .toBe('Sin verificar')})
    })
})

