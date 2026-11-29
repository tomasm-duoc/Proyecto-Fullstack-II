import Boton from '../atoms/Boton.jsx'

function TarjetaServicio({ nombre, precio, img, alt, onAgregar, onVerDetalle, puedeComprar = true }) {
  return (
    <article className="card">
      {img ? <img src={img} alt={alt} /> : <div className="sin-imagen">Sin imagen</div>}
      <h4>{nombre}</h4>
      <p>${precio.toLocaleString('es-CL')}</p>
      <div className="card-acciones">
        {onVerDetalle && (
          <Boton texto="Ver detalle" clase="btn-secundario" onClick={onVerDetalle} />
        )}
        {puedeComprar && onAgregar && (
          <Boton texto="Añadir al Carrito" clase="btn-agregar" onClick={onAgregar} />
        )}
      </div>
    </article>
  )
}

export default TarjetaServicio
