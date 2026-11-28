import { useState, useEffect } from 'react'
import ListaPedidos from '../organisms/ListaPedidos.jsx'
import { misPedidos } from '../../scripts/api.js'

function MisPedidos() {
  const [pedidos, setPedidos] = useState([])
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(true)

  // Al abrir la pagina se piden los pedidos del usuario a la API
  useEffect(() => {
    misPedidos()
      .then(setPedidos)
      .catch((err) => setError(err.message))
      .finally(() => setCargando(false))
  }, [])

  return (
    <div className="carrito-box">
      <h2>Mis pedidos</h2>
      <br />
      {cargando && <p>Cargando...</p>}
      {error && <p className="error">{error}</p>}
      {!cargando && !error && <ListaPedidos pedidos={pedidos} />}
    </div>
  )
}

export default MisPedidos
