import { formatearPrecio } from '../../scripts/carrito.js'

function ListaPedidos({ pedidos }) {
  if (pedidos.length === 0) {
    return <p>Aún no tienes pedidos.</p>
  }

  return (
    <div>
      {pedidos.map((p) => (
        <div className="pedido-box" key={p.id}>
          <h3>Pedido #{p.id}</h3>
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
