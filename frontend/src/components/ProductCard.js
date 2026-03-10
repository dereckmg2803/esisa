import { Link } from 'react-router-dom';
import { ShoppingCart, Eye } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { Button } from './ui/button';
import { toast } from 'sonner';

const ProductCard = ({ product, index = 0 }) => {
  const { addToCart } = useCart();
  const { t, getProductName, language } = useLanguage();

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD'
    }).format(price);
  };

  const getBadgeClass = (badge) => {
    const badgeMap = {
      'Nuevo': 'badge-nuevo',
      'Oferta': 'badge-oferta',
      'Destacado': 'badge-destacado',
      'Popular': 'badge-popular',
      'Artesanal': 'badge-artesanal',
      'Clásico': 'badge-clasico',
    };
    return badgeMap[badge] || 'badge-nuevo';
  };

  const getBadgeText = (badge) => {
    if (language === 'en') {
      const translations = {
        'Nuevo': 'New',
        'Oferta': 'Sale',
        'Destacado': 'Featured',
        'Popular': 'Popular',
        'Artesanal': 'Handmade',
        'Clásico': 'Classic',
      };
      return translations[badge] || badge;
    }
    return badge;
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    const defaultSize = product.sizes?.[0] || null;
    const defaultColor = product.colors?.[0] || null;
    
    addToCart(product, 1, defaultSize, defaultColor);
    toast.success(
      language === 'es' 
        ? `${getProductName(product)} añadido al carrito` 
        : `${getProductName(product)} added to cart`
    );
  };

  return (
    <div 
      className={`product-card bg-white rounded-xl overflow-hidden shadow-sm border border-stone-100 animate-fade-in-up stagger-${(index % 4) + 1}`}
      data-testid={`product-card-${product.id}`}
    >
      <Link to={`/producto/${product.slug}`} className="block">
        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden bg-stone-100">
          <img
            src={product.images[0]}
            alt={getProductName(product)}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
          
          {/* Badge */}
          {product.badge && (
            <span className={`absolute top-3 left-3 px-3 py-1 text-xs font-semibold text-white rounded-full ${getBadgeClass(product.badge)}`}>
              {getBadgeText(product.badge)}
            </span>
          )}

          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
            <Button
              size="sm"
              className="bg-white text-stone-800 hover:bg-[#D94E36] hover:text-white"
              data-testid={`view-product-${product.id}`}
            >
              <Eye className="w-4 h-4 mr-1" />
              {t('viewProduct')}
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="font-syne font-semibold text-stone-800 text-sm md:text-base line-clamp-2 min-h-[2.5rem]">
            {getProductName(product)}
          </h3>

          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center gap-2">
              <span className="font-manrope font-bold text-[#D94E36] text-lg">
                {formatPrice(product.price)}
              </span>
              {product.original_price && (
                <span className="font-manrope text-sm text-stone-400 line-through">
                  {formatPrice(product.original_price)}
                </span>
              )}
            </div>
          </div>

          {/* Quick Add Button */}
          <Button
            onClick={handleAddToCart}
            className="w-full mt-3 bg-[#006D77] hover:bg-[#005a63] text-white font-manrope text-sm"
            data-testid={`add-to-cart-${product.id}`}
          >
            <ShoppingCart className="w-4 h-4 mr-2" />
            {t('addToCart')}
          </Button>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
