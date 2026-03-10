# Glenia y Macondo - PRD

## Problema Original
Catálogo digital de productos tipo e-commerce para un emprendimiento de moda y artesanía colombiana ("Glenia y Macondo") ubicado en Australia para la comunidad latina.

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

## Lo Implementado (Enero 2026)

### Backend (FastAPI)
- ✅ API endpoints: /api/categories, /api/products, /api/products/{slug}
- ✅ API endpoints: /api/featured-products, /api/contact
- ✅ 14 productos con información bilingüe
- ✅ 4 categorías (Ropa, Accesorios, Bolsos, Libros)
- ✅ Formulario de contacto guardado en MongoDB

### Frontend (React)
- ✅ Homepage con hero, categorías y productos destacados
- ✅ Catálogo con filtros por categoría
- ✅ Página de detalle de producto con URL amigable
- ✅ Carrito de compras con persistencia (localStorage)
- ✅ Integración WhatsApp (+573233094729)
- ✅ Selector de idioma ES/EN
- ✅ Icono de Instagram
- ✅ Botón flotante de WhatsApp
- ✅ Formulario de contacto
- ✅ Footer con información de marca
- ✅ Diseño responsivo mobile-first
- ✅ Tipografías: Syne (headings), Manrope (body), Caveat (accent)
- ✅ Paleta: Terracota (#D94E36), Teal (#006D77), Amarillo (#E9C46A)

## Backlog Priorizado

### P0 (Crítico)
- (Completado)

### P1 (Alto)
- Panel de administración para gestionar productos
- Conexión con base de datos para productos (actualmente hardcodeados)
- SEO metatags dinámicos por producto

### P2 (Medio)
- Sistema de favoritos/wishlist
- Búsqueda de productos
- Filtros avanzados (precio, talla, color)
- Galería de imágenes múltiples por producto

### P3 (Bajo)
- Reviews de productos
- Integración con redes sociales (compartir productos)
- Newsletter subscription
- Blog/artículos sobre cultura colombiana

## Próximos Pasos
1. Crear panel de administración para gestionar productos
2. Migrar productos a MongoDB
3. Implementar SEO metatags dinámicos
4. Añadir más productos reales con imágenes propias
