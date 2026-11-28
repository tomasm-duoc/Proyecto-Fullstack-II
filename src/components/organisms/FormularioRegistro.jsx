import { useState } from 'react'
import CampoFormulario from '../molecules/CampoFormulario.jsx'
import Input from '../atoms/Input.jsx'
import Boton from '../atoms/Boton.jsx'
import { dominiosPermitidos, esCorreoValido, esPasswordValida, tieneLargo } from '../../scripts/validaciones.js'
import { registrarse } from '../../scripts/api.js'

function FormularioRegistro({ onLogin }) {
  const [nombre, setNombre] = useState('')
  const [email, setEmail] = useState('')
  const [pass, setPass] = useState('')
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(false)

  async function registrar(e) {
    e.preventDefault()
    setError('')

    if (!tieneLargo(nombre, 2, 100)) {
      setError('El nombre debe tener entre 2 y 100 caracteres')
      return
    }

    if (!esCorreoValido(email)) {
      const lista = dominiosPermitidos.map((d) => '@' + d).join(', ')
      setError('El correo debe terminar en: ' + lista)
      return
    }

    if (!esPasswordValida(pass)) {
      setError('La contraseña debe tener entre 4 y 10 caracteres')
      return
    }

    setCargando(true)
    try {
      const datos = await registrarse(nombre.trim(), email.trim().toLowerCase(), pass)
      onLogin(datos)
    } catch (err) {
      setError(err.message)
      setCargando(false)
    }
  }

  return (
    <div className="form-box">
      <h2>Crear cuenta</h2>
      <br />
      <form onSubmit={registrar} noValidate>
        <CampoFormulario etiqueta="Nombre:" id="nombre-registro">
          <Input
            id="nombre-registro"
            valor={nombre}
            onChange={(e) => setNombre(e.target.value)}
            autoComplete="name"
            placeholder="Tu nombre"
            maxLength={100}
          />
        </CampoFormulario>
        <CampoFormulario etiqueta="Correo Electrónico:" id="email-registro">
          <Input
            tipo="email"
            id="email-registro"
            valor={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            placeholder="nombre@duoc.cl"
            maxLength={100}
          />
        </CampoFormulario>
        <CampoFormulario etiqueta="Contraseña:" id="pass-registro">
          <Input
            tipo="password"
            id="pass-registro"
            valor={pass}
            onChange={(e) => setPass(e.target.value)}
            autoComplete="new-password"
            placeholder="Entre 4 y 10 caracteres"
            maxLength={10}
          />
        </CampoFormulario>
        <Boton texto={cargando ? 'Creando...' : 'Registrarme'} tipo="submit" />
      </form>

      {error && <p className="error">{error}</p>}
    </div>
  )
}

export default FormularioRegistro
