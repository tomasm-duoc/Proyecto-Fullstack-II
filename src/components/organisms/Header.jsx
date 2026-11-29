import { esAdmin, esVendedor, puedeVerTodosLosPedidos } from '../../scripts/sesion.js'

function Header({ setPagina, cantidad, sesion, cerrarSesion }) {
  function ir(e, pagina) {
    e.preventDefault()
    setPagina(pagina)
  }

  function salir(e) {
    e.preventDefault()
    cerrarSesion()
  }

  // Vista restringida para VENDEDOR: solo catalogo (lista/detalle) y ordenes (lista/detalle)
  if (esVendedor(sesion)) {
    return (
      <header className="d-flex flex-wrap justify-content-between align-items-center">
        <h1 className="mb-0">Restaurasiempre</h1>
        <nav>
          <ul className="nav-links d-flex flex-wrap gap-3 list-unstyled mb-0">
            <li><a href="#" onClick={(e) => ir(e, 'catalogo')}>Catálogo</a></li>
            <li><a href="#" onClick={(e) => ir(e, 'ordenes')}>Órdenes</a></li>
            <li><a href="#" onClick={salir}>Salir ({sesion.nombre})</a></li>
          </ul>
        </nav>
      </header>
    )
  }

  return (
    <header className="d-flex flex-wrap justify-content-between align-items-center">
      <h1 className="mb-0">Restaurasiempre</h1>
      <nav>
        <ul className="nav-links d-flex flex-wrap gap-3 list-unstyled mb-0">
          <li><a href="#" onClick={(e) => ir(e, 'inicio')}>Inicio</a></li>
          <li><a href="#" onClick={(e) => ir(e, 'catalogo')}>Catálogo</a></li>
          <li><a href="#" onClick={(e) => ir(e, 'contacto')}>Contacto</a></li>
          <li><a href="#" onClick={(e) => ir(e, 'carrito')}>Carrito ({cantidad})</a></li>
          {sesion && <li><a href="#" onClick={(e) => ir(e, 'pedidos')}>Mis pedidos</a></li>}
          {puedeVerTodosLosPedidos(sesion) && (
            <li><a href="#" onClick={(e) => ir(e, 'ordenes')}>Órdenes</a></li>
          )}
          {esAdmin(sesion) && (
            <li><a href="#" onClick={(e) => ir(e, 'admin')}>Administración</a></li>
          )}
          {!sesion && <li><a href="#" onClick={(e) => ir(e, 'registro')}>Registrarse</a></li>}
          {!sesion && <li><a href="#" onClick={(e) => ir(e, 'login')}>Iniciar Sesión</a></li>}
          {sesion && <li><a href="#" onClick={salir}>Salir ({sesion.nombre})</a></li>}
        </ul>
      </nav>
    </header>
  )
}

export default Header
