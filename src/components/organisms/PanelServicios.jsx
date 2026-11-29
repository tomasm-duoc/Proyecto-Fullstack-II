import { useState } from 'react'
import CampoFormulario from '../molecules/CampoFormulario.jsx'
import Input from '../atoms/Input.jsx'
import Textarea from '../atoms/Textarea.jsx'
import Boton from '../atoms/Boton.jsx'
import { crearServicio, actualizarServicio, eliminarServicio } from '../../scripts/api.js'
import { formatearPrecio } from '../../scripts/carrito.js'

const VACIO = { nombre: '', descripcion: '', precio: '', img: '', destacado: false }

function PanelServicios({ servicios, recargar }) {
  const [form, setForm] = useState(VACIO)
  const [editandoId, setEditandoId] = useState(null)
  const [error, setError] = useState('')
  const [exito, setExito] = useState('')

  function cambiar(campo, valor) {
    setForm({ ...form, [campo]: valor })
  }

  function editar(servicio) {
    setEditandoId(servicio.id)
    setForm({
      nombre: servicio.nombre,
      descripcion: servicio.descripcion || '',
      precio: String(servicio.precio),
      img: servicio.img || '',
      destacado: servicio.destacado,
    })
    setError('')
    setExito('')
  }

  function cancelar() {
    setEditandoId(null)
    setForm(VACIO)
  }

  async function guardar(e) {
    e.preventDefault()
    setError('')
    setExito('')

    const datos = {
      nombre: form.nombre.trim(),
      descripcion: form.descripcion.trim(),
      precio: Number(form.precio),
      img: form.img.trim(),
      destacado: form.destacado,
    }

    if (datos.nombre.length < 2) {
      setError('El nombre debe tener al menos 2 caracteres')
      return
    }
    if (!(datos.precio > 0)) {
      setError('El precio debe ser mayor a 0')
      return
    }

    try {
      if (editandoId) {
        await actualizarServicio(editandoId, datos)
        setExito('Servicio actualizado')
      } else {
        await crearServicio(datos)
        setExito('Servicio creado')
      }
      cancelar()
      recargar()
    } catch (err) {
      setError(err.message)
    }
  }

  async function eliminar(id) {
    if (!window.confirm('¿Eliminar este servicio?')) {
      return
    }
    setError('')
    setExito('')
    try {
      await eliminarServicio(id)
      setExito('Servicio eliminado')
      recargar()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="admin-box">
      <h2>Administración de servicios</h2>
      <br />

      <form onSubmit={guardar} noValidate>
        <CampoFormulario etiqueta="Nombre:" id="admin-nombre">
          <Input id="admin-nombre" valor={form.nombre} onChange={(e) => cambiar('nombre', e.target.value)} />
        </CampoFormulario>
        <CampoFormulario etiqueta="Descripción:" id="admin-descripcion">
          <Textarea id="admin-descripcion" valor={form.descripcion} onChange={(e) => cambiar('descripcion', e.target.value)} />
        </CampoFormulario>
        <CampoFormulario etiqueta="Precio (pesos):" id="admin-precio">
          <Input tipo="number" id="admin-precio" valor={form.precio} onChange={(e) => cambiar('precio', e.target.value)} />
        </CampoFormulario>
        <CampoFormulario etiqueta="Imagen (ruta, por ejemplo /img/foto.jpeg):" id="admin-img">
          <Input id="admin-img" valor={form.img} onChange={(e) => cambiar('img', e.target.value)} />
        </CampoFormulario>
        <div className="fila-check">
          <input
            type="checkbox"
            id="admin-destacado"
            checked={form.destacado}
            onChange={(e) => cambiar('destacado', e.target.checked)}
          />
          <label htmlFor="admin-destacado">Mostrar como destacado en Inicio</label>
        </div>
        <Boton texto={editandoId ? 'Guardar cambios' : 'Crear servicio'} tipo="submit" />
        {editandoId && <Boton texto="Cancelar" clase="btn-quitar" onClick={cancelar} />}
      </form>

      {error && <p className="error">{error}</p>}
      {exito && <p className="exito">{exito}</p>}

      <h3 className="titulo-tabla">Servicios existentes</h3>
      <div className="table-responsive tabla-scroll">
        <table className="table align-middle tabla-admin">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Precio</th>
              <th>Destacado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {servicios.map((s) => (
              <tr key={s.id}>
                <td>{s.nombre}</td>
                <td>{formatearPrecio(s.precio)}</td>
                <td>{s.destacado ? 'Sí' : 'No'}</td>
                <td className="acciones">
                  <Boton texto="Editar" onClick={() => editar(s)} />
                  <Boton texto="Eliminar" clase="btn-quitar" onClick={() => eliminar(s.id)} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default PanelServicios
