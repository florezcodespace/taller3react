# TechStore - Taller 3 React

## Descripcion
TechStore es una landing + catalogo ecommerce construida con React, Vite y Material UI.  
El proyecto presenta una tienda de tecnologia con experiencia responsive, vistas de cuenta de usuario, favoritos, carrito y flujo de compras en modo demostracion.

Repositorio oficial: https://github.com/florezcodespace/taller3react.git

## Caracteristicas principales
- Interfaz 100% construida con Material UI (sin Bootstrap ni otros frameworks UI).
- Landing page con carrusel de banners y CTA principal.
- Enlace directo al repositorio de GitHub desde el landing.
- Catalogo de productos con filtros por categoria, precio, rating y envio gratis.
- Drawer de filtros para mobile.
- Carrito de compras con control de cantidad y resumen.
- Favoritos con estado persistente en `localStorage`.
- Inicio de sesion en modo demo.
- Secciones de cuenta: perfil, compras y favoritos.
- Diseño responsive para movil, tablet y escritorio.

## Interfaz grafica
- Header fijo con navegacion, login y carrito.
- Hero principal con carrusel y botones de accion.
- Catalogo visual con cards de producto y estados (rating, envio, favoritos).
- Footer informativo con newsletter, contacto y enlaces utiles.
- Componentes visuales consistentes gracias al tema global de Material UI.

## Arquitectura del Proyecto
Estructura principal:

```txt
src/
  App.jsx
  main.jsx
  features/
    layout/components/
      Header.jsx
      Home.jsx
      Content.jsx
      Cart.jsx
      Footer.jsx
      LoginModal.jsx
    auth/components/
      Myaccount.jsx
      Mybuys.jsx
      Myfavorites.jsx
```

Capas:
- `layout/components`: experiencia de tienda y navegacion.
- `auth/components`: panel de usuario y secciones privadas.
- `App.jsx`: estado global local (usuario, carrito, favoritos, navegacion interna).
- `main.jsx`: configuracion global del tema Material UI y render principal.

## Datos importantes del Autor
- Nombre: Andres Florez
- Curso/Proyecto: Taller 3 React
- Repositorio GitHub: https://github.com/florezcodespace/taller3react.git
- Deploy Vercel: https://reactc-rust.vercel.app

## Scripts
- `npm run dev`: entorno de desarrollo local.
- `npm run build`: build de produccion.
- `npm run preview`: vista previa local del build.

