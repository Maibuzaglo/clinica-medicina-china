# Clínica Medicina China — Proyecto Final (FullStack)

Este proyecto es una aplicación FullStack desarrollada como trabajo final del bootcamp. Incluye un sistema completo de administración para una clínica de medicina china:

- Gestión de pacientes
- Gestión de tratamientos
- Registro y login de usuarios
- Autenticación con JWT
- Roles: **Admin** y **Paciente**
- API REST con MongoDB
- Interfaz web desarrollada en React + TypeScript

---

## 👥 Miembro del equipo

- **Mai** — Desarrollo completo del proyecto (frontend + backend + documentación)

---

## Tecnologías utilizadas

### **Frontend**

- React
- TypeScript
- Bootstrap
- Axios
- React Router DOM

### **Backend**

- Node.js
- Express
- Mongoose (MongoDB)
- JWT (jsonwebtoken)
- Middleware personalizado

### **Base de datos**

- **MongoDB Atlas**

---

## Estructura del Proyecto

```
backend/
 ├── config/
 ├── routes/
 ├── models/
 ├── middleware/
 ├── server.js
 └── package.json

frontend/
 ├── src/
 │   ├── pages/
 │   ├── components/
 │   ├── api/
 │   └── App.tsx
 ├── public/
 └── package.json
```

---

## Instalación

### **Backend**

```
cd backend
npm install
```

Crear archivo **.env**:

```
MONGO_URI=tu_conexion
JWT_SECRET=un_secreto_seguro
PORT=5000
```

Iniciar:

```
npm run dev
```

### **Frontend**

```
cd frontend
npm install
npm run dev
```

---

## Autenticación y Roles

| Tipo        | Acceso                                           |
| ----------- | ------------------------------------------------ |
| **Admin**   | Panel de control, pacientes, tratamientos, pagos |
| **Usuario** | Registro, login, ver su información              |

### Flujo JWT:

1. El usuario inicia sesión
2. El servidor genera un token JWT
3. El token se guarda en `localStorage`
4. Middleware valida el token en cada request protegida

---

## Middleware (Ejemplo)

```js
export default function isAdmin(req, res, next) {
  if (!req.user || req.user.role !== "admin") {
    return res.status(403).json({ msg: "Acceso denegado" });
  }
  next();
}
```

---

## Endpoints principales

### **/api/users/**

- POST `/register`
- POST `/login`
- GET `/` (solo admin)

### **/api/patients/**

- GET `/`
- POST `/`
- GET `/:id`

### **/api/treatments/**

POST /treatments/:patientId
GET /treatments/by-patient/:id

### **/api/payments/**

- POST `/add`
- GET `/by-patient/:id`

---

## 📸 Capturas de pantalla

### Panel de Administración

<img src="docs/Dashboard.png" width="700" />

### Gestión de Pacientes

<img src="docs/Patients.png" width="700" />

### Ficha del Paciente

<img src="docs/patient-details.png" width="700" />

### Login

<img src="docs/Login.png" width="700" />

## Diagramas

### Caso de uso — Clínica Medicina China

```
          ┌──────────┐
          │  Admin    │
          └─────┬────┘
                │
      ┌─────────┼───────────┐
      ▼         ▼           ▼
  Gestiona   Gestiona    Gestiona
 pacientes  tratamientos   pagos

          ┌──────────┐
          │ Usuario  │
          └─────┬────┘
                │
     ┌──────────┼─────────┐
     ▼          ▼         ▼
 se registra   inicia    compra
               sesión   productos
```

### Diagrama de flujo — Login Admin

```
[Usuario ingresa email y password]
               |
               v
      [POST /admin/login]
               |
      ¿Credenciales válidas?
       /             \
      sí             no
      |              |
      v              v
 [generar JWT]   [error 401]
      |
      v
[guardar token en localStorage]
      |
      v
    [Dashboard]
```

---

## Pruebas

El backend se probó mediante:

- **Postman** (CRUD completo)
- **Tokens JWT**
- **Protección de rutas admin**

El frontend se probó mediante:

- Navegación
- Registro y login
- CRUD visual de pacientes y tratamientos

---

## Conclusión

El proyecto cumple con todos los requisitos:

✔ Middleware
✔ JWT
✔ Permisos por roles
✔ Login / Registro
✔ CRUD completo
✔ Administración
✔ Documentación
✔ Diagramas
✔ GitHub + README

---
