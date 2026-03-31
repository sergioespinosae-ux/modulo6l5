# Mini-SPA de Productos — Módulo 6, Lección 5

Aplicación de página única (SPA) construida con **Vue 3** y **Vue Router 4** como ejercicio práctico del Módulo 6. Demuestra el uso de rutas estáticas, rutas dinámicas con parámetros, redirecciones, alias y navegación declarativa con `<router-link>`.

---

## 📋 Descripción del ejercicio

El objetivo es implementar una mini-SPA con múltiples vistas y navegación del lado del cliente, aplicando los siguientes conceptos:

| Concepto | Implementación |
|---|---|
| Rutas estáticas | `/`, `/catalogo`, `/about` |
| Ruta dinámica | `/producto/:id` — recibe el ID del producto como prop |
| Redirección | `/inicio` redirige a `/` |
| Alias | `/acerca` es alias de `/about` |
| Navegación declarativa | `<router-link>` en `App.vue` y `ProductoView.vue` |
| `<router-view>` | Punto de montaje de las vistas en `App.vue` |
| `createWebHistory` | Historial HTML5 sin hash en la URL |

---

## 🗂️ Estructura del proyecto

```
src/
├── router/
│   └── index.js          # Definición de rutas
├── views/
│   ├── HomeView.vue       # Página de inicio (/)
│   ├── CatalogoView.vue   # Listado de productos (/catalogo)
│   ├── ProductoView.vue   # Detalle de producto (/producto/:id)
│   └── AboutView.vue      # Acerca de (/about | /acerca)
├── App.vue                # Layout principal con nav y <router-view>
└── main.js                # Punto de entrada, registra router y store
```

---

## 🚀 Instalación y uso

### Instalar dependencias

```bash
npm install
```

### Servidor de desarrollo (hot-reload)

```bash
npm run serve
```

Abre el navegador en `http://localhost:8080`

### Compilar para producción

```bash
npm run build
```

### Lint y corrección de código

```bash
npm run lint
```

---

## 🛠️ Tecnologías utilizadas

- [Vue 3](https://vuejs.org/) — Framework progresivo de JavaScript
- [Vue Router 4](https://router.vuejs.org/) — Enrutamiento oficial para Vue
- [Vuex 4](https://vuex.vuejs.org/) — Gestión de estado (disponible para extensión)
- [Vue CLI 5](https://cli.vuejs.org/) — Herramienta de scaffolding y build

---

## 📌 Rutas disponibles

| Ruta | Vista | Descripción |
|---|---|---|
| `/` | `HomeView` | Página de bienvenida |
| `/catalogo` | `CatalogoView` | Listado de productos |
| `/producto/:id` | `ProductoView` | Detalle del producto por ID |
| `/about` | `AboutView` | Información de la aplicación |
| `/acerca` | `AboutView` | Alias de `/about` |
| `/inicio` | — | Redirección a `/` |

---

## ⚙️ Configuración

Consulta la [referencia de configuración de Vue CLI](https://cli.vuejs.org/config/) para opciones avanzadas.
