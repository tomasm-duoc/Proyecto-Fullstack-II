# RestauraSiempre – Frontend (React + Vite)

Aplicación web de la tienda de servicios técnicos **RestauraSiempre**, construida con **React 19** y **Vite** siguiendo la arquitectura **Atomic Design** (`atoms`, `molecules`, `organisms`, `pages`) e integrada mediante `fetch` REST con los 3 microservicios Spring Boot del backend (`ms-usuarios`, `ms-servicios` y `ms-pedidos`).

## Requisitos
- Node.js 20 o superior y npm
- Microservicios backend activos (`8081`, `8082`, `8083`) y MySQL en Docker puerto `3307`

## Cómo ejecutarlo
1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Levantar el servidor de desarrollo (puerto `5173`):
   ```bash
   npm run dev
   ```
3. Otros comandos útiles:
   - Lint: `npm run lint`
   - Build de producción: `npm run build`
   - Pruebas unitarias (Karma + Jasmine): `npm test`
4. **Ejecución con Docker (Nginx en puerto `5173`):**
   - Desde la carpeta padre (`fullstack_miau`), ejecuta `docker compose up --build -d` para levantar MySQL, los 3 microservicios y este frontend en contenedor.
   - Para construir solo la imagen del frontend: `docker build -t restaurasiempre-frontend .` y ejecutar `docker run -p 5173:80 restaurasiempre-frontend`.

## Conexión a los Microservicios
Configurado en [src/scripts/api.js](src/scripts/api.js) con soporte opcional de variables de entorno:

| Microservicio | Variable de entorno | Valor por defecto |
|---|---|---|
| `ms-usuarios` | `VITE_AUTH_API_URL` | `http://localhost:8081/api/v1` |
| `ms-servicios` | `VITE_SERVICIOS_API_URL` | `http://localhost:8082/api/v1` |
| `ms-pedidos` | `VITE_PEDIDOS_API_URL` | `http://localhost:8083/api/v1` |

## Cuentas de prueba y permisos por rol

| Rol | Correo | Contraseña | Vistas y permisos |
|---|---|---|---|
| `ADMIN` | `admin@duoc.cl` | `admin1234` | Acceso total (incluye **Órdenes** y **Administración** CRUD de servicios) |
| `VENDEDOR` | `vendedor@duoc.cl` | `vende1234` | Acceso restringido solo a **Catálogo** (lista y detalle) y **Órdenes** (lista y detalle) |
| `CLIENTE` | `cliente@duoc.cl` | `cliente123` | Inicio, Catálogo, Contacto, Carrito y **Mis pedidos** |

## Persistencia de sesión
- La sesión (`token`, `nombre`, `correo`, `rol`) se almacena en `localStorage` ([src/scripts/sesion.js](src/scripts/sesion.js)).
- Al recargar la página, `App.jsx` llama a `POST /api/v1/auth/refresh` para renovar el token JWT; si recibe `401`, limpia la sesión automáticamente.
