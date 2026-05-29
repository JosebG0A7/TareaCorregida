# Portal de Ejercicios Académicos y Sistema Backend - Universidad Galileo

Este repositorio contiene el desarrollo completo de las actividades de programación y el diseño de la arquitectura para el sistema de control de tareas y metas personales.

---

## Estructura del Proyecto

```text
ejemploClaseVite/
├── backend/                  # Servidor de API REST (Node.js + Express)
│   ├── middleware/           # Filtros de seguridad (Autenticación)
│   │   └── auth.js
│   ├── routes/               # Manejadores de rutas de la aplicación
│   │   ├── goalRoutes.js
│   │   └── taskRoutes.js
│   ├── data.js               # Estructuras de datos volátiles (Arreglos)
│   ├── nodemon.json          # Configuración del entorno de desarrollo
│   ├── package.json          # Dependencias y scripts del backend
│   └── server.js             # Punto de entrada principal del servidor
├── src/                      # Aplicación Frontend (React + TypeScript)
│   ├── components/
│   │   └── items/
│   │       ├── items.scss
│   │       └── items.tsx
│   ├── App.scss
│   ├── App.tsx
│   ├── index.scss
│   └── main.tsx
├── .gitignore                # Exclusiones de Git (node_modules, etc.)
├── index.html                # Punto de entrada HTML de Vite
└── vite.config.ts            # Configuración del empaquetador Vite