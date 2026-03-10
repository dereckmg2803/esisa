import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import axios from 'axios';
import { useLanguage } from '../context/LanguageContext';
import ProductCard from '../components/ProductCard';
import { Button } from '../components/ui/button';
import { Skeleton } from '../components/ui/skeleton';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Home = () => {
  const [categories, setCategories] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { t, getCategoryName, getCategoryDescription, language } = useLanguage();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [catRes, prodRes] = await Promise.all([
          axios.get(`${API}/categories`),
          axios.get(`${API}/featured-products`)
        ]);
        setCategories(catRes.data);
        setFeaturedProducts(prodRes.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const expressions = ['¡Eche!', '¡Apué!', '¡Añoñi!', '¡Sisa!'];

  return (
    <div className="min-h-screen" data-testid="home-page">
      {/* Hero Section */}
      <section className="hero-section relative" data-testid="hero-section">
        <div className="hero-pattern absolute inset-0" />
        
        {/* Decorative Elements */}
        <div className="absolute top-20 left-10 animate-float opacity-60">
          <span className="font-caveat text-4xl text-white/80">¡Eche!</span>
        </div>
        <div className="absolute bottom-32 right-16 animate-float opacity-60" style={{ animationDelay: '1s' }}>
          <span className="font-caveat text-3xl text-white/80">¡Sisa!</span>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 md:px-6 py-24 md:py-32 lg:py-40">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-manrope mb-6">
              <Sparkles className="w-4 h-4 inline mr-2" />
              {language === 'es' ? 'Artesanía desde Colombia a Australia' : 'Crafts from Colombia to Australia'}
            </span>
            
            <h1 className="font-syne text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight">
              Glenia y <span className="text-[#E9C46A]">Macondo</span>
            </h1>
            
            <p className="font-caveat text-2xl md:text-3xl text-[#E9C46A] mt-2">
              {t('heroTitle')}
            </p>
            
            <p className="font-manrope text-lg md:text-xl text-white/90 mt-6 max-w-xl leading-relaxed">
              {t('heroSubtitle')}
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <Link to="/catalogo">
                <Button className="btn-caribbean text-lg px-8 py-6" data-testid="hero-cta-btn">
                  {t('heroButton')}
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <a
                href="https://wa.me/573233094729"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" className="bg-white/10 border-white/30 text-white hover:bg-white/20 text-lg px-8 py-6" data-testid="hero-whatsapp-btn">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 mr-2 fill-current">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  WhatsApp
                </Button>
              </a>
            </div>
          </div>
        </div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L48 110C96 100 192 80 288 70C384 60 480 60 576 65C672 70 768 80 864 85C960 90 1056 90 1152 85C1248 80 1344 70 1392 65L1440 60V120H1392C1344 120 1248 120 1152 120C1056 120 960 120 864 120C768 120 672 120 576 120C480 120 384 120 288 120C192 120 96 120 48 120H0Z" fill="#FDFBF7"/>
          </svg>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 md:py-24 bg-[#FDFBF7]" data-testid="categories-section">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <span className="font-caveat text-xl text-[#D94E36]">✨ {language === 'es' ? 'Descubre' : 'Discover'} ✨</span>
            <h2 className="font-syne text-3xl md:text-4xl font-bold text-[#006D77] mt-2">
              {t('exploreCategories')}
            </h2>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {[...Array(4)].map((_, i) => (
                <Skeleton key={i} className="aspect-[3/4] rounded-xl" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {categories.map((category, index) => (
                <Link
                  key={category.id}
                  to={`/catalogo?category=${category.slug}`}
                  className={`category-card aspect-[3/4] animate-fade-in-up stagger-${index + 1}`}
                  data-testid={`category-card-${category.slug}`}
                >
                  <img
                    src={category.image}
                    alt={getCategoryName(category)}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-4 z-10">
                    <h3 className="font-syne text-xl md:text-2xl font-bold text-white">
                      {getCategoryName(category)}
                    </h3>
                    <p className="font-manrope text-sm text-white/80 mt-1 line-clamp-2">
                      {getCategoryDescription(category)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 md:py-24 bg-white" data-testid="featured-products-section">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12">
            <div>
              <span className="font-caveat text-xl text-[#D94E36]">🌺 {language === 'es' ? 'Lo Mejor' : 'The Best'} 🌺</span>
              <h2 className="font-syne text-3xl md:text-4xl font-bold text-[#006D77] mt-2">
                {t('featuredProducts')}
              </h2>
            </div>
            <Link to="/catalogo">
              <Button variant="outline" className="border-[#006D77] text-[#006D77] hover:bg-[#006D77] hover:text-white" data-testid="view-all-products-btn">
                {t('viewAll')}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="space-y-3">
                  <Skeleton className="aspect-square rounded-xl" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {featuredProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Cultural Banner */}
      <section className="py-16 bg-gradient-to-r from-[#D94E36] via-[#E9C46A] to-[#006D77]" data-testid="cultural-banner">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
          <div className="flex flex-wrap justify-center gap-6 md:gap-12">
            {expressions.map((expr, index) => (
              <span 
                key={index} 
                className={`font-caveat text-3xl md:text-5xl text-white animate-float`}
                style={{ animationDelay: `${index * 0.3}s` }}
              >
                {expr}
              </span>
            ))}
          </div>
          <p className="font-manrope text-white/90 mt-6 text-lg">
            {language === 'es' 
              ? 'Expresiones del Caribe colombiano que llenan de alegría cada día'
              : 'Colombian Caribbean expressions that fill every day with joy'}
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 md:py-24 bg-[#FDFBF7]" data-testid="about-section">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="font-caveat text-xl text-[#D94E36]">🦜 {language === 'es' ? 'Nuestra Historia' : 'Our Story'}</span>
              <h2 className="font-syne text-3xl md:text-4xl font-bold text-[#006D77] mt-2">
                {language === 'es' ? 'Arte y Cultura del Caribe' : 'Caribbean Art & Culture'}
              </h2>
              <p className="font-manrope text-stone-600 mt-6 leading-relaxed">
                {language === 'es'
                  ? 'Glenia y Macondo nace del amor por la cultura colombiana y el deseo de compartirla con la comunidad latina en Australia. Cada producto es una pieza de arte que cuenta la historia de nuestras raíces: los colores vibrantes del Carnaval de Barranquilla, los patrones ancestrales de las mochilas wayuu, y la magia literaria de Gabriel García Márquez.'
                  : 'Glenia y Macondo was born from the love for Colombian culture and the desire to share it with the Latin community in Australia. Each product is a piece of art that tells the story of our roots: the vibrant colors of the Barranquilla Carnival, the ancestral patterns of wayuu bags, and the literary magic of Gabriel García Márquez.'}
              </p>
              <p className="font-manrope text-stone-600 mt-4 leading-relaxed">
                {language === 'es'
                  ? 'Trabajamos directamente con artesanos colombianos para traerte piezas únicas y auténticas que celebran nuestra herencia cultural.'
                  : 'We work directly with Colombian artisans to bring you unique and authentic pieces that celebrate our cultural heritage.'}
              </p>
              <Link to="/catalogo">
                <Button className="btn-teal mt-8" data-testid="explore-catalog-btn">
                  {language === 'es' ? 'Explorar Catálogo' : 'Explore Catalog'}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800"
                  alt="Colombian Crafts"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg">
                <p className="font-caveat text-2xl text-[#D94E36]">"¡Apué, qué belleza!"</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
