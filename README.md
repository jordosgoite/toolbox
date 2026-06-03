# Toolbox Full Stack Code Challenge - Juan Ordosgoite

Este proyecto es una solución integral para el desafío técnico Full Stack. Consiste en una API REST desarrollada en Node.js que actúa como orquestador y formateador de un servicio externo de archivos CSV, y una interfaz de usuario cliente construida con React, Redux y Bootstrap que replica con precisión el wireframe provisto.

---

## 🛠️ Requisitos Técnicos Implementados

### 1. API (Backend)
- **Runtime:** Node.js (Compatible con v14+) escrito en JavaScript ES6+ nativo.
- **Framework:** Express.js.
- **Testing:** Mocha + Chai para la suite de pruebas unitarias.
- **Puntos Opcionales:**
  - Endpoint `GET /files/list` para exponer los nombres de archivos disponibles en la API externa.
  - Parámetro de filtrado mediante query string: `GET /files/data?fileName=test6.csv`.

### 2. Frontend (Cliente)
- **Framework & UI:** React (Programación Funcional + Hook Effects) + React Bootstrap.
- **Gestión de Estado:** Redux para el flujo de datos predecible.
- **Bundler:** Webpack 5 configurado de forma nativa para Node 16.
- **Puntos Opcionales:**
  - Buscador completamente funcional integrado con el estado de Redux y el query param del Backend.

### 3. Global
- **Virtualización:** Docker & Docker Compose para orquestar y aislar la ejecución de todo el ecosistema.

---

## 🚀 Instrucciones de Ejecución

### Método A: Usando Docker Compose (Recomendado)

Asegúrate de tener **Docker Desktop** abierto y ejecutándose en tu sistema. Luego, desde la raíz del proyecto, ejecuta el siguiente comando para compilar e iniciar ambas aplicaciones:

docker compose up --build

Frontend (Cliente): Accesible en http://localhost:3000

Backend (API): Accesible en http://localhost:3001


### Método B: Ejecución Local Tradicional
Si prefieres ejecutar los proyectos de manera nativa sin contenedores:

```markdown
#### 1. Iniciar el Backend (Requiere Node 14+)
```bash

cd backend
npm install
npm start

La API correrá en el puerto 3001. Para correr la suite de pruebas ejecuta: npm test.

2. Iniciar el Frontend (Requiere Node 16+)
En una nueva pestaña de la terminal:

cd frontend
npm install
npm start



### 🔍 Estructura del proyecto:

```text
toolbox/
├── backend/                  # API REST (Node + Express)
│   ├── src/
│   │   ├── controllers/      # Controladores de ruteo
│   │   ├── services/         # Integración con la API externa de TBX
│   │   └── utils/            # Parser de CSV con exclusión estricta de filas corruptas
│   └── test/                 # Tests unitarios con Mocha y Chai
├── frontend/                 # Cliente SPA (React + Webpack)
│   ├── src/
│   │   ├── components/       # Componentes visuales (Tabla, Buscador)
│   │   └── redux/            # Store, Reducers y Actions asíncronas (Thunk)
│   └── public/               # Plantilla HTML base
└── docker-compose.yml        # Orquestador global de contenedores