// Todas las llamadas al backend estan aqui.
import { leerSesion } from './sesion.js'

const BASE_URL = 'http://localhost:8080/api'

async function llamar(ruta, opciones = {}) {
  const sesion = leerSesion()
  const headers = { 'Content-Type': 'application/json' }
  if (sesion) {
    headers.Authorization = 'Bearer ' + sesion.token
  }

  let respuesta
  try {
    respuesta = await fetch(BASE_URL + ruta, { ...opciones, headers })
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
    let mensaje = 'Error ' + respuesta.status
    if (datos && datos.message) {
      mensaje = datos.message
    } else if (respuesta.status === 401) {
      mensaje = 'Tu sesión expiró. Cierra sesión e inicia nuevamente.'
    } else if (respuesta.status === 403) {
      mensaje = 'No tienes permisos para esta acción'
    }
    const error = new Error(mensaje)
    error.status = respuesta.status
    throw error
  }

  return datos
}

// Servicios
export function obtenerServicios() {
  return llamar('/servicios')
}

export function crearServicio(datos) {
  return llamar('/servicios', { method: 'POST', body: JSON.stringify(datos) })
}

export function actualizarServicio(id, datos) {
  return llamar('/servicios/' + id, { method: 'PUT', body: JSON.stringify(datos) })
}

export function eliminarServicio(id) {
  return llamar('/servicios/' + id, { method: 'DELETE' })
}

// Autenticacion
export function iniciarSesion(correo, password) {
  return llamar('/auth/login', { method: 'POST', body: JSON.stringify({ correo, password }) })
}

export function registrarse(nombre, correo, password) {
  return llamar('/auth/registro', { method: 'POST', body: JSON.stringify({ nombre, correo, password }) })
}

export function renovarToken() {
  return llamar('/auth/refresh', { method: 'POST' })
}

// Pedidos
export function crearPedido(items) {
  return llamar('/pedidos', { method: 'POST', body: JSON.stringify({ items }) })
}

export function misPedidos() {
  return llamar('/pedidos/mios')
}
