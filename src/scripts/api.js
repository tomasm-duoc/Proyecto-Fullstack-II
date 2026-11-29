// Todas las llamadas a los 3 microservicios REST estan centralizadas aqui.
import { borrarSesion, leerSesion } from './sesion.js'

const AUTH_URL = (import.meta.env.VITE_AUTH_API_URL || 'http://localhost:8081/api/v1').replace(/\/+$/, '')
const SERVICIOS_URL = (import.meta.env.VITE_SERVICIOS_API_URL || 'http://localhost:8082/api/v1').replace(/\/+$/, '')
const PEDIDOS_URL = (import.meta.env.VITE_PEDIDOS_API_URL || 'http://localhost:8083/api/v1').replace(/\/+$/, '')

async function llamar(baseUrl, ruta, opciones = {}) {
  const sesion = leerSesion()
  const esAuthPublico = ruta === '/auth/login' || ruta === '/auth/registro'
  const envioToken = Boolean(sesion && sesion.token && !esAuthPublico)

  const headers = { 'Content-Type': 'application/json', ...(opciones.headers || {}) }
  if (envioToken) {
    headers.Authorization = 'Bearer ' + sesion.token
  }

  let respuesta
  try {
    respuesta = await fetch(baseUrl + ruta, { ...opciones, headers })
  } catch {
    throw new Error('No se pudo conectar con el servidor')
  }

  let datos = null
  const texto = await respuesta.text()
  if (texto) {
    try {
      datos = JSON.parse(texto)
    } catch {
      datos = null
    }
  }

  if (!respuesta.ok) {
    if (respuesta.status === 401 && envioToken) {
      borrarSesion()
      window.dispatchEvent(new Event('sesion-expirada'))
    }

    const mensajesPorDefecto = {
      400: 'Datos inválidos. Revisa los campos ingresados.',
      401: 'Tu sesión expiró o no estás autenticado. Inicia sesión nuevamente.',
      403: 'No tienes permisos para esta acción.',
      404: 'El recurso solicitado no existe.',
      409: 'Conflicto: el recurso ya existe o tiene registros asociados.',
      503: 'El microservicio solicitado no está disponible en este momento.',
    }

    const mensaje = (datos && datos.message) || mensajesPorDefecto[respuesta.status] || ('Error ' + respuesta.status)
    const error = new Error(mensaje)
    error.status = respuesta.status
    error.data = datos
    throw error
  }

  return datos
}

// Microservicio de Usuarios (8081)
export function iniciarSesion(correo, password) {
  return llamar(AUTH_URL, '/auth/login', { method: 'POST', body: JSON.stringify({ correo, password }) })
}

export function registrarse(nombre, correo, password) {
  return llamar(AUTH_URL, '/auth/registro', { method: 'POST', body: JSON.stringify({ nombre, correo, password }) })
}

export function renovarToken() {
  return llamar(AUTH_URL, '/auth/refresh', { method: 'POST' })
}

// Microservicio de Servicios (8082)
export function obtenerServicios() {
  return llamar(SERVICIOS_URL, '/servicios')
}

export function obtenerServicio(id) {
  return llamar(SERVICIOS_URL, '/servicios/' + id)
}

export function crearServicio(datos) {
  return llamar(SERVICIOS_URL, '/servicios', { method: 'POST', body: JSON.stringify(datos) })
}

export function actualizarServicio(id, datos) {
  return llamar(SERVICIOS_URL, '/servicios/' + id, { method: 'PUT', body: JSON.stringify(datos) })
}

export function eliminarServicio(id) {
  return llamar(SERVICIOS_URL, '/servicios/' + id, { method: 'DELETE' })
}

// Microservicio de Pedidos (8083)
export function crearPedido(items) {
  return llamar(PEDIDOS_URL, '/pedidos', { method: 'POST', body: JSON.stringify({ items }) })
}

export function misPedidos() {
  return llamar(PEDIDOS_URL, '/pedidos/mios')
}

export function todosLosPedidos() {
  return llamar(PEDIDOS_URL, '/pedidos')
}

export function obtenerPedido(id) {
  return llamar(PEDIDOS_URL, '/pedidos/' + id)
}
