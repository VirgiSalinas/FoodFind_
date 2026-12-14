# 🍽️ KARU (FoodFind)

**KARU** es una app web para descubrir y reseñar platos de locales de comida de Corrientes. Cada persona puntúa platos (de 0,5 a 5 estrellas) y la app arma el promedio de cada plato y de cada local, y muestra el plato más elegido.

**FoodFind** es el nombre interno del proyecto.

| | URL |
|---|---|
| 🌐 Sitio publicado (Frontend) | <https://karu-ssar.vercel.app> |
| ⚙️ API publicada (Backend) | <https://karu-api-83co.onrender.com/api/salud> |
| 📦 Repositorio | <https://github.com/VirgiSalinas/FoodFind_> |

> ⏳ La API está en el plan gratuito de Render: si pasa un rato sin uso, se apaga y el primer pedido tarda hasta un minuto en responder. Si el sitio tarda en cargar, abrí primero el link de la API y esperá a que responda.

Este repositorio tiene dos proyectos:

- **Backend** (esta carpeta, la raíz): API REST con Node.js, Express, TypeScript y MongoDB. Se explica en este README.
- **Frontend** (carpeta [`frontend/`](frontend/README.md)): Next.js 16, React 19, TypeScript y Tailwind CSS. Tiene su propio README.

---

## 👀 Para probar el sitio publicado

La base del deploy tiene datos de ejemplo: 4 categorías, 6 locales, 20 platos y reseñas de 5 usuarios.

| Usuario | Contraseña | Rol |
|---|---|---|
| `lucia@correo.com` | `Clave1234` | usuario |
| `mateo@correo.com` | `Clave1234` | usuario |
| `sofia@correo.com` | `Clave1234` | usuario |
| `lucas@correo.com` | `Clave1234` | usuario |
| `valentina@correo.com` | `Clave1234` | usuario |

También existe un usuario administrador (`admin@correo.com`). Su contraseña no está en el repositorio: se pide al equipo.

Con una cuenta se puede publicar una reseña por plato (desde Inicio o desde el detalle de un local) y, en **Mi cuenta**, editar o borrar las reseñas propias.

---

## 🧰 Tecnologías del Backend

| Herramienta | Para qué se usa |
|---|---|
| **Node.js 20+** | Entorno para ejecutar JavaScript/TypeScript |
| **Express 5** | Servidor y rutas de la API |
| **TypeScript** + **tsx** | Tipado; `tsx` ejecuta el código sin compilar |
| **MongoDB Atlas** + **Mongoose** | Base de datos en la nube y modelos |
| **Zod** | Validación de los datos que llegan en cada pedido |
| **JWT** + **bcrypt** | Sesión con tokens y contraseñas encriptadas |
| **dotenv** + **cors** | Variables de entorno y permisos entre dominios |

---

## ✅ Requisitos previos

