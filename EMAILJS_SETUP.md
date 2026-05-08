# 📧 Configuración de EmailJS para Cotizaciones

## 1. Crear Cuenta en EmailJS

1. Ve a [emailjs.com](https://www.emailjs.com/)
2. Haz clic en **Sign Up**
3. Crea una cuenta con tu correo

## 2. Obtener las Claves

### Public Key
1. Ve a **Account → API Keys**
2. Copia tu **Public Key**
3. Reemplaza en `QuotationForm.tsx`:
   ```typescript
   emailjs.init('YOUR_PUBLIC_KEY'); // ← Aquí
   ```

## 3. Crear un Servicio de Email

1. Ve a **Email Services**
2. Haz clic en **Add New Service**
3. Selecciona **Gmail** (o tu proveedor de email)
4. Sigue los pasos para conectar tu correo
5. Copia el **Service ID**
6. Reemplaza en `QuotationForm.tsx`:
   ```typescript
   'YOUR_SERVICE_ID', // ← Aquí
   ```

## 4. Crear una Plantilla de Email

1. Ve a **Email Templates**
2. Haz clic en **Create New Template**
3. Nombre: `Quotation Request`
4. En el contenido, usa estas variables:

```html
<h2>Nueva Cotización Recibida</h2>

<p><strong>Nombre:</strong> {{from_name}}</p>
<p><strong>Email:</strong> {{from_email}}</p>
<p><strong>Teléfono:</strong> {{phone}}</p>
<p><strong>Empresa:</strong> {{company}}</p>
<p><strong>Tipo de Proyecto:</strong> {{project}}</p>
<p><strong>Presupuesto:</strong> {{budget}}</p>

<h3>Mensaje:</h3>
<p>{{message}}</p>
```

5. En **To Email**, escribe: `devgamerpro@proton.me`
6. Guarda la plantilla
7. Copia el **Template ID**
8. Reemplaza en `QuotationForm.tsx`:
   ```typescript
   'YOUR_TEMPLATE_ID', // ← Aquí
   ```

## 5. Actualizar el Código

En `QuotationForm.tsx`, reemplaza:

```typescript
emailjs.init('YOUR_PUBLIC_KEY'); // Tu Public Key
await emailjs.send(
  'YOUR_SERVICE_ID',    // Tu Service ID
  'YOUR_TEMPLATE_ID',   // Tu Template ID
  {
    // ... datos del formulario
  }
);
```

## 6. Variables de Entorno (Opcional pero Recomendado)

Crea un archivo `.env`:

```
VITE_EMAILJS_PUBLIC_KEY=tu_public_key_aqui
VITE_EMAILJS_SERVICE_ID=tu_service_id_aqui
VITE_EMAILJS_TEMPLATE_ID=tu_template_id_aqui
```

Luego en `QuotationForm.tsx`:

```typescript
emailjs.init(import.meta.env.VITE_EMAILJS_PUBLIC_KEY);

await emailjs.send(
  import.meta.env.VITE_EMAILJS_SERVICE_ID,
  import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  { ... }
);
```

## 7. En Vercel

En Vercel Dashboard → Settings → Environment Variables, añade:

```
VITE_EMAILJS_PUBLIC_KEY = tu_public_key
VITE_EMAILJS_SERVICE_ID = tu_service_id
VITE_EMAILJS_TEMPLATE_ID = tu_template_id
```

## ✅ Prueba

1. Llena el formulario
2. Haz clic en "Enviar Cotización"
3. Revisa tu correo en `devgamerpro@proton.me`

¡Listo! 🚀
