import ListaServicios from '../organisms/ListaServicios.jsx'
import Boton from '../atoms/Boton.jsx'

function Inicio({ servicios, errorServicios, agregar, setPagina }) {
  const destacados = servicios.filter((s) => s.destacado)

  return (
    <>
      <section className="hero">
        <h2>Mantenimiento y Reparación de Electrónica</h2>
        <p>Servicio técnico para smartphones, laptops y consolas.</p>
      </section>

      <h3>Servicios Destacados</h3>
      <br />

      {errorServicios && <p className="error">{errorServicios}</p>}

      <ListaServicios servicios={destacados} agregar={agregar} />

      <div className="centrado">
        <Boton texto="Ver catálogo completo" onClick={() => setPagina('catalogo')} />
      </div>
    </>
  )
}

export default Inicio
