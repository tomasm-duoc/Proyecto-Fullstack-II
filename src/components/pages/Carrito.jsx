import { useState } from 'react'
import ListaCarrito from '../organisms/ListaCarrito.jsx'
import Boton from '../atoms/Boton.jsx'
import { crearPedido } from '../../scripts/api.js'
import { formatearPrecio } from '../../scripts/carrito.js'

function Carrito({ carrito, quitar, vaciar, sesion, setPagina }) {
  const [mensaje, setMensaje] = useState('')
  const [error, setError] = useState('')

  async function confirmar() {
    setMensaje('')
    setError('')
    try {
      const items = carrito.map((item) => ({ servicioId: item.id, cantidad: item.cantidad }))
      const pedido = await crearPedido(items)
      vaciar()
      setMensaje('Pedido #' + pedido.id + ' registrado. Total: ' + formatearPrecio(pedido.total))
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <>
      <ListaCarrito carrito={carrito} quitar={quitar} />

      {carrito.length > 0 && sesion && (
        <div className="centrado">
          <Boton texto="Confirmar pedido" onClick={confirmar} />
        </div>
      )}

      {carrito.length > 0 && !sesion && (
        <div className="centrado">
          <p>Inicia sesión para confirmar tu pedido.</p>
          <Boton texto="Iniciar sesión" onClick={() => setPagina('login')} />
        </div>
      )}

      {mensaje && <p className="exito centrado">{mensaje}</p>}
      {error && <p className="error centrado">{error}</p>}
    </>
  )
}

export default Carrito
