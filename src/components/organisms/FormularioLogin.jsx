import { useState } from 'react'
import CampoFormulario from '../molecules/CampoFormulario.jsx'
import Input from '../atoms/Input.jsx'
import Boton from '../atoms/Boton.jsx'
import { dominiosPermitidos, esCorreoValido, esPasswordValida } from '../../scripts/validaciones.js'
import { iniciarSesion } from '../../scripts/api.js'

function FormularioLogin({ onLogin }) {
  const [email, setEmail] = useState('')
  const [pass, setPass] = useState('')
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(false)

  async function ingresar(e) {
    e.preventDefault()
    setError('')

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
      const datos = await iniciarSesion(email.trim().toLowerCase(), pass)
      onLogin(datos)
    } catch (err) {
      setError(err.message)
      setCargando(false)
    }
  }

  return (
    <div className="form-box">
      <h2>Iniciar Sesión</h2>
      <br />
      <form onSubmit={ingresar} noValidate>
        <CampoFormulario etiqueta="Correo Electrónico:" id="email-login">
          <Input
            tipo="email"
            id="email-login"
            valor={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            placeholder="nombre@duoc.cl"
            maxLength={100}
          />
        </CampoFormulario>
        <CampoFormulario etiqueta="Contraseña:" id="pass-login">
          <Input
            tipo="password"
            id="pass-login"
            valor={pass}
            onChange={(e) => setPass(e.target.value)}
            autoComplete="current-password"
            placeholder="Entre 4 y 10 caracteres"
            maxLength={10}
          />
        </CampoFormulario>
        <Boton texto={cargando ? 'Ingresando...' : 'Ingresar'} tipo="submit" />
      </form>

      {error && <p className="error">{error}</p>}
    </div>
  )
}

export default FormularioLogin
