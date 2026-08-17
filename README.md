# 👥 ABP Módulo 6 - CRUD de Usuarios

Un servidor Node.js con Express que implementa un CRUD completo de usuarios con interfaz web y API REST. Utiliza Handlebars como motor de vistas y almacenamiento en JSON.

## 📋 Descripción del Proyecto

Este proyecto es una aplicación de gestión de usuarios que permite crear, leer, actualizar y eliminar usuarios. Incluye tanto una interfaz web interactiva como una API REST para operaciones CRUD.

**Características principales:**
- ✅ CRUD completo de usuarios (Create, Read, Update, Delete)
- ✅ Interfaz web con Handlebars
- ✅ API REST con múltiples endpoints
- ✅ Validación de datos en el servidor
- ✅ Almacenamiento de datos en JSON
- ✅ Sistema de logs de peticiones
- ✅ Manejo de errores robusto

## 🛠️ Stack Tecnológico

| Tecnología | Versión | Propósito |
|-----------|---------|----------|
| **Node.js** | - | Runtime de JavaScript |
| **Express** | ^5.2.1 | Framework web |
| **Express Handlebars** | ^8.0.3 | Motor de vistas/templates |
| **UUID** | ^14.0.1 | Generación de IDs únicos |
| **Moment** | ^2.30.1 | Manejo de fechas |
| **Chalk** | ^6.0.0 | Colores en consola |
| **Yargs** | ^18.1.0 | Parser de argumentos CLI |

## 📁 Estructura del Proyecto

```
abp-practica-m6/
├── public/                      # Archivos estáticos
│   ├── assets/
│   │   ├── css/                # Estilos CSS
│   │   ├── img/                # Imágenes
│   │   └── js/
│   │       ├── addUser.js      # Script para agregar usuarios
│   │       └── deleteUser.js   # Script para eliminar usuarios
│   └── index.html
├── src/
│   ├── app.js                  # Configuración principal de Express
│   ├── controllers/
│   │   ├── users.controller.js # Lógica de CRUD de usuarios
│   │   └── views.controller.js # Lógica de renderizado de vistas
│   ├── db/
│   │   └── users.json          # Base de datos JSON
│   ├── middlewares/
│   │   └── validate_Body.js    # Middleware de validación
│   ├── models/
│   │   └── User.model.js       # Modelo de Usuario
│   ├── routes/
│   │   ├── users.routes.js     # Rutas de API
│   │   └── views.routes.js     # Rutas de vistas
│   ├── utils/
│   │   └── utils.js            # Funciones auxiliares
│   └── views/                  # Plantillas Handlebars
│       ├── home.handlebars
│       ├── users.handlebars
│       ├── addUser.handlebars
│       ├── editUser.handlebars
│       ├── profileUser.handlebars
│       ├── layouts/
│       │   └── main.handlebars
│       └── partials/
│           ├── navbar.handlebars
│           ├── btnVolver.handlebars
│           └── vendors.handlebars
├── package.json
├── server.js                   # Punto de entrada
└── README.md                   # Este archivo
```

## 🚀 Instalación y Uso

### Requisitos previos
- Node.js (v14 o superior)
- npm

### Instalación

1. **Clonar o descargar el proyecto**
   ```bash
   cd abp-m6
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

### Ejecutar el servidor

**Modo desarrollo** (con auto-reinicio):
```bash
npm run dev
```

**Modo producción**:
```bash
npm start
```

El servidor estará disponible en `http://localhost:3001` (en modo dev) o `http://localhost:3000` (en modo producción).

Puedes especificar un puerto personalizado:
```bash
npm run dev -- --port 5000
```

## 📡 API REST Endpoints

Todos los endpoints de la API están disponibles en `/api/users` o `/api/usuarios`

### 🔍 Obtener Usuarios

**GET all users**
```
GET /api/users/
```

**GET user by ID**
```
GET /api/users/:id
```

**GET user by email**
```
GET /api/users/email/:email
```

### ➕ Crear Usuario

