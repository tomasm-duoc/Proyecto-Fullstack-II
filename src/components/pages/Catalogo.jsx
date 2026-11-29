import { useState } from 'react'
import ListaServicios from '../organisms/ListaServicios.jsx'
import Boton from '../atoms/Boton.jsx'
import { obtenerServicio } from '../../scripts/api.js'
import { formatearPrecio } from '../../scripts/carrito.js'

function Catalogo({ servicios, errorServicios, agregar, puedeComprar = true }) {
  const [detalle, setDetalle] = useState(null)
  const [errorDetalle, setErrorDetalle] = useState('')
  const [cargandoDetalle, setCargandoDetalle] = useState(false)

  async function verDetalle(id) {
    setErrorDetalle('')
    setCargandoDetalle(true)
    try {
      const dato = await obtenerServicio(id)
      setDetalle(dato)
    } catch (err) {
      setErrorDetalle(err.message)
      setDetalle(null)
    } finally {
      setCargandoDetalle(false)
    }
  }

  return (
    <>
      <h2>Catálogo de Servicios</h2>
      <br />

      {errorServicios && <p className="error">{errorServicios}</p>}
      {cargandoDetalle && <p>Cargando detalle...</p>}
      {errorDetalle && <p className="error">{errorDetalle}</p>}

      {detalle && (
        <section className="detalle-box">
          <div className="detalle-header">
            <h3>{detalle.nombre}</h3>
            <Boton texto="Cerrar" clase="btn-quitar" onClick={() => setDetalle(null)} />
          </div>
          {detalle.img ? (
            <img className="detalle-img" src={detalle.img} alt={detalle.nombre} />
          ) : (
            <div className="sin-imagen">Sin imagen</div>
          )}
          <p className="detalle-meta">
            <strong>Precio:</strong> {formatearPrecio(detalle.precio)}
            {detalle.destacado ? ' · Servicio destacado' : ''}
          </p>
          <p>{detalle.descripcion || 'Sin descripción registrada.'}</p>
          {puedeComprar && (
            <Boton texto="Añadir al Carrito" onClick={() => agregar(detalle)} />
          )}
        </section>
      )}

      <ListaServicios
        servicios={servicios}
        agregar={agregar}
        onVerDetalle={verDetalle}
        puedeComprar={puedeComprar}
      />
    </>
  )
}

export default Catalogo
