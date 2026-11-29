import TarjetaServicio from '../molecules/TarjetaServicio.jsx'

function ListaServicios({ servicios, agregar, onVerDetalle, puedeComprar = true }) {
  return (
    <section className="grid">
      {servicios.map((s) => (
        <TarjetaServicio
          key={s.id}
          nombre={s.nombre}
          precio={s.precio}
          img={s.img}
          alt={s.alt || s.nombre}
          puedeComprar={puedeComprar}
          onVerDetalle={onVerDetalle ? () => onVerDetalle(s.id) : undefined}
          onAgregar={() => agregar(s)}
        />
      ))}
    </section>
  )
}

export default ListaServicios
