import { useState, useEffect } from 'react'
import ListaPedidos from '../organisms/ListaPedidos.jsx'
import Boton from '../atoms/Boton.jsx'
import { misPedidos, obtenerPedido } from '../../scripts/api.js'
import { formatearPrecio } from '../../scripts/carrito.js'

function MisPedidos() {
  const [pedidos, setPedidos] = useState([])
  const [detalle, setDetalle] = useState(null)
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(true)

  // Al abrir la pagina se piden los pedidos del usuario a ms-pedidos
  useEffect(() => {
    misPedidos()
      .then(setPedidos)
      .catch((err) => setError(err.message))
      .finally(() => setCargando(false))
  }, [])

  async function verDetalle(id) {
    setError('')
    try {
      const dato = await obtenerPedido(id)
      setDetalle(dato)
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="carrito-box">
      <h2>Mis pedidos</h2>
      <br />
      {cargando && <p>Cargando...</p>}
      {error && <p className="error">{error}</p>}

      {detalle && (
        <section className="detalle-box">
          <div className="detalle-header">
            <h3>Detalle Pedido #{detalle.id}</h3>
            <Boton texto="Cerrar" clase="btn-quitar" onClick={() => setDetalle(null)} />
          </div>
          <p className="pedido-fecha">{new Date(detalle.fecha).toLocaleString('es-CL')}</p>
          {detalle.items.map((it, i) => (
            <div className="pedido-linea" key={i}>
              <span>{it.nombre} ({formatearPrecio(it.precioUnitario)} × {it.cantidad})</span>
              <span>{formatearPrecio(it.subtotal)}</span>
            </div>
          ))}
          <div className="pedido-total">
            <span>Total</span>
            <strong>{formatearPrecio(detalle.total)}</strong>
          </div>
        </section>
      )}

      {!cargando && !error && <ListaPedidos pedidos={pedidos} onVerDetalle={verDetalle} />}
    </div>
  )
}

export default MisPedidos
