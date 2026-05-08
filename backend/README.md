# DevGamer Portfolio - Backend API

Backend simple compatible con Vercel para DevGamer Portfolio.

## 🚀 Endpoints

### Health Check
- `GET /api/health` - Verifica que el API esté funcionando

### Users
- `GET /api/users` - Obtiene todos los usuarios
- `POST /api/users` - Crea un nuevo usuario
- `GET /api/users/:id` - Obtiene un usuario específico

### Quotations
- `GET /api/quotations` - Obtiene todas las cotizaciones
- `POST /api/quotations` - Crea una nueva cotización

## 📦 Instalación

```bash
pnpm install
```

## 🔨 Desarrollo

```bash
pnpm run dev
```

El API correrá en `http://localhost:3000`

## 🚀 Deployment en Vercel

1. Pushea a GitHub
2. Ve a [vercel.com](https://vercel.com)
3. Conecta tu repositorio
4. Selecciona la carpeta `backend`
5. Deploy automático

## 📝 Ejemplo de uso

```bash
# Health check
curl https://tu-api.vercel.app/api/health

# Crear usuario
curl -X POST https://tu-api.vercel.app/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Juan","email":"juan@example.com"}'

# Obtener usuarios
curl https://tu-api.vercel.app/api/users
```

## 🎯 Características

- ✅ Compatible con Vercel
- ✅ CORS habilitado
- ✅ API REST simple
- ✅ Sin dependencias complejas
- ✅ Listo para producción
