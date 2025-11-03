# Proyecto Final: API RESTful E-commerce (CRUD y Arquitectura en Capas)

## Objetivo del Proyecto

Desarrollo de una API RESTful modular y escalable para una plataforma E-commerce. Este proyecto implementa las operaciones CRUD para Productos y Categorías, aplicando rigurosamente el patrón de **Capa de Servicios** para separar la lógica de negocio del manejo de solicitudes HTTP (Controladores). La seguridad se gestiona mediante autenticación JWT y encriptación de contraseñas (bcrypt).

---

## Stack Tecnológico

| Componente | Tecnología | Propósito |
| :--- | :--- | :--- |
| **Backend** | Node.js | Entorno de ejecución JavaScript. |
| **Framework** | Express.js | Creación rápida de la API. |
| **Base de Datos** | MongoDB | Base de Datos NoSQL para persistencia. |
| **ODM** | Mongoose | Modelado y conexión con MongoDB. |
| **Seguridad** | Bcrypt | Encriptación de contraseñas de usuarios. |
| **Autenticación** | JSON Web Token (JWT) | Generación y verificación de tokens para proteger rutas. |
| **Configuración** | Dotenv | Gestión de variables de entorno sensibles. |

---

## Arquitectura del Proyecto

El proyecto sigue una arquitectura en capas para la separación de responsabilidades (Modelo-Servicio-Controlador-Ruta):

| Carpeta | Rol Principal | Descripción |
| :--- | :--- | :--- |
| `src/services/` | **Lógica de Negocio y Persistencia** | Contiene toda la lógica CRUD, manipulación de datos y llamadas directas a Mongoose/MongoDB. |
| `src/controllers/` | **Manejo HTTP** | Reciben `req` y `res`, delegan el trabajo al Servicio, y gestionan la respuesta HTTP (códigos 200, 404, 500). Son ligeros. |
| `src/routes/` | **Definición de Rutas** | Mapea las URL a los Controladores correspondientes. Es donde se aplica el Middleware de JWT. |
| `src/models/` | **Esquemas de Datos** | Define la estructura de las colecciones de MongoDB. |
| `src/config/` | **Configuración DB** | Contiene el archivo `conexion.js` para inicializar la conexión a MongoDB. |

---

## Modelado de la Base de Datos

### Usuarios (`Users` - Colección para Autenticación)

| Campo | Tipo | Requerido | Nota |
| :--- | :--- | :--- | :--- |
| `email` | String | Sí | Único. Usado para iniciar sesión. |
| `password` | String | Sí | Almacenado **encriptado con bcrypt** (mediante un `pre-save hook`). |
| `nombre` | String | Sí | Nombre completo del usuario. |

### Categorías (`Categories`)

| Campo | Tipo | Requerido |
| :--- | :--- | :--- |
| `nombre` | String | Sí |
| `descripcion` | String | No |

### Productos (`Products`)

| Campo | Tipo | Requerido | Nota |
| :--- | :--- | :--- | :--- |
| `nombre` | String | Sí | |
| `descripcion` | String | Sí | |
| `precio` | Number | Sí | Debe ser positivo. |
| `stock` | Number | Sí | Cantidad disponible. |
| `categoria` | ObjectId | Sí | **Referencia** a la colección `Categories`. Se utiliza `populate` para la lectura. |

---

## Endpoints de la API

La base de la URL es `http://localhost:3000/api`.

| Categoría | Método | Ruta | Descripción | Seguridad |
| :--- | :--- | :--- | :--- | :--- |
| **Autenticación** | `POST` | `/api/auth/register` | Crea una nueva cuenta de usuario. | Pública |
| **Autenticación** | `POST` | `/api/auth/login` | Inicia sesión. Retorna el **JWT**. | Pública |
| **Productos** | `GET` | `/api/products` | Obtiene la lista completa de productos. **Incluye la categoría completa (`populate`)**. | Pública |
| **Productos** | `GET` | `/api/products/:id` | Obtiene un producto específico por ID. | Pública |
| **Productos** | `POST` | `/api/products` | Crea un nuevo producto. | **Requiere JWT** |
| **Productos** | `PUT` | `/api/products/:id` | Actualiza un producto por ID. | **Requiere JWT** |
| **Productos** | `DELETE` | `/api/products/:id` | Elimina un producto por ID. | **Requiere JWT** |
| **Categorías** | `GET` | `/api/categories` | Obtiene todas las categorías. | Pública |
| **Categorías** | `POST` | `/api/categories` | Crea una nueva categoría. | **Requiere JWT** |
| **Categorías** | `DELETE` | `/api/categories/:id` | Elimina una categoría. | **Requiere JWT** |

---

## Cómo Ejecutar el Proyecto (Manual de Uso)

### 1. Configuración del Entorno

1.  **Clona el repositorio:**
    ```bash
    git clone [https://github.com/arielluciano/proyecto-final-backend.git](https://github.com/arielluciano/proyecto-final-backend.git)
    cd proyecto-final-backend
    ```

2.  **Instalar Dependencias:**
    ```bash
    npm install
    ```

3.  **Configurar Variables de Entorno (.env):**
    Crea un archivo llamado `.env` en la raíz del proyecto y añade las siguientes variables, reemplazando los valores de ejemplo por los tuyos reales:

    | Variable | Descripción | **Valor de Ejemplo (¡REEMPLAZAR!)** |
    | :--- | :--- | :--- |
    | `PORT` | Puerto donde correrá el servidor. | `3000` |
    | `MONGO_URI` | Cadena de conexión a MongoDB. | `mongodb+srv://user-ariel:pass123@cluster.mongodb.net/APICRUDDB` |
    | `JWT_SECRET` | Clave secreta fuerte para firmar los tokens JWT. | `CLAVE_SECRETA_PERSONAL_2025_ARIEL` |

### 2. Inicio del Servidor

Ejecuta el servidor en modo desarrollo (con recarga automática de Nodemon):

```bash
npm run dev