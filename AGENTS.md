# AGENTS.md — ByteMarket

Guía de trabajo para agentes de IA y desarrolladores que colaboren en este repositorio.

---

## 1. Contexto del proyecto

**ByteMarket** es el frontend de una tienda de hardware y componentes de computadora. El objetivo es construir una aplicación web moderna, escalable e interactiva con **React** y **Next.js**, priorizando la separación de componentes, el manejo del estado y una **arquitectura en capas** limpia.

## 2. Reglas de idioma

- **Todo el código y la interfaz van en inglés**: nombres de carpetas, archivos, variables, funciones, componentes, comentarios y textos visibles para el usuario.
- **La documentación en Markdown (`.md`) se escribe en español**: este archivo, `README.md`, `architecture.md`, etc.

## 3. Stack técnico

| Área | Tecnología |
|---|---|
| Framework | Next.js (App Router) |
| UI | React |
| Lenguaje | TypeScript |
| Estilos | Tailwind CSS |
| Estado del carrito | React Context + `localStorage` |

## 4. Fuente de datos

Los productos se consumen desde la **Fake Store API** (`https://fakestoreapi.com/products`).

Consideraciones:

- La respuesta de la API se tipa como **DTO** y nunca se usa directamente en la UI: siempre pasa por un **mapper** que la convierte al **modelo de dominio**.
- Para usar `next/image` con las imágenes remotas hay que registrar el dominio en `next.config.ts` mediante `images.remotePatterns`.
- **Decisión tomada:** solo se consume la categoría `electronics` de Fake Store API (`https://fakestoreapi.com/products/category/electronics`). Las demás categorías (`jewelery`, `men's clothing`, `women's clothing`) se descartan por no corresponder al dominio de una tienda de hardware.
- **Categorías propias de ByteMarket:** como `electronics` devuelve una sola categoría plana, el mapper asigna a cada producto una categoría interna de ByteMarket (`Storage`, `Monitors`, `Components`, `Peripherals`) a partir de su `id` o de palabras clave en el `title`. Esta categoría derivada vive en `ProductModel`, no en `ProductDTO`, y es la que alimenta el filtro por categoría.
- **Volumen de datos:** `electronics` devuelve pocos productos (discos duros, SSDs y monitores), suficiente para demostrar filtros y ordenamiento pero escaso para poblar el catálogo. Si se necesita más inventario, se puede extender con un `db.ts` local que respete la misma forma de `ProductDTO` y se una al resultado dentro de `product.service.ts`, sin que la UI note la diferencia.

## 5. Arquitectura en capas

La regla base es que **cada capa solo conoce a la que tiene debajo**:

```
app (rutas) → components → services → mappers → dtos / API
```

- **`app/`**: únicamente rutas, layouts y páginas. No contiene lógica de negocio.
- **`modules/`**: módulos de dominio organizados por *feature*. Cada uno agrupa sus DTOs, modelos, mappers, servicios y componentes.
- **`shared/`**: código transversal reutilizable por cualquier módulo.

### Estructura de carpetas objetivo

