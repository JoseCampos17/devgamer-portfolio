# DevGamer Portfolio - Frontend

Frontend React para DevGamer Portfolio. Construido con Vite, React 19 y TailwindCSS.

## 📋 Requisitos

- Node.js 22+
- pnpm 10.4.1+

## 🚀 Instalación

```bash
pnpm install
```

## ⚙️ Configuración

Crea un archivo `.env` en la raíz del proyecto:

```env
VITE_API_URL=http://localhost:3000
```

### Variables de Entorno

| Variable | Descripción | Ejemplo |
|----------|-------------|---------|
| `VITE_API_URL` | URL del backend | `http://localhost:3000` o `https://api.tudominio.com` |

## 🔨 Desarrollo

```bash
pnpm run dev
```

El servidor de desarrollo correrá en `http://localhost:5173`

## 🏗️ Build

```bash
pnpm run build
```

Genera la carpeta `dist/` con el código compilado listo para producción.

## 👀 Preview

```bash
pnpm run preview
```

Visualiza la build de producción localmente.

## 🎨 Estructura del Proyecto

```
src/
├── components/        # Componentes React
├── pages/            # Páginas
├── hooks/            # Custom hooks
├── lib/              # Utilidades
├── styles/           # Estilos globales
└── App.tsx           # Componente raíz
```

## 🔗 Conectar con Backend

El frontend se conecta al backend a través de la variable `VITE_API_URL`.

### Desarrollo Local

```env
VITE_API_URL=http://localhost:3000
```

### Producción

```env
VITE_API_URL=https://api.tudominio.com
```

## 📦 Deployment en Vercel

### Opción 1: Conectar GitHub

1. Pushea tu código a GitHub
2. Ve a [vercel.com](https://vercel.com)
3. Haz clic en **"New Project"**
4. Selecciona tu repositorio
5. Configura las variables de entorno
6. Haz clic en **"Deploy"**

### Opción 2: CLI de Vercel

```bash
npm install -g vercel
vercel
```

### Variables de Entorno en Vercel

En Vercel Dashboard → Settings → Environment Variables:

```
VITE_API_URL=https://api.tudominio.com
```

## 🎯 Características

- ✅ React 19 con hooks
- ✅ Vite para build rápido
- ✅ TailwindCSS para estilos
- ✅ tRPC para comunicación con backend
- ✅ Framer Motion para animaciones
- ✅ Radix UI para componentes accesibles
- ✅ TypeScript para type safety

## 🔍 Troubleshooting

### Error de conexión al backend

```
Error: Failed to fetch from API
```

- Verifica que `VITE_API_URL` sea correcto
- Asegúrate de que el backend esté corriendo
- Comprueba que no haya CORS issues

### Build falla

```
Error: Cannot find module
```

- Ejecuta `pnpm install` nuevamente
- Borra `node_modules` y `.pnpm-store`, luego reinstala
- Verifica que estés usando Node 22+

### Estilos no se aplican

- Ejecuta `pnpm run build` nuevamente
- Limpia la caché del navegador (Ctrl+Shift+Del)
- Verifica que TailwindCSS esté correctamente configurado

## 📝 Licencia

MIT
