# Guía de despliegue multi-nube — AulaViva

Este proyecto está configurado para desplegarse con un solo comando en **Firebase Hosting**, **Vercel**, **Netlify**, **Cloudflare** y automatizarse con **GitHub CLI / Actions**.

## 1. Publicar con enlace permanente (gratis y HTTPS)

Primero compila la app (ya verificado):

```bash
npm run build
```

Luego elige **cualquiera** de estos proveedores (no necesitas usar todos a la vez):

| Proveedor | Dominio permanente | Comando de despliegue |
| --- | --- | --- |
| **Vercel** | `*.vercel.app` | `npm run deploy:vercel` |
| **Netlify** | `*.netlify.app` | `npm run deploy:netlify` |
| **Cloudflare** | `*.workers.dev` / `*.pages.dev` | `npm run deploy:cloudflare` |
| **Firebase Hosting** | `*.web.app` | `npm run deploy:firebase -- --project TU_PROJECT_ID` |

*(En el primer uso de cada CLI se abrirá el navegador para iniciar sesión en tu cuenta.)*

## 2. Subir a GitHub y activar CI/CD automático

```bash
git add .
git commit -m "chore: initial AulaViva app and multi-cloud deploy configs"
gh auth login
gh repo create aulaviva --public --source=. --push
```

El flujo [deploy.yml](.github/workflows/deploy.yml) compila y valida automáticamente en cada `push` a `main`, y despliega en cualquier proveedor cuyos **Secrets** agregues en *Settings → Secrets and variables → Actions*:

- **Cloudflare**: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`
- **Vercel**: `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`
- **Netlify**: `NETLIFY_AUTH_TOKEN`, `NETLIFY_SITE_ID`
- **Firebase**: `FIREBASE_TOKEN`, `FIREBASE_PROJECT_ID`

## 3. Enlaces instantáneos estilo `.ship.place`

Los dominios `*.ship.place` pertenecen al servicio **`ship.page`** (subida instantánea de carpetas o archivos ZIP para compartir vistas previas). Puedes subir la carpeta `dist/` directamente en `https://ship.page/` para obtener una URL rápida; para un **dominio permanente que nunca caduque**, usa **Vercel**, **Netlify**, **Cloudflare** o **Firebase Hosting** de la tabla anterior.

## 4. Arquitectura Laravel (Backend opcional)

Actualmente **AulaViva** es una SPA estática (React + TypeScript + Vite), por lo que corre al 100% gratis en CDN global sin servidor PHP.

Si deseas convertirla en un proyecto **full-stack con Laravel** (por ejemplo: cuentas de docentes, guardado de fichas en base de datos, ranking de clase en tiempo real o API REST):

1. Instala PHP y Composer en Windows (con `winget`):
   ```powershell
   winget install PHP.PHP.8.3
   winget install Composer.Composer
   ```
2. Crea el backend Laravel dentro de `backend/`:
   ```bash
   composer create-project laravel/laravel backend
   ```
3. Conecta el frontend actual (Vite) con la API de Laravel vía `VITE_API_URL` (o sírvelo como SPA desde `public/` en Laravel).
   - Nota: Laravel requiere hosting con soporte PHP (como **Laravel Cloud**, **Render**, **Railway** o un VPS), mientras que el frontend estático `dist/` sigue funcionando en Vercel/Netlify/Cloudflare/Firebase.
