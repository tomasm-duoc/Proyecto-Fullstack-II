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
      <header>
        <h1>Restaurasiempre</h1>
        <nav>
          <ul>
            <li><a href="#" onClick={(e) => ir(e, 'catalogo')}>Catálogo</a></li>
            <li><a href="#" onClick={(e) => ir(e, 'ordenes')}>Órdenes</a></li>
            <li><a href="#" onClick={salir}>Salir ({sesion.nombre})</a></li>
          </ul>
        </nav>
      </header>
    )
  }

  return (
    <header>
      <h1>Restaurasiempre</h1>
      <nav>
        <ul>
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
