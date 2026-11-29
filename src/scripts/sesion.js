// Guarda la sesion en localStorage para que sobreviva a las recargas de pagina.
const CLAVE = 'sesion'

export function guardarSesion(datos) {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(datos))
  } catch {
    // si el navegador no permite guardar, la sesion dura hasta recargar
  }
}

export function leerSesion() {
  try {
    const texto = localStorage.getItem(CLAVE)
    return texto ? JSON.parse(texto) : null
  } catch {
    return null
  }
}

export function borrarSesion() {
  try {
    localStorage.removeItem(CLAVE)
  } catch {
    // nada que borrar
  }
}

export function esAdmin(sesion) {
  return !!sesion && sesion.rol === 'ADMIN'
}

export function esVendedor(sesion) {
  return !!sesion && sesion.rol === 'VENDEDOR'
}

export function puedeVerTodosLosPedidos(sesion) {
  return esAdmin(sesion) || esVendedor(sesion)
}
