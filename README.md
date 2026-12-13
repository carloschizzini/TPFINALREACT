# ¡Viva Argentina!

Trabajo final de React: tienda de artículos inspirados en la bandera argentina. Usa React, Vite, React Router, Context API, Firebase Authentication y Cloud Firestore.

## Ejecutar localmente

1. Instalar Node.js y ejecutar `npm install`.
2. Ejecutar `npm run dev` y abrir la dirección que indica Vite.

## Configurar Firebase

1. La configuración pública de la aplicación web está en `src/firebase/config.js`, como en el ejemplo del curso. Si se usa otro proyecto, reemplazarla por su configuración.
2. Activar Authentication con el proveedor **correo electrónico/contraseña**.
3. Crear una base Cloud Firestore y publicar las reglas de `firestore.rules`. El archivo contiene el UID del administrador de este proyecto; si se utiliza otro proyecto, reemplazarlo por el UID correspondiente y usar el mismo valor en `src/firebase/config.js`.
4. Crear en Authentication el usuario de evaluación `admin@gmail.com` con la contraseña `admin123`, según la consigna. Esta cuenta es exclusivamente para el trabajo académico y no debe utilizarse para una tienda real.
5. Iniciar sesión con esa cuenta y cargar productos desde el panel. La colección utilizada es `productos`.

Las reglas de Firestore restringen las escrituras al UID del administrador; ocultar el panel en React por sí solo no alcanza. Como las credenciales de evaluación son públicas, cualquier persona que las conozca puede iniciar sesión como administrador y modificar los productos. No utilizar esta configuración para una tienda real.

## Netlify

Conectar el repositorio y desplegar. El comando de compilación es `npm run build` y la carpeta de publicación es `dist`; `netlify.toml` incluye la redirección necesaria para React Router. Agregar el dominio de Netlify a los dominios autorizados de Firebase Authentication. La configuración web de Firebase es pública y no debe confundirse con claves privadas de servidor.

## Funcionalidades

Catálogo con búsqueda y paginación, detalle de producto, carrito con Context API, registro e ingreso con Firebase, y panel protegido con alta, edición y eliminación de productos. El carrito es una demostración: no procesa pagos ni crea pedidos reales.