```
bytemarket-frontend/
├── AGENTS.md
├── architecture.md
├── middleware.ts                     # Protección de rutas privadas (placeholder, sin uso hasta que haya auth)
├── src/
│   ├── app/                          # SOLO rutas, layouts y páginas (App Router)
│   │   ├── layout.tsx                # Layout raíz (Header, Footer, providers)
│   │   ├── page.tsx                  # Home (destacados, categorías)
│   │   ├── globals.css
│   │   └── catalog/
│   │       ├── page.tsx              # Listado de productos (usa ProductService + searchParams)
│   │       └── [id]/
│   │           └── page.tsx          # Ficha de un producto
│   │
│   ├── modules/                      # Módulos de dominio (feature-based)
│   │   ├── products/
│   │   │   ├── dtos/
│   │   │   │   └── product.dto.ts        # Forma cruda tal como llega de Fake Store API
│   │   │   ├── models/
│   │   │   │   └── product.model.ts      # Forma de dominio que consume la UI
│   │   │   ├── mappers/
│   │   │   │   └── product.mapper.ts     # ProductDTO -> ProductModel
│   │   │   ├── services/
│   │   │   │   └── product.service.ts    # getAllProducts, getProductById, getProductsByCategory...
│   │   │   └── components/
│   │   │       ├── ProductCard.tsx
│   │   │       ├── ProductGrid.tsx
│   │   │       └── ProductFilters.tsx    # Client component (maneja searchParams)
│   │   │
│   │   └── cart/                         # Carrito de compras
│   │       ├── models/
│   │       │   └── cart-item.model.ts    # Sin dtos/mappers: el carrito nace de ProductModel
│   │       │                             # y de la interacción del usuario, no de una fuente externa
│   │       ├── services/
│   │       │   └── cart.service.ts       # Funciones puras: addToCart, removeFromCart,
│   │       │                             # increaseQuantity, decreaseQuantity, getCartCount, getCartTotal
│   │       ├── context/
│   │       │   └── CartContext.tsx       # CartProvider + useCart(): estado persistido en localStorage
│   │       └── components/
│   │           ├── CartWidget.tsx        # Ícono + badge en el Header, abre/cierra el panel
│   │           ├── CartPanel.tsx         # Panel desplegable: lista de ítems, total, vaciar carrito
│   │           └── CartItemRow.tsx       # Fila de un ítem: cantidad +/-, eliminar
│   │
│   ├── shared/                       # Código compartido reutilizable
│   │   ├── components/               # UI genérica (Button, Input, Modal, DataTable)
│   │   ├── dtos/
│   │   │   └── pagination.dto.ts     # DTOs generales (paginación, meta)
│   │   ├── services/
│   │   │   └── http-client.ts        # Cliente HTTP base (wrapper de fetch)
│   │   └── utils/
│   │       └── formatters.ts         # Formateo de moneda, fechas y slugs
│   │
│   └── hooks/                        # Custom hooks compartidos entre módulos
│
├── public/
│   └── images/
│
├── next.config.ts
├── tsconfig.json
└── package.json
```

## 6. Requerimientos funcionales

### 6.1 Catálogo y filtros

- Cada tarjeta de producto debe mostrar como mínimo: **imagen, nombre, descripción breve (o especificaciones) y precio**.
- Barra de filtros funcional que permita, como mínimo:
  - Filtrar por **categoría**.
  - Ordenar por **precio** (mayor a menor y menor a mayor).
- El catálogo debe actualizarse **en tiempo real** al aplicar cualquier filtro.

### 6.2 Carrito de compras

- Cada tarjeta incluye un botón para agregar al carrito.
- Al agregar un producto que ya existe en el carrito **no se duplica**: se incrementa su propiedad `quantity`.
- El carrito (ruta aparte, drawer lateral o modal) permite:
  - Editar cantidades con botones `+` / `-`.
  - Eliminar productos, ya sea automáticamente al llegar a cero o mediante un botón de eliminar.
- El **total a pagar** se recalcula instantáneamente ante cualquier mutación del carrito.

### 6.3 Diseño responsivo

- Toda la aplicación debe ser responsiva.
- El diseño se adapta correctamente a móviles, tablets y escritorio, sin desbordamientos de contenido.

## 7. Convenciones de código

- **Componentes**: `PascalCase.tsx`. **Servicios, mappers, modelos y DTOs**: `kebab-case.ts` con sufijo (`product.service.ts`).
- Los componentes son *server components* por defecto; usar `"use client"` solo cuando se requiera estado, efectos o eventos del navegador.
- La lógica del carrito vive en `cart.service.ts` como **funciones puras**; el contexto solo orquesta el estado.
- Nada de llamadas a `fetch` dentro de los componentes: siempre a través de la capa de servicios.


<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
