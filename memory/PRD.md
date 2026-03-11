# Glenia y Macondo - PRD

## Problema Original
Catálogo digital de productos tipo e-commerce para un emprendimiento de moda y artesanía colombiana ("Glenia y Macondo") ubicado en Australia para la comunidad latina. Diseño inspirado en la cultura caribeña colombiana con estética artesanal.

## User Personas
1. **Comunidad Latina en Australia** - Buscan productos que les recuerden su cultura colombiana
2. **Amantes del Arte Colombiano** - Interesados en artesanía wayuu, turbantes, accesorios culturales
3. **Lectores de Literatura Colombiana** - Fans de Gabriel García Márquez y literatura latinoamericana

## Core Requirements
- Catálogo de productos por categorías (Ropa, Accesorios, Bolsos, Libros)
- URLs amigables para SEO (/producto/[slug])
- Integración WhatsApp con mensaje automático
- Carrito de compras
- Bilingüe (Español/Inglés)
- Moneda en AUD (Dólares Australianos)
- Formulario de contacto
- Diseño tropical/artesanal con identidad colombiana

## Lo Implementado (Marzo 2026)

### Diseño Visual
- ✅ Logo del guacamayo colorido
- ✅ Hero con gradiente tropical y efecto de desvanecimiento
- ✅ Flores del Caribe decorativas (esquinas, divisores)
- ✅ Palmeras estilizadas en el fondo
- ✅ Divisores con emojis tropicales animados (🌺🦜🌴🌸🌻🦋)
- ✅ Franja de la bandera colombiana (amarillo, azul, rojo)
- ✅ Expresiones costeñas flotantes (¡Eche!, ¡Apué!, ¡Añoñi!, ¡Sisa!)
- ✅ Fondo artesanal con textura vueltiao
- ✅ Bordes de tarjetas con gradiente tricolor
- ✅ Paleta: Terracota (#D94E36), Teal (#006D77), Amarillo (#E9C46A)
- ✅ Tipografías: Syne (headings), Manrope (body), Caveat (expresiones)

### Backend (FastAPI)
- ✅ API endpoints: /api/categories, /api/products, /api/products/{slug}
- ✅ API endpoints: /api/featured-products, /api/contact
- ✅ 14 productos con información bilingüe
- ✅ 4 categorías (Ropa, Accesorios, Bolsos, Libros)
- ✅ Formulario de contacto guardado en MongoDB

### Frontend (React)
- ✅ Homepage con hero tropical, categorías y productos destacados
- ✅ Catálogo con filtros por categoría
- ✅ Página de detalle de producto con URL amigable
- ✅ Carrito de compras con persistencia (localStorage)
- ✅ Integración WhatsApp (+573233094729)
- ✅ Selector de idioma ES/EN
- ✅ Icono de Instagram
- ✅ Botón flotante de WhatsApp
- ✅ Formulario de contacto
- ✅ Footer con logo, bandera colombiana, expresiones costeñas
- ✅ Diseño responsivo mobile-first

## Backlog Priorizado

### P0 (Crítico)
- (Completado)

### P1 (Alto)
- Panel de administración para gestionar productos
- Conexión con base de datos para productos (actualmente hardcodeados)
- Añadir imágenes reales de productos
- Link real de Instagram

### P2 (Medio)
- SEO metatags dinámicos por producto
- Sistema de favoritos/wishlist
- Búsqueda de productos
- Filtros avanzados (precio, talla, color)

### P3 (Bajo)
- Reviews de productos
- Newsletter subscription
- Blog sobre cultura colombiana

## Próximos Pasos
1. Reemplazar imágenes placeholder con fotos reales de productos
2. Agregar enlace real de Instagram
3. Crear panel de administración para gestionar productos
4. Migrar productos a MongoDB
