# Proyecto Final – Node.js

API REST para administrar el catálogo de productos de una tienda: permite listar, consultar, crear y eliminar productos guardados en **Firestore** (Firebase). Las rutas de productos están protegidas con **JWT**: hay que iniciar sesión para obtener un token.

**Autor:** Alex Makowiecki

**API en producción:** https://proyecto-final-node-bay.vercel.app

> [!NOTE]
> **Uso de IA.** En el desarrollo se utilizó Claude (Anthropic) como herramienta de apoyo.
>
> **Realizado por el autor:** escritura de todo el código del proyecto, siguiendo las clases del curso; configuración de Firebase/Firestore, GitHub y Vercel; corrección de los errores detectados en las revisiones.
>
> **Con asistencia de IA:** explicaciones de conceptos que requerían profundidad (como el funcionamiento de JWT), revisión y prueba del código, y redacción de este README.

---

## Tecnologías

- **Node.js** con ES Modules
- **Express**: servidor y rutas
- **cors**: permite peticiones desde otros orígenes
- **body-parser**: lectura del body en JSON
- **dotenv**: variables de entorno
- **Firebase / Firestore**: base de datos en la nube
- **jsonwebtoken**: autenticación con JWT
- **Vercel**: despliegue

## Uso de la API

### 1. Obtener un token

```
POST /auth/login
Content-Type: application/json

{
  "email": "user@email.com",
  "password": "123"
}
```

Respuesta:

```json
{ "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." }
```

El token vence a la **hora** de generado.

### 2. Usar el token

Las rutas de productos requieren el token en el header `Authorization`:

```
Authorization: Bearer <token>
```

En Postman: pestaña **Authorization** → tipo **Bearer Token** → pegar el token.

### Endpoints

| Método | Ruta | Protegida | Descripción |
|---|---|---|---|
| `POST` | `/auth/login` | No | Devuelve un token si las credenciales son válidas |
| `GET` | `/api/products` | Sí | Devuelve todos los productos |
| `GET` | `/api/products/:id` | Sí | Devuelve el producto con ese id |
| `POST` | `/api/products/create` | Sí | Crea un producto con los datos del body |
| `DELETE` | `/api/products/:id` | Sí | Elimina el producto con ese id |

Los ids son los que genera Firestore (por ejemplo, `1zwMggY26ElccqZpZVtl`). Se pueden ver en la respuesta de `GET /api/products`.

### Crear un producto

```
POST /api/products/create
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Mate",
  "price": 3500,
  "category": "hogar"
}
```

Los tres campos son obligatorios. `price` tiene que ser un número mayor o igual a 0. Responde `201` con el producto creado y su id.

## Manejo de errores

Todos los errores responden en JSON con un campo `message`.

| Código | Cuándo |
|---|---|
| `400` | Faltan datos o son inválidos (login sin email o password; producto sin `name`, `category` o con `price` inválido) |
| `401` | Credenciales incorrectas en el login, o pedido a una ruta protegida sin token |
| `403` | El token es inválido, fue alterado o venció |
| `404` | La ruta no existe, o no hay un producto con ese id |
| `500` | Error al comunicarse con Firestore |

## Correrlo en local

**Requisitos:** Node.js 24.12 o superior (lo pide la versión de Firebase utilizada) y un proyecto de Firebase con una colección `products` en Firestore.

```bash
git clone https://github.com/AlexMakowiecki/proyecto-final-node.git
cd proyecto-final-node
npm install
```

Crear un archivo `.env` en la raíz con estas variables (los valores de Firebase están en la configuración de la app web del proyecto de Firebase):

```
FIREBASE_API_KEY=
FIREBASE_AUTH_DOMAIN=
FIREBASE_PROJECT_ID=
FIREBASE_STORAGE_BUCKET=
FIREBASE_MESSAGING_SENDER_ID=
FIREBASE_APP_ID=
JWT_SECRET_KEY=
```

Iniciar el servidor:

```bash
npm run start
```

La API queda disponible en `http://localhost:3000`.

## Estructura del proyecto

```
├── index.js                  # Configuración del servidor (CORS, body-parser, routers, 404)
├── vercel.json               # Configuración del despliegue en Vercel
└── src/
    ├── routes/               # Rutas: qué controlador atiende cada pedido
    ├── controllers/          # Leen el pedido y deciden la respuesta y el código de estado
    ├── services/             # Lógica de negocio (validación de credenciales, acceso a productos)
    ├── models/               # Acceso a Firestore
    ├── data/                 # Conexión con Firebase
    ├── middlewares/          # Verificación del token JWT
    └── utils/                # Generación de tokens
```