# Tienda Tech

## Descripción
Este proyecto es la estructura base de un sitio web de e-commerce desarrollado con React y Vite. Se trata de una tienda de venta de insumos tecnológicos.

## Tecnologías utilizadas
- React 19
- Vite
- JavaScript
- React Icons
- Git y GitHub
- Firebase
- React Router

## Instrucciones para instalar y ejecutar el proyecto
1. Clonar el repositorio:
   ```bash
   git clone https://github.com/jaracj/ecommerce_tech
   ```

2. Ingresar a la carpeta del proyecto

   // En mi PC lo arme bajo "tienda-tech", pero al repo lo cree como "ecommerce_tech"
   ```bash
   cd ecommerce_tech
   ```

3. Instalar las dependencias
   ```bash
   npm install
   ```
4. Crear archivo .env con las variables del .env.example 

5. Ejecutar servidor
   ```bash
   npm run dev
   ```

## Simulación de carga asíncrona de datos

Para simular una API real, el proyecto incluye un módulo de mock (`src/mock/asyncMock.js`) que exporta dos funciones asíncronas:

### `getProducts()`
- Retorna una **Promise** que se resuelve después de **2 segundos** (`setTimeout` de 2000ms).
- Devuelve un array de **5 productos** con la siguiente estructura:
  ```js
  {
    id: Number,
    name: String,
    description: String,
    price: Number,
    category: String,
    img: String,
    stock: Number
  }
  ```

### `getProductById(productId)`
- Retorna una **Promise** que se resuelve después de **1 segundo** (`setTimeout` de 1000ms).
- Busca el producto por `id` en el mismo array.
- Si lo encuentra: **resuelve** con el objeto producto.
- Si no existe: **rechaza** con `Error("Producto no encontrado")`.

### Flujo de carga en la aplicación
1. **ItemListContainer**: Al montarse, usa `useEffect` para llamar a `getProducts()`.
   - Mientras la promesa no resuelve: muestra **"Cargando productos..."**.
   - Si resuelve: guarda los productos en estado (`useState`) y renderiza `<ItemList>`.
   - Si rechaza: muestra un **mensaje de error visible** al usuario.

2. **ItemList**: Recibe el array de productos por `props` y usa `.map()` para renderizar cada `<Item key={product.id} />`.

3. **Item**: Componente de presentación que muestra la tarjeta del producto (imagen, nombre, precio, stock).

4. **ItemDetailContainer**: Similar, usa `getProductById(id)` y muestra estado de carga / error / detalle del producto.

## Módulo 5: Navegación con React Router

En esta entrega se implementó la navegación completa de la tienda usando `react-router-dom`.

### Se agregó:

- **react-router-dom**: Se instaló para manejar las rutas de la aplicación.
- **Layout con rutas anidadas**: Se creó un componente `Layout.jsx` que mantiene el Navbar y un Footer visibles en todas las páginas usando `<Outlet />`.
- **Rutas dinámicas**:
  - `/` -> Página de inicio, muestra todos los productos.
  - `/category/:categoryId` -> Filtra productos por categoría (procesadores, memorias, almacenamiento, placas de video).
  - `/item/:id` -> Muestra el detalle de un producto específico usando `useParams` para capturar el ID de la URL.
  - `*` → Ruta comodín que muestra un componente `NotFound` (Error 404) cuando la URL no existe.
- **Navegación sin recargas**: Se reemplazaron todas las etiquetas `<a>` por `<NavLink>` en el Navbar y `<Link>` en las tarjetas de producto, para que la navegación sea interna y no recargue la página.
- **Filtrado por categoría**: Se agregó la función `getProductsByCategory` al mock, y el `ItemListContainer` ahora usa `useParams` para detectar si hay una categoría en la URL y filtrar los productos automáticamente.
- **Detalle dinámico**: El `ItemDetailContainer` ahora captura el ID desde la URL con `useParams` en lugar de tener un ID hardcodeado.

## Módulo 6: Carrito de Compras con Context API

En esta entrega se le dio dinmica al carrito de compras usando Context API, para que la "cantidad" de lo que el usuario elige se guarde y se pueda ver en cualquier parte de la app sin perderse al cambiar de página.

### Agregue:

- **CartContext**: Se creó un archivo nuevo que guarda la lista del carrito y tiene las funciones para agregar productos, sacarlos por ID o vaciar todo el carrito.
- **CartProvider**: Se envolvió la aplicación en `main.jsx` con este proveedor para que el estado del carrito esté disponible en toda la aplicación.
- **CartWidget dinámico**: Ahora el ícono del carrito en el Navbar muestra la cantidad real de productos. Si el carrito está vacío, el numerito no se muestra. Además, ahora es un link que lleva directo a la vista del carrito.
- **Integración en Detalle**: Al agregar un producto desde el detalle, se guarda en el contexto. Si el producto ya está en el carrito, aparece un botón extra que dice "Terminar mi compra" y te lleva a revisar el pedido.
- **Vista del Carrito (`/cart`)**: Se armó una página nueva donde:
  - Si no hay productos, muestra un mensaje invitando a volver a la tienda.
  - Si hay productos, muestra una lista con la foto, nombre, cantidad, precio unitario y el subtotal de cada uno.
  - Muestra el precio total de toda la compra.
  - Tiene botones para eliminar productos individuales o vaciar el carrito por completo, y un botón de "Finalizar compra".

## Módulo 7: Integración con Firebase

En esta entrega se reemplazaron los datos simulados por Cloud Firestore, se incorporó autenticación de usuarios con Firebase Authentication y se registran las órdenes de compra en Firestore.

### Se agregó:

- **Configuración de Firebase** (`src/firebase/config.js`): inicializa Firebase con variables de entorno y exporta `db` y `auth`.
- **Catálogo en Firestore** (`src/firebase/products.js`): `ItemListContainer` obtiene todos los productos o filtra por categoría con `query` y `where`. `ItemDetailContainer` obtiene un producto por ID con `doc` y `getDoc`. Se eliminó el mock local.
- **AuthContext**: expone el usuario actual, `register`, `login`, `logout` y un estado `loading`. Usa `onAuthStateChanged` para mantener la sesión al recargar la página.
- **Vistas de autenticación**: `/login` y `/register`, con mensajes de error claros. El Navbar muestra el email del usuario y un botón para cerrar sesión.
- **Checkout protegido** (`/checkout`): redirige a `/login` si no hay usuario autenticado y al catálogo si el carrito está vacío. Incluye formulario de entrega con validaciones.
- **Órdenes** (`src/firebase/orders.js`): se guardan en la colección `orders` con `addDoc` y `serverTimestamp()`. Se muestra el ID de la orden y el carrito se vacía solo si la orden se creó correctamente.
- **Reglas de seguridad** (`firestore.rules`): solo usuarios autenticados pueden crear órdenes.
- **Estados de carga y errores** en catálogo, detalle, registro, inicio de sesión y generación de órdenes.

### Colecciones de Firestore

- **products**: catálogo de la tienda.
- **orders**: órdenes de compra generadas desde el checkout.

## Entrega Final

En esta entrega se sube a Vercel el proyecto final, integracion de todos los modulos trabajados durante el curso.