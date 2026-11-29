import { act } from 'react'
import { createRoot } from 'react-dom/client'
import Boton from '../src/components/atoms/Boton.jsx'
import TarjetaServicio from '../src/components/molecules/TarjetaServicio.jsx'
import ListaServicios from '../src/components/organisms/ListaServicios.jsx'
import Header from '../src/components/organisms/Header.jsx'
import FormularioLogin from '../src/components/organisms/FormularioLogin.jsx'

globalThis.IS_REACT_ACT_ENVIRONMENT = true

function cambiarInputControlado(input, valor) {
  const descriptor = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')
  descriptor.set.call(input, valor)
  input.dispatchEvent(new Event('input', { bubbles: true }))
}

describe('Pruebas de componentes React (Props, Renderizado, Estado y Eventos DOM)', () => {
  let contenedor
  let root

  beforeEach(() => {
    contenedor = document.createElement('div')
    document.body.appendChild(contenedor)
    root = createRoot(contenedor)
  })

  afterEach(() => {
    act(() => {
      root.unmount()
    })
    contenedor.remove()
  })

  it('Boton: recibe props (texto, tipo, clase) y ejecuta onClick al hacer clic', () => {
    const spyClick = jasmine.createSpy('onClick')

    act(() => {
      root.render(<Boton texto="Confirmar" tipo="submit" clase="btn-agregar" onClick={spyClick} />)
    })

    const btn = contenedor.querySelector('button')
    expect(btn).not.toBeNull()
    expect(btn.textContent).toBe('Confirmar')
    expect(btn.type).toBe('submit')
    expect(btn.className).toBe('btn-agregar')

    act(() => {
      btn.click()
    })
    expect(spyClick).toHaveBeenCalledTimes(1)
  })

  it('ListaServicios: renderiza todas las tarjetas recibidas en props con sus precios', () => {
    const servicios = [
      { id: 1, nombre: 'Cambio de Pantalla', precio: 35000, img: '/img/pantalla-rota.jpeg' },
      { id: 2, nombre: 'Mantenimiento Preventivo', precio: 20000, img: '/img/pc-sucio.jpeg' },
    ]

    act(() => {
      root.render(<ListaServicios servicios={servicios} agregar={() => {}} />)
    })

    const tarjetas = contenedor.querySelectorAll('.card')
    expect(tarjetas.length).toBe(2)
    expect(contenedor.textContent).toContain('Cambio de Pantalla')
    expect(contenedor.textContent).toContain('$35.000')
    expect(contenedor.textContent).toContain('Mantenimiento Preventivo')
  })

  it('TarjetaServicio: aplica renderizado condicional de imagen y botón de compra según props', () => {
    const spyDetalle = jasmine.createSpy('onVerDetalle')
    const spyAgregar = jasmine.createSpy('onAgregar')

    act(() => {
      root.render(
        <TarjetaServicio
          nombre="Cambio de Batería"
          precio={25000}
          img=""
          alt="Batería"
          puedeComprar={false}
          onVerDetalle={spyDetalle}
          onAgregar={spyAgregar}
        />
      )
    })

    expect(contenedor.querySelector('.sin-imagen').textContent).toBe('Sin imagen')
    expect(contenedor.textContent).toContain('Ver detalle')
    expect(contenedor.textContent).not.toContain('Añadir al Carrito')

    act(() => {
      contenedor.querySelector('button').click()
    })
    expect(spyDetalle).toHaveBeenCalledTimes(1)
  })

  it('Header: restringe enlaces para rol VENDEDOR y muestra Administración para ADMIN', () => {
    const spyPagina = jasmine.createSpy('setPagina')

    act(() => {
      root.render(
        <Header
          setPagina={spyPagina}
          cantidad={2}
          sesion={{ nombre: 'Pedro Vendedor', rol: 'VENDEDOR' }}
          cerrarSesion={() => {}}
        />
      )
    })

    const enlacesVendedor = Array.from(contenedor.querySelectorAll('nav a')).map((a) => a.textContent)
    expect(enlacesVendedor).toEqual(['Catálogo', 'Órdenes', 'Salir (Pedro Vendedor)'])

    const enlaceOrdenes = Array.from(contenedor.querySelectorAll('nav a')).find((a) => a.textContent === 'Órdenes')
    act(() => {
      enlaceOrdenes.click()
    })
    expect(spyPagina).toHaveBeenCalledWith('ordenes')

    act(() => {
      root.render(
        <Header
          setPagina={spyPagina}
          cantidad={0}
          sesion={{ nombre: 'Admin', rol: 'ADMIN' }}
          cerrarSesion={() => {}}
        />
      )
    })

    const enlacesAdmin = Array.from(contenedor.querySelectorAll('nav a')).map((a) => a.textContent)
    expect(enlacesAdmin).toContain('Órdenes')
    expect(enlacesAdmin).toContain('Administración')
  })

  it('FormularioLogin: actualiza state al escribir y renderiza errores condicionales en el DOM', () => {
    act(() => {
      root.render(<FormularioLogin onLogin={() => {}} />)
    })

    expect(contenedor.querySelector('.error')).toBeNull()

    const inputEmail = contenedor.querySelector('#email-login')
    const inputPass = contenedor.querySelector('#pass-login')
    const form = contenedor.querySelector('form')

    act(() => {
      cambiarInputControlado(inputEmail, 'usuario@hotmail.com')
      cambiarInputControlado(inputPass, '1234')
      form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }))
    })

    expect(inputEmail.value).toBe('usuario@hotmail.com')
    const errorCorreo = contenedor.querySelector('.error')
    expect(errorCorreo).not.toBeNull()
    expect(errorCorreo.textContent).toContain('@duoc.cl')

    act(() => {
      cambiarInputControlado(inputEmail, 'cliente@duoc.cl')
      cambiarInputControlado(inputPass, '123')
      form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }))
    })

    const errorPass = contenedor.querySelector('.error')
    expect(errorPass).not.toBeNull()
    expect(errorPass.textContent).toContain('entre 4 y 10 caracteres')
  })
})
