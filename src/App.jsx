import { useState, useEffect } from 'react'
import Header from './components/organisms/Header.jsx'
import Footer from './components/organisms/Footer.jsx'
import Inicio from './components/pages/Inicio.jsx'
import Catalogo from './components/pages/Catalogo.jsx'
import Contacto from './components/pages/Contacto.jsx'
import Carrito from './components/pages/Carrito.jsx'
import Login from './components/pages/Login.jsx'
import Registro from './components/pages/Registro.jsx'
import MisPedidos from './components/pages/MisPedidos.jsx'
import Ordenes from './components/pages/Ordenes.jsx'
import Admin from './components/pages/Admin.jsx'
import { agregarAlCarrito, quitarDelCarrito, contarProductos } from './scripts/carrito.js'
import { obtenerServicios, renovarToken } from './scripts/api.js'
import { leerSesion, guardarSesion, borrarSesion, esAdmin, esVendedor, puedeVerTodosLosPedidos } from './scripts/sesion.js'

function App() {
  const [sesion, setSesion] = useState(leerSesion) // al recargar, la sesion se lee de localStorage
  const [pagina, setPagina] = useState(() => (esVendedor(leerSesion()) ? 'ordenes' : 'inicio'))
  const [carrito, setCarrito] = useState([])
  const [servicios, setServicios] = useState([])
  const [errorServicios, setErrorServicios] = useState('')

  function cargarServicios() {
    obtenerServicios()
      .then((lista) => {
        setServicios(lista)
        setErrorServicios('')
      })
      .catch((err) => setErrorServicios(err.message))
  }

  // Al abrir la app: cargar los servicios desde la API
  useEffect(() => {
    cargarServicios()
  }, [])

  // Al abrir la app con una sesion guardada: pedir un token nuevo.
  // Si el token ya no sirve (401), se cierra la sesion.
  useEffect(() => {
    const guardada = leerSesion()
    if (guardada) {
      renovarToken()
        .then((datos) => {
          guardarSesion(datos)
          setSesion(datos)
        })
        .catch((err) => {
          if (err.status === 401) {
            borrarSesion()
            setSesion(null)
            setPagina('inicio')
          }
        })
    }
  }, [])

  // Si una peticion autenticada recibe 401, api.js limpia localStorage y notifica a la app.
  useEffect(() => {
    function alExpirar() {
      setSesion(null)
      setPagina('inicio')
    }
    window.addEventListener('sesion-expirada', alExpirar)
    return () => window.removeEventListener('sesion-expirada', alExpirar)
  }, [])

  function agregar(servicio) {
    setCarrito(agregarAlCarrito(carrito, servicio))
  }

  function quitar(id) {
    setCarrito(quitarDelCarrito(carrito, id))
  }

  function entrar(datos) {
    guardarSesion(datos)
    setSesion(datos)
    setPagina(esVendedor(datos) ? 'ordenes' : 'inicio')
  }

  function cerrarSesion() {
    borrarSesion()
    setSesion(null)
    setPagina('inicio')
  }

  const vendedorActivo = esVendedor(sesion)

  const restringido = (
    <div className="form-box">
      <h2>Acceso restringido</h2>
      <p>No tienes permisos para ver esta sección.</p>
    </div>
  )

  return (
    <>
      <Header
        setPagina={setPagina}
        cantidad={contarProductos(carrito)}
        sesion={sesion}
        cerrarSesion={cerrarSesion}
      />
      <main className="container py-4">
        {pagina === 'inicio' && (
          !vendedorActivo
            ? <Inicio servicios={servicios} errorServicios={errorServicios} agregar={agregar} setPagina={setPagina} />
            : restringido
        )}
        {pagina === 'catalogo' && (
          <Catalogo
            servicios={servicios}
            errorServicios={errorServicios}
            agregar={agregar}
            puedeComprar={!vendedorActivo}
          />
        )}
        {pagina === 'contacto' && (!vendedorActivo ? <Contacto /> : restringido)}
        {pagina === 'carrito' && (
          !vendedorActivo ? (
            <Carrito
              carrito={carrito}
              quitar={quitar}
              vaciar={() => setCarrito([])}
              sesion={sesion}
              setPagina={setPagina}
            />
          ) : restringido
        )}
        {pagina === 'login' && <Login onLogin={entrar} />}
        {pagina === 'registro' && <Registro onLogin={entrar} />}
        {pagina === 'pedidos' && (sesion && !vendedorActivo ? <MisPedidos /> : restringido)}
        {pagina === 'ordenes' && (puedeVerTodosLosPedidos(sesion) ? <Ordenes /> : restringido)}
        {pagina === 'admin' && (esAdmin(sesion) ? <Admin servicios={servicios} recargar={cargarServicios} /> : restringido)}
      </main>
      <Footer />
    </>
  )
}

export default App
