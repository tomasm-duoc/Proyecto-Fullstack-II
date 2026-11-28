import ListaServicios from '../organisms/ListaServicios.jsx'

function Catalogo({ servicios, errorServicios, agregar }) {
  return (
    <>
      <h2>Catálogo de Servicios</h2>
      <br />

      {errorServicios && <p className="error">{errorServicios}</p>}

      <ListaServicios servicios={servicios} agregar={agregar} />
    </>
  )
}

export default Catalogo