- [Node.js](https://nodejs.org/) versión 20 o superior (comprobar con `node -v`)
- [Git](https://git-scm.com/) (comprobar con `git --version`)
- Una base de MongoDB (por ejemplo, un cluster gratuito de MongoDB Atlas)

No hace falta instalar Express, Mongoose ni ninguna otra librería por separado: se instalan con `npm install`.

---

## 🚀 Puesta en marcha

### 1. Clonar el repositorio e instalar

```bash
git clone https://github.com/VirgiSalinas/FoodFind_.git
cd FoodFind_
npm install
```

### 2. Crear el archivo `.env`

```bash
# Mac / Linux / Git Bash
cp .env.example .env

# Windows (CMD)
copy .env.example .env
```

Completalo:

| Variable | Obligatoria | Para qué |
|---|---|---|
| `PORT` | No (por defecto 3000) | Puerto del servidor |
| `MONGODB_URI` | Sí | Cadena de conexión a MongoDB, con el nombre de la base antes del `?` |
| `JWT_SECRET` | Sí | Clave para firmar los tokens de sesión |
| `SEED_CONFIRMAR` | Solo para el seed | Tiene que valer `si` para que el seed corra |
| `SEED_ADMIN_PASSWORD` | Solo para el seed | Contraseña del usuario admin (de 8 a 72 caracteres) |

Si falta `MONGODB_URI` o `JWT_SECRET`, el servidor no arranca y avisa cuál falta.

> 🔒 El `.env` tiene contraseñas reales. **Nunca se sube a GitHub** (está en el `.gitignore`).

### 3. Cargar datos de ejemplo (opcional)

```bash
npm run seed
```

> ⚠️ **El seed borra todas las categorías, locales, platos, usuarios y reseñas de la base** antes de cargar los de ejemplo. Por eso solo corre si en el `.env` está `SEED_CONFIRMAR=si` y `SEED_ADMIN_PASSWORD` tiene una contraseña. Antes de borrar, muestra a qué base se conectó (`Base: …`). Después de usarlo, volvé a dejar `SEED_CONFIRMAR=` vacío.

Las portadas de los locales del seed están en `frontend/public/locales/`.

### 4. Levantar el servidor

```bash
npm run dev
```

En la terminal vas a ver:

```
Conectado a MongoDB
Servidor en http://localhost:3000
```

Abrí <http://localhost:3000/api/salud> y tiene que responder:

```json
{ "ok": true, "message": "FoodFind API funcionando" }
```

Para levantar también el Frontend, seguí el [README de `frontend/`](frontend/README.md). Corre en el puerto 3001, así que se pueden usar los dos a la vez.

---

## 📜 Comandos

| Comando | Qué hace |
|---|---|
| `npm run dev` | Levanta el servidor y lo reinicia solo al guardar un archivo |
| `npm start` | Levanta el servidor sin reinicio automático (es el que usa Render) |
| `npm run typecheck` | Revisa errores de TypeScript sin ejecutar nada |
| `npm run seed` | Borra la base y carga los datos de ejemplo (ver paso 3) |

---

## 🔌 Endpoints

Todas las rutas empiezan con `/api`.

- 🔑 = necesita sesión: header `Authorization: Bearer <token>` (el token lo devuelve el login).
- 👑 = además, el usuario tiene que tener rol `admin`.
- Los listados paginados aceptan `?pagina=` y `?limite=` (máximo 50) y responden `{ datos, pagina, limite, total, totalPaginas }`.

### Salud

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/salud` | Comprueba que la API responde |

### Autenticación

| Método | Ruta | Descripción |
|---|---|---|
| POST | `/auth/registro` | Crea una cuenta (`nombre`, `email`, `password`) |
| POST | `/auth/login` | Inicia sesión y devuelve `{ token, usuario }`. El token dura 1 día |
| GET | `/auth/perfil` 🔑 | Datos del usuario de la sesión |

### Categorías

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/categorias` | Lista las categorías |
| POST | `/categorias` 🔑👑 | Crea una categoría |
| PUT | `/categorias/:id` 🔑👑 | Edita una categoría |
| DELETE | `/categorias/:id` 🔑👑 | Borra una categoría (no se puede si tiene platos) |

### Locales

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/locales` | Lista los locales. Con `?categoria=<id>`, solo los que tienen platos de esa categoría |
| GET | `/locales/:id` | Un local con su promedio y su cantidad de reseñas |
| GET | `/locales/:id/categorias` | Categorías de los platos del local |
| GET | `/locales/:id/puntuacion` | Promedio y cantidad de reseñas del local |
| GET | `/locales/:id/destacado` | Plato con más reseñas del local (acepta `?categoria=<id>`). Responde 404 si todavía no hay reseñas |
| GET | `/locales/:id/resenas` | Reseñas del local, paginadas |
| POST | `/locales` 🔑👑 | Crea un local |
| PUT | `/locales/:id` 🔑👑 | Edita un local |
| DELETE | `/locales/:id` 🔑👑 | Borra un local |

### Platos

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/platos` | Lista los platos. Acepta `?local=<id>` y `?categoria=<id>` |
| GET | `/platos/:id` | Un plato con su puntaje |
| GET | `/platos/:id/puntuacion` | Promedio y cantidad de reseñas del plato |
| GET | `/platos/:id/resenas` | Reseñas del plato, paginadas |
| POST | `/platos` 🔑👑 | Crea un plato |
| PUT | `/platos/:id` 🔑👑 | Edita un plato |
| DELETE | `/platos/:id` 🔑👑 | Borra un plato |

### Reseñas

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/resenas/mias` 🔑 | Reseñas del usuario de la sesión, paginadas |
| POST | `/resenas` 🔑 | Crea una reseña (`plato`, `puntuacion` de 0,5 a 5 en pasos de 0,5, `comentario` de 10 a 200 caracteres). Una sola reseña por plato y por usuario |
| PATCH | `/resenas/:id` 🔑 | Edita la puntuación o el comentario de una reseña propia |
| DELETE | `/resenas/:id` 🔑 | Borra una reseña propia |

### Formato de los errores

```json
// 400: datos inválidos
{ "mensaje": "Los datos enviados no son válidos", "errores": [{ "campo": "email", "mensaje": "El email no es válido" }] }

// Resto (401, 403, 404, 409…)
{ "mensaje": "Ya reseñaste este plato. Podés editar tu reseña" }
```

---

## 📁 Estructura del proyecto

El Backend está organizado **por componente**, y cada componente sigue la arquitectura en capas: `routes → controller → service → dao → model`.

```
FoodFind_/
├── src/
│   ├── server.ts            # punto de entrada: conecta a MongoDB y levanta el servidor
│   ├── app.ts               # arma Express: middlewares, rutas y manejo de errores
│   ├── routes.ts            # junta las rutas de todos los componentes bajo /api
│   ├── config/
│   │   ├── env.ts           # lee y valida las variables de entorno
│   │   └── db.ts            # conexión a MongoDB
│   ├── middlewares/
│   │   ├── auth.ts          # verificarToken y soloAdmin
│   │   ├── validar.ts       # valida el body con un esquema de Zod
│   │   ├── validar-id.ts    # valida que :id sea un id de MongoDB
│   │   └── errores.ts       # ruta no encontrada y respuesta de errores
│   ├── utils/
│   │   ├── http-error.ts    # errores con su código HTTP
│   │   └── paginacion.ts    # ?pagina= y ?limite=, y la respuesta paginada
│   └── api/components/
│       ├── usuario/         # registro, login y perfil
│       ├── categoria/
│       ├── local/
│       ├── plato/
│       └── resena/          # reseñas, puntajes y plato destacado
│           ├── routes.ts      # endpoints y middlewares de cada uno
│           ├── controller.ts  # lee el pedido y arma la respuesta
│           ├── service.ts     # reglas de negocio
│           ├── dao.ts         # consultas a la base
│           ├── model.ts       # esquema de Mongoose
│           └── schema.ts      # validaciones de Zod
├── scripts/
│   └── seed.ts              # datos de ejemplo (ver "Cargar datos de ejemplo")
├── frontend/                # proyecto Next.js (tiene su propio README)
├── .env.example             # plantilla de variables (sí se sube)
├── package.json
└── tsconfig.json
```

---

## ☁️ Deploy

| Parte | Servicio | Configuración |
|---|---|---|
| Backend | **Render** (Web Service) | Raíz del repo · Build: `npm install` · Start: `npm start` · Variables: `MONGODB_URI` y `JWT_SECRET` |
| Frontend | **Vercel** | Root Directory: `frontend` · Variable: `API_URL=https://karu-api-83co.onrender.com/api` |
| Base de datos | **MongoDB Atlas** | Network Access abierto a `0.0.0.0/0`, porque Render no tiene una IP fija |

Los dos servicios publican solos cada vez que entra un cambio a `main`.

En Render no hay que cargar `PORT` (lo pone Render) ni `NODE_ENV`: `tsx` está en `devDependencies` y con `NODE_ENV=production` no se instalaría.

---

## 🌿 Cómo trabajamos en equipo

### Ramas

| Rama | Para qué es |
|---|---|
| `main` | Versión estable: lo que está publicado. Solo se actualiza con un Pull Request desde `develop` |
| `develop` | Rama de trabajo diario. De acá salen las ramas nuevas y acá vuelven con un Pull Request |
| `feature/...`, `fix/...` | Ramas temporales, una por tarea. Se borran después del merge |

`main` y `develop` están protegidas: no se puede hacer `git push` directo, todo entra por Pull Request con una aprobación, y no se pueden reescribir con `--force`.

### Flujo de una tarea

```bash
git checkout develop
git pull
git checkout -b feature/nombre-de-la-tarea

# … cambios y commits chicos …
git add <archivos>
git commit -m "feat: describe el cambio"

npm run typecheck
git push -u origin feature/nombre-de-la-tarea
```

En GitHub, abrí el Pull Request con **base: `develop`** (GitHub propone `main` por defecto) y avisá al grupo para que alguien lo revise.

Si `develop` cambió mientras trabajabas:

```bash
git checkout develop
git pull
git checkout feature/tu-rama
git merge develop
```

### Reglas

1. Nunca subir el `.env` ni `node_modules`. Antes de cada commit, `git status` no los tiene que mostrar.
2. Las dependencias nuevas se avisan al grupo y se suben con `package.json` y `package-lock.json`.
3. Las ramas siempre salen de `develop`, nunca de `main`.
4. Los imports de archivos propios llevan `.js` aunque el archivo sea `.ts` (el proyecto usa ES Modules):

   ```ts
   import { config } from "./config/env.js"; // ✅
   import { config } from "./config/env";    // ❌ da error
   ```

---

## 🆘 Problemas comunes

| Error | Causa probable | Solución |
|---|---|---|
| `Falta la variable de entorno …` | No existe el `.env` o le falta esa variable | Revisá el paso 2 |
| `bad auth : authentication failed` | Usuario o contraseña incorrectos en `MONGODB_URI` | Revisá la cadena de conexión |
| `ReplicaSetNoPrimary` o *timeout* al conectar | Tu IP no tiene permiso en Atlas | Agregala en *Network Access* |
| `Cannot find module 'express'` | Faltan dependencias | Corré `npm install` |
| `Cannot find module './algo'` | Falta la extensión en el import | Agregá `.js` (regla 4) |
| `EADDRINUSE: address already in use :::3000` | Ya hay un servidor corriendo | Cerrá la otra terminal o cambiá `PORT` |
| El seed dice "Para correrlo, poné SEED_CONFIRMAR=si" | Es la protección del seed | Ver el paso 3 |

---

## 👥 Equipo

Virginia Salinas · Gabriel Salas · Thomas Alvarado · Cecilia Romero