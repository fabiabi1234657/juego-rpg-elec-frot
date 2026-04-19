# RPG Navigation - React Router v7 + Zustand

Proyecto academico de navegacion para un RPG construido con React, Vite, React Router v7, Zustand y Tailwind CSS.

## Objetivo

Implementar un sistema de exploracion con:

- Estado global del jugador y su ubicacion.
- Navegacion entre pantallas usando rutas protegidas.
- Mapa de salas basado en datos estructurados.
- Tema claro/oscuro persistido con Context API y localStorage.

## Stack Tecnico

- Vite
- React 19
- React Router DOM 7
- Zustand
- Tailwind CSS v4
- ESLint

## Estructura Principal

- `src/router.jsx`: Definicion de rutas y proteccion.
- `src/store/gameStore.js`: Store global con Zustand.
- `src/data/worldMap.json`: Datos del mundo (salas y direcciones).
- `src/data/worldMap.js`: Adaptador de datos (`worldMap`, `mapById`).
- `src/pages/HomePage.jsx`: Formulario de inicio.
- `src/pages/GamePage.jsx`: Exploracion y movimiento.
- `src/pages/MapPage.jsx`: Vista del mapa con sala actual resaltada.
- `src/context/ThemeContext.jsx`: Tema oscuro/claro persistido.
- `src/components/ProtectedRoute.jsx`: Redireccion a inicio si no hay nombre.

## Flujo De Juego

1. En `/`, el jugador ingresa su nombre y pulsa "Comenzar Aventura".
2. Se guarda el nombre en Zustand y la ubicacion inicia en `entrada`.
3. En `/game`, se muestra la sala actual y 4 botones de direccion.
4. Si una direccion en el mapa es `null`, el boton queda deshabilitado.
5. En `/map`, se listan todas las salas y la ubicacion actual se resalta.

## Store (Zustand)

El store maneja:

- `playerName`
- `currentLocationId`
- `move(direction)`

La persistencia usa `zustand/middleware/persist` para mantener nombre y ubicacion entre recargas.

## Tema Claro/Oscuro

- Context API con `ThemeProvider`.
- Persistencia en `localStorage` con la clave `rpg-theme`.
- Variables CSS en `src/index.css` para cambiar colores por tema.
- Script temprano en `index.html` para evitar flicker al cargar.

## Scripts

```bash
npm install
npm run dev
npm run lint
npm run build
```

## Criterios De Calidad Cubiertos

- Cambio de sala instantaneo y sincronizado en componentes.
- Uso de `Link`, `NavLink`, `useNavigate` y layout con rutas anidadas.
- Proteccion de rutas privadas (`/game`, `/map`).
- Interfaz coherente con Tailwind + variables CSS por tema.
