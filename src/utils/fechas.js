// Devuelve una fecha local con formato AAAA-MM-DD,
// evitando las diferencias horarias que produce toISOString().
export function hoyLocal(fecha = new Date()) {
    const ano = fecha.getFullYear()
    // Los meses empiezan en 0, por eso sumamos 1.
    const mes = (fecha.getMonth() + 1).toString().padStart(2, '0')
    const dia = fecha.getDate().toString().padStart(2, '0')

    return `${ano}-${mes}-${dia}`
}