**POST**
```
POST /api/users/
Content-Type: application/json

{
  "name": "Juan Pérez",
  "email": "juan@example.com",
  "age": 30
}
```

### ✏️ Actualizar Usuario

**PUT**
```
PUT /api/users/:id
Content-Type: application/json

{
  "name": "Juan Pérez Actualizado",
  "email": "juannewemail@example.com",
  "age": 31
}
```

### 🗑️ Eliminar Usuario

**DELETE**
```
DELETE /api/users/:id
```

## 🌐 Rutas de Vistas (Web)

| Ruta | Descripción |
|------|-------------|
| `/` | Página de inicio |
| `/users` | Listado de todos los usuarios |
| `/users/new` | Formulario para agregar nuevo usuario |
| `/users/:id/edit` | Formulario para editar usuario |
| `/users/:id` | Perfil detallado del usuario |

## ⚙️ Configuración

### Variables de Entorno
Actualmente el proyecto no requiere variables de entorno especiales. El puerto se configura mediante argumentos CLI:

```bash
node server.js --port 3000
node server.js -p 3000  # Forma corta
```

### Base de Datos
Los datos se almacenan en `src/db/users.json`. Esta es una base de datos en memoria persistente.

## 🔒 Validación

El proyecto incluye un middleware de validación (`validate_Body.js`) que valida los datos enviados en las peticiones POST y PUT. 

**Campos validados:**
- Nombre (requerido)
- Email (requerido, formato válido)
- Edad (opcional)

## 🎯 Funcionalidades Principales

### Gestión de Usuarios
- ✅ Crear nuevos usuarios
- ✅ Ver lista de todos los usuarios
- ✅ Ver perfil detallado de un usuario
- ✅ Editar información de usuarios existentes
- ✅ Eliminar usuarios
- ✅ Buscar usuarios por ID o email

### Interfaz
- 🎨 Interfaz responsiva con Handlebars
- 📱 Navegación intuitiva
- 🔗 Componentes reutilizables (partials)
- 📋 Formularios validados en cliente y servidor

## 📝 Ejemplos de Uso

### Crear un usuario (cURL)
```bash
curl -X POST http://localhost:3001/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Carlos García",
    "email": "carlos@example.com",
    "age": 28
  }'
```

### Obtener todos los usuarios
```bash
curl http://localhost:3001/api/users
```

### Actualizar un usuario
```bash
curl -X PUT http://localhost:3001/api/users/user-id-123 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Carlos García Actualizado",
    "email": "carlos.nuevo@example.com",
    "age": 29
  }'
```

### Eliminar un usuario
```bash
curl -X DELETE http://localhost:3001/api/users/user-id-123
```

## 🐛 Manejo de Errores

El servidor incluye:
- ✅ Validación de datos de entrada
- ✅ Manejo de usuarios no encontrados (404)
- ✅ Validación de email duplicado
- ✅ Logs de peticiones en consola
- ✅ Respuestas de error claras

## 📚 Dependencias Principales

- **express**: Framework web minimalista y flexible
- **express-handlebars**: Motor de vistas para generar HTML dinámico
- **uuid**: Generación de identificadores únicos para usuarios
- **moment**: Utilidades para manejo de fechas
- **chalk**: Colores en la salida de consola
- **yargs**: Parser de argumentos de línea de comandos

## 🔄 Estructura de Datos del Usuario

```javascript
{
  "id": "550e8400-e29b-41d4-a716-446655440000",  // UUID único
  "name": "John Doe",
  "email": "john@example.com",
  "age": 30,
  "createdAt": "2024-01-15T10:30:00Z"
}
```

## 🎓 Propósito Educativo

Este proyecto es un ejercicio práctico del Módulo 6 del bootcamp, diseñado para:
- Aprender a trabajar con Express.js
- Implementar operaciones CRUD
- Manejar formularios y validaciones
- Trabajar con datos persistentes en JSON
- Crear APIs REST
- Utilizar motores de vistas como Handlebars

## 📄 Licencia

ISC

## 👨‍💻 Autor

Sebastián Pizarro - Proyecto de práctica - Bootcamp JavaScript
