# Portafolio de programador (Angular + Firebase)

## Empezar
1. `npm install`
2. `npm start` y abre http://localhost:4200
3. Edita `src/app/data/profile.ts` con tu nombre, proyectos, habilidades, experiencia y enlaces.
4. La foto de portada está en `public/juan-castro.png`.

## Publicar con GitHub Pages
1. Crea un repositorio en GitHub y sube esta carpeta al repositorio.
2. En el repositorio, abre **Settings → Pages** y selecciona **GitHub Actions** como origen de publicación.
3. Cada vez que subas cambios a `main` o `master`, GitHub compilará y publicará el portafolio.
4. El enlace aparecerá en **Settings → Pages** y tendrá el formato `https://TU-USUARIO.github.io/NOMBRE-DEL-REPOSITORIO/`.

El flujo de GitHub Actions está en `.github/workflows/deploy.yml`. Configura automáticamente la ruta base de Angular usando el nombre del repositorio.

## Conectar Firebase (opcional)
1. Crea un proyecto en la consola de Firebase, activa Firestore y registra una app web.
2. Pega tu configuración en `src/app/firebase.config.ts`.
3. Colecciones: `projects` y `testimonials` (mismos campos que en `profile.ts`, más un número `order`) y `messages` (las crea el formulario).
4. Para publicar el sitio con Firebase Hosting en lugar de GitHub Pages, instala `firebase-tools`, inicia sesión y ejecuta `firebase deploy`.

Sin configuración de Firebase el sitio usa los datos locales; el formulario solo enviará mensajes cuando Firebase esté conectado.
