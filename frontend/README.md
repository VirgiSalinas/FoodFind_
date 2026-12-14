# KARU · Frontend

Frontend de **KARU** (nombre interno: FoodFind), una app para descubrir y reseñar platos de locales de comida de Corrientes.

## Stack

- Next.js 16 (App Router) · React 19 · TypeScript
- Tailwind CSS 4
- Zustand (estado global: usuario de la sesión)
- Axios (pedidos al Backend, solo desde el servidor)

## Requisitos

- Node.js 20.9 o superior
- El Backend corriendo (está en la raíz de este repositorio)

## Cómo correrlo

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

El Frontend corre en **http://localhost:3001**. El Backend usa el puerto 3000, así que se pueden levantar los dos a la vez.

## Variables de entorno

| Variable | Ejemplo | Para qué |
|---|---|---|
| `API_URL` | `http://localhost:3000/api` | URL del Backend, con `/api` al final. La usa solo el servidor de Next |

Sin `API_URL`, la app no arranca. En producción va la URL del Backend publicado.

## Scripts

| Comando | Qué hace |
|---|---|
| `npm run dev` | Modo desarrollo en el puerto 3001 |
| `npm run build` | Compila para producción |
| `npm start` | Sirve la versión compilada en el puerto 3001 |
| `npm run lint` | Revisa el código con ESLint |

## Páginas

| Ruta | Página | Necesita sesión |
|---|---|---|
| `/` | Inicio: locales mejor puntuados y reseñas | No |
| `/locales/[id]` | Detalle del local: platos, puntajes y reseñas | No (para reseñar, sí) |
| `/login` | Ingresar | No |
| `/registro` | Crear cuenta | No |
| `/mi-cuenta` | Perfil y mis reseñas (editar y borrar) | Sí |

## Sesión

- El token se guarda en una cookie `httpOnly` (`karu-token`) que dura 1 día. El JavaScript del navegador no la puede leer.
- Login, registro y cierre de sesión son Server Actions (`src/app/(auth)/acciones.ts`), usados con `useActionState`.
- `src/proxy.ts` manda a `/login` a quien entra a `/mi-cuenta` sin sesión.
- Si el Backend responde 401 con un token vencido, se redirige a `/login?sesion=vencida`.

## Estructura

```
src/
├── app/
│   ├── (auth)/         Login, Registro y sus Server Actions
│   └── (principal)/    Inicio, Detalle del local y Mi cuenta (con Navbar y Footer)
├── components/         Componentes por pantalla y ui/ (Boton, CampoTexto, Alerta…)
├── lib/                api.ts (Axios), sesion.ts, formato.ts
├── store/              useSesionStore (Zustand)
├── tipos/              Tipos según las respuestas del Backend
└── datos/              Datos de ejemplo
```

## Deploy

Publicado en **Vercel**: <https://karu-ssar.vercel.app>

Root Directory `frontend` y la variable `API_URL=https://karu-api-83co.onrender.com/api` (el Backend en Render).

## Equipo

Virginia Salinas · Gabriel Salas · Thomas Alvarado · Cecilia Romero