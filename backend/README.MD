Tecnologias utilizadas:
| Tecnología          | Uso / Justificación                                                             |
| ------------------- | ------------------------------------------------------------------------------- |
| **Node.js**         | Servidor backend rápido, eficiente y con amplio soporte de paquetes NPM.        |
| **Express.js**      | Framework minimalista para manejar rutas, middleware y API REST.                |
| **SQLite**          | Base de datos ligera, fácil de usar para prototipos y proyectos pequeños.       |
| **React / Next.js** | Construcción del frontend interactivo y dinámico con componentes reutilizables. |
| **TailwindCSS**     | Estilizado moderno y responsive con utilidades CSS listas para usar.            |
| **dotenv**          | Manejo de variables de entorno sensibles como puerto y URLs de CORS.            |
| **Cors**            | Permite la comunicación segura entre frontend y backend en distintos dominios.  |

Instrucciones de instalación
paso 1
git clone https://github.com/LuisGaxiola117/catalogo-de-proyectos
cd catalogo-de-proyectos
páso 2
cd backend
npm install
paso 3
cd ../frontend
npm install

variables de entorno necesarias 
PORT=3001
CORS_ORIGINS=http://localhost:3000,http://localhost:5173,http://localhost:4173
NODE_ENV=development

Comandos para ejecutar el proyecto
cd backend
node server-sqlite.js

cd frontend
npm run dev o npm start

Estructura del proyecto
/backend
  server-sqlite.js      # Archivo principal del servidor
  /models               # Modelos de base de datos (Producto)
  /config               # Configuración de base de datos y otros servicios
  database.sqlite       # Archivo de base de datos SQLite
  .env                  # Variables de entorno

/frontend
  /src
    /components         # Componentes reutilizables (Cards, Navbar, etc.)
    /pages              # Páginas del sitio web
    /styles             # Estilos CSS / Tailwind
    App.jsx             # Componente raíz
  package.json          # Dependencias del frontend


