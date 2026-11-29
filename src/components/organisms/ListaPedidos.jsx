import Boton from '../atoms/Boton.jsx'
import { formatearPrecio } from '../../scripts/carrito.js'

function ListaPedidos({ pedidos, mostrarCliente = false, onVerDetalle }) {
  if (pedidos.length === 0) {
    return <p>No hay pedidos registrados.</p>
  }

  return (
    <div>
      {pedidos.map((p) => (
        <div className="pedido-box" key={p.id}>
          <div className="detalle-header">
            <h3>Pedido #{p.id}</h3>
            {onVerDetalle && (
              <Boton texto="Ver detalle" clase="btn-secundario" onClick={() => onVerDetalle(p.id)} />
            )}
          </div>
          {mostrarCliente && (
            <p className="pedido-fecha">
              Cliente: <strong>{p.cliente}</strong>
              {p.correoCliente ? ` (${p.correoCliente})` : ''}
            </p>
          )}
          <p className="pedido-fecha">{new Date(p.fecha).toLocaleString('es-CL')}</p>
          {p.items.map((it, i) => (
            <div className="pedido-linea" key={i}>
              <span>{it.nombre} × {it.cantidad}</span>
              <span>{formatearPrecio(it.subtotal)}</span>
            </div>
          ))}
          <div className="pedido-total">
            <span>Total</span>
            <strong>{formatearPrecio(p.total)}</strong>
          </div>
        </div>
      ))}
    </div>
  )
}

export default ListaPedidos
