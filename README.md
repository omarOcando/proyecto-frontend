# Indice de contenido:

1. Descripción del proyecto.
2. Librerías utilizadas.
3. API utilizada.
4. Listado de endpoints.
5. Scripts (package.json).
6. Estructura del proyecto.



# 1. Descripción del proyecto Frontend (Rick & Morty demo).

Este proyecto es una aplicación Frontend desarrollada con React (Vite) que consume la API pública de Rick & Morty, para mostrar una lista de personajes y sus detalles y gestionar una lista de favoritos en el navegador. El objetivo es demostrar mis conocimientos prácticos de React: rutas con "react-router-dom", manejo de estados con hooks ("useState", "useEffect", "useMemo", "useCallback"), un custom hook ("useFetch") que usa fetch() nativo, uso de "useContext" para estado global (favoritos), formularios controlados con hooks nativos y buenas prácticas para evitar re-renderizaciones innecesarias (memoización).

---

# 2. Librerías utilizadas:

- React: librería principal.
- React-dom: renderizado en DOM.
- React-router-dom: enrutado del cliente (rutas SPA).
- Vite: herramienta de desarrollo.

---

# 3. API externa usada por el proyecto.

La aplicación consume la API pública de Rick & Morty.
Base URL: https://rickandmortyapi.com/api

---

# 4. Listado de endpoints.

Todas las peticiones provistas por la API de Rick & Morty para esta aplicación son GET. No se utilizan middlewares de autenticación porque es una API pública.

Endpoint            Método      Query params        Descripción                             Respuesta

/character          GET         page (número)       Lista de personajes. Se usa             info (paginación)
                                name (string)       en la página Home para obtener          results (array de personajes)
                                                    páginas y búsquedas por nombre     

/character/:id      GET         -                   Detalle de un personaje por id          Objeto personaje con sus campos

/location           GET         page                Lista de localizaciones - No es         info
                                name                necesario para la entrega, listado      results (localizaciones)
                                                    por si se extiende

/episode            GET         page                Lista de episodios                      info
                                name                                                        results (episodios)

---

# 5. Scripts (package.json).

Ejecuta estos comandos en la raíz del proyecto:

- "npm install": instala dependencias.
- "npm run dev": inicia el servidor de desarrollo (Vite).
- "npm run build": genera la versión de producción (carpeta "dist").
- "npm run preview": sirve la build de producción localmente para pruebas.
- "npm run lint": ejecuta ESLint para analizar y detectar problemas en el código.

---

# 6. Estructura del proyecto (resumen).

src/
├─ main.jsx
├─ App.jsx
├─ api.js
├─ index.css
├─ routes/
│  └─ Router.jsx
├─ pages/
│  ├─ Home.jsx
│  ├─ CharacterDetail.jsx
│  ├─ Favorites.jsx
│  └─ Contact.jsx
├─ components/
│  ├─ Header.jsx
│  ├─ CharacterCard.jsx
│  ├─ CharacterList.jsx
│  ├─ Footer.jsx
│  └─ Button.jsx
├─ context/
│  └─ FavoritesContext.jsx
└─ hooks/
   ├─ useFetch.js
   └─ useDebounce.js

---

Autor: Omar Ocando | Desarrollador Full Stack | Proyecto en curso thePower MBA
omar.ocando@gmail.com
Colonia, Alemania