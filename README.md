# 🏆 Proyecto Final: Sistema Integral de Tareas y Metas Personales - Universidad Galileo

Este repositorio contiene la consolidación final de la aplicación web "To Do List", integrando de manera robusta un Frontend interactivo y un Backend escalable con persistencia de datos en la nube.

---

## 👨‍💻 Datos del Estudiante
* **Nombre:** Jose André Barrientos Lorenzana
* **Carné:** 26003829
* **Rama Git de Entrega:** `proyecto-final`

---

## 🧰 Características Consolidadas del Proyecto

### 🎨 1. Frontend (React)
* **Diseño e Interfaz:** Integración de **React Bootstrap** junto con **SASS** para estilos modulares, responsivos y profesionales.
* **Gestión de Estado Global:** Implementación de **Redux Toolkit** para despachar acciones asíncronas limpias y mutar el estado de Tareas y Metas directamente en los `reducers`.
* **Integración del API:** Conexión directa hacia los servicios del backend mediante **Axios**.

### ⚙️ 2. Backend (Node.js + Express)
* **Conexión a Base de Datos:** Persistencia real asíncrona conectada a un clúster de **MongoDB Atlas** mediante **Mongoose** desde el arranque del servidor.
* **Seguridad (Middleware):** Filtro de validación mediante **API Key** inyectado en las cabeceras de las peticiones (`Authorization`).

---

## 🚦 Especificación de Endpoints del Backend

| Ruta Base | Método | Descripción Técnica | Seguridad |
| :--- | :--- | :--- | :--- |
| `/getTasks` | **GET** | Recupera todas las tareas desde MongoDB Atlas. | Requiere ApiKey |
| `/getGoals` | **GET** | Recupera todas las metas desde MongoDB Atlas. | Requiere ApiKey |
| `/addTask` | **POST** | Inserta una nueva tarea con título, descripción y fecha límite. | Requiere ApiKey |
| `/addGoal` | **POST** | Inserta una nueva meta con título, descripción y fecha límite. | Requiere ApiKey |
| `/removeTask/:id` | **DELETE** | Elimina una tarea específica de la base de datos por su ID. | Requiere ApiKey |
| `/removeGoal/:id` | **DELETE** | Elimina una meta específica de la base de datos por su ID. | Requiere ApiKey |

---

## 🚀 Instrucciones de Inicialización Local

### Backend
```bash
cd backend
npm install
npm run dev