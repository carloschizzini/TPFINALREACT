# ¡Viva Argentina!

Trabajo final de React: tienda de artículos inspirados en la bandera argentina. Usa React, Vite, React Router, Context API, Firebase Authentication y Cloud Firestore. La grilla y el modal usan React-Bootstrap; también se utilizan styled-components, React Icons y React Helmet para los títulos y descripciones de las páginas.

## Ejecutar localmente

1. Instalar Node.js y ejecutar `npm install`.
2. Ejecutar `npm run dev` y abrir la dirección que indica Vite.

## Configurar Firebase

1. La configuración pública de la aplicación web está en `src/firebase/config.js`, como en el ejemplo del curso. Si se usa otro proyecto, reemplazarla por su configuración.
2. Activar Authentication con el proveedor **correo electrónico/contraseña**.
3. Crear una base Cloud Firestore y publicar las reglas de `firestore.rules`. El archivo contiene el UID del administrador de este proyecto; si se utiliza otro proyecto, reemplazarlo por el UID correspondiente y usar el mismo valor en `src/firebase/config.js`.
4. Crear en Authentication el usuario de evaluación `admin@gmail.com` con la contraseña `admin123`, según la consigna. Esta cuenta es exclusivamente para el trabajo académico y no debe utilizarse para una tienda real.
5. Iniciar sesión con esa cuenta y cargar productos desde el panel. La colección utilizada es `productos`.

## Subir imágenes con ImgBB

El formulario permite seleccionar una imagen desde la computadora. Siguiendo el ejemplo de clase, la aplicación la sube a ImgBB y guarda en Firestore la dirección que recibe. Para habilitarlo, crear una clave propia de ImgBB y configurar `VITE_IMGBB_API_KEY` en un archivo `.env.local` para desarrollo y en las variables de Netlify para el despliegue. Al editar un producto se conserva su imagen si no se selecciona otra.

La variable `VITE_IMGBB_API_KEY` se incluye en el código que recibe el navegador, aunque se configure en Netlify: cualquier visitante puede verla y usarla. Usar únicamente una clave destinada a este trabajo de demostración, sin datos sensibles ni privilegios adicionales.

Las reglas de Firestore restringen las escrituras al UID del administrador; ocultar el panel en React por sí solo no alcanza. Como las credenciales de evaluación son públicas, cualquier persona que las conozca puede iniciar sesión como administrador y modificar los productos. No utilizar esta configuración para una tienda real.

## Netlify

Conectar el repositorio y desplegar. El comando de compilación es `npm run build` y la carpeta de publicación es `dist`; `netlify.toml` incluye la redirección necesaria para React Router. Agregar el dominio de Netlify a los dominios autorizados de Firebase Authentication. La configuración web de Firebase es pública y no debe confundirse con claves privadas de servidor.

## Funcionalidades

Catálogo con búsqueda y paginación, detalle de producto, carrito con Context API, registro e ingreso con Firebase, y panel protegido con alta, edición y eliminación de productos. El stock es un número entero que se configura en el panel. El carrito limita las cantidades al stock disponible y se ajusta cuando este cambia, pero no reserva unidades ni descuenta inventario: es una demostración sin pedidos ni pagos reales.

Al recorrer el catálogo sin buscar, Firebase entrega seis productos por página y uno adicional para detectar si existe una página siguiente. La búsqueda por fragmentos de nombre o categoría consulta el catálogo completo y filtra en el navegador, ya que Firestore no ofrece búsqueda de texto libre. Para un catálogo muy grande se podría incorporar un servicio de búsqueda específico.
