import { useEffect, useMemo, useState } from 'react';
import {
  CreditCard,
  MessageCircle,
  MonitorUp,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react';
import CartDrawer from './components/CartDrawer';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';
import { STORE_CONFIG, buildWhatsAppUrl, formatARS } from './config/store';
import { FREE_SHIPPING_THRESHOLD } from './config/shipping';
import { CATEGORIES, PRODUCTS } from './data/products';

const CART_STORAGE_KEY = 'tiendalibre_cart_v1';

function getInitialRoute() {
  if (typeof window === 'undefined') {
    return { category: 'todas', product: null };
  }
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  if (path.startsWith('/categoria/')) {
    const catId = decodeURIComponent(path.slice('/categoria/'.length));
    if (CATEGORIES.some((c) => c.id === catId)) {
      return { category: catId, product: null };
    }
  }
  if (path.startsWith('/producto/')) {
    const prodId = decodeURIComponent(path.slice('/producto/'.length));
    const found = PRODUCTS.find((p) => p.id === prodId);
    if (found) {
      return { category: found.category || 'todas', product: found };
    }
  }
  return { category: 'todas', product: null };
}

export default function App() {
  const initialRoute = useMemo(() => getInitialRoute(), []);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialRoute.category);
  const [onlyFreeShipping, setOnlyFreeShipping] = useState(false);
  const [sortBy, setSortBy] = useState('featured');
  const [activeProduct, setActiveProduct] = useState(initialRoute.product);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => {
    const onPopState = () => {
      const route = getInitialRoute();
      setSelectedCategory(route.category);
      setActiveProduct(route.product);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateCategory = (catId) => {
    setSelectedCategory(catId);
    setActiveProduct(null);
    const targetUrl = catId === 'todas' ? '/' : `/categoria/${catId}`;
    if (window.location.pathname !== targetUrl) {
      window.history.pushState({}, '', targetUrl);
    }
  };

  const openProduct = (product) => {
    setActiveProduct(product);
    const targetUrl = `/producto/${product.id}`;
    if (window.location.pathname !== targetUrl) {
      window.history.pushState({}, '', targetUrl);
    }
  };

  const closeProduct = () => {
    setActiveProduct(null);
    const targetUrl =
      selectedCategory === 'todas' ? '/' : `/categoria/${selectedCategory}`;
    if (window.location.pathname !== targetUrl) {
      window.history.pushState({}, '', targetUrl);
    }
  };

  useEffect(() => {
    if (activeProduct) {
      document.title = `${activeProduct.title} | ${STORE_CONFIG.name}`;
      return;
    }
    if (selectedCategory !== 'todas') {
      const label =
        CATEGORIES.find((c) => c.id === selectedCategory)?.label || 'Catálogo';
      document.title = `${label} — ${STORE_CONFIG.name} | ${STORE_CONFIG.location}`;
      return;
    }
    document.title = `${STORE_CONFIG.name} — Catálogo en ${STORE_CONFIG.location} | Pedí por WhatsApp`;
  }, [activeProduct, selectedCategory]);

  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(''), 2400);
    return () => clearTimeout(timer);
  }, [toast]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (selectedCategory !== 'todas' && p.category !== selectedCategory) {
        return false;
      }
      if (onlyFreeShipping && p.price <= FREE_SHIPPING_THRESHOLD) {
        return false;
      }
      if (q) {
        const hay = `${p.title} ${p.description} ${p.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortBy === 'discount') {
      return [...list].sort((a, b) => {
        const dA = (a.originalPrice - a.price) / a.originalPrice;
        const dB = (b.originalPrice - b.price) / b.originalPrice;
        return dB - dA;
      });
    }
    return list;
  }, [searchQuery, selectedCategory, onlyFreeShipping, sortBy]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const handleAddToCart = (product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
    setToast(`Agregado al carrito: ${product.title}`);
  };

  const handleUpdateQty = (id, newQty) => {
    if (newQty <= 0) {
      setCart((prev) => prev.filter((item) => item.id !== id));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: newQty } : item))
    );
  };

  const handleRemoveItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const featuredDeal = PRODUCTS[0];
  const currentCatLabel =
    CATEGORIES.find((c) => c.id === selectedCategory)?.label || 'Productos';

  const generalWaUrl = buildWhatsAppUrl(
    `¡Hola! Quisiera hacer una consulta sobre un producto de ${STORE_CONFIG.name}.`
  );
  const webCreationWaUrl = buildWhatsAppUrl(
    '¡Hola! Quiero consultar por la creación de una página web.'
  );

  return (
    <div>
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onSelectCategory={navigateCategory}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* Hero */}
      <section className="ml-hero-wrap">
        <div className="container">
          <div className="ml-hero-card">
            <div>
              <span className="ml-hero-tag">
                <Sparkles size={13} />
                OFERTAS DESTACADAS
              </span>
              <h1 className="ml-hero-title">
                Elegí lo que buscás y pedilo al instante por WhatsApp
              </h1>
              <p className="ml-hero-desc">
                Comprá con envío rápido, cuotas sin interés y atención directa
                con un vendedor real al{' '}
                <strong>{STORE_CONFIG.whatsappDisplay}</strong>.
              </p>
              <div className="ml-hero-cta-row">
                <a href="#catalogo" className="btn-primary">
                  Ver ofertas de hoy
                </a>
                <a
                  href={generalWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp"
                >
                  <MessageCircle size={17} />
                  <span>Consultar por WhatsApp</span>
                </a>
              </div>
            </div>

            <div
              className="ml-hero-highlight"
              onClick={() => openProduct(featuredDeal)}
              style={{ cursor: 'pointer' }}
            >
              <div
                style={{
                  fontSize: '11px',
                  fontWeight: 800,
                  color: 'var(--ml-yellow)',
                  marginBottom: '8px',
                  letterSpacing: '0.04em',
                }}
              >
                DESTACADO DE LA SEMANA
              </div>
              <div className="ml-hero-highlight-row">
                <img
                  src={featuredDeal.image}
                  alt={featuredDeal.title}
                  className="ml-hero-highlight-img"
                  width="92"
                  height="92"
                  fetchPriority="high"
                  decoding="async"
                />
                <div>
                  <div
                    style={{
                      fontSize: '14px',
                      fontWeight: 700,
                      marginBottom: '6px',
                      lineHeight: 1.3,
                    }}
                  >
                    {featuredDeal.title}
                  </div>
                  <div style={{ fontSize: '20px', fontWeight: 800 }}>
                    {formatARS(featuredDeal.price)}
                  </div>
                  <div
                    style={{
                      fontSize: '12px',
                      color: '#8ef5b4',
                      fontWeight: 700,
                    }}
                  >
                    Envío gratis en compras superiores a{' '}
                    {formatARS(FREE_SHIPPING_THRESHOLD)} •{' '}
                    {featuredDeal.installments > 1
                      ? `${featuredDeal.installments} cuotas sin interés`
                      : 'Efectivo o transferencia'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="container" id="catalogo">
        {/* Benefits strip */}
        <section className="ml-benefits" aria-label="Beneficios">
          <div className="ml-benefit-item">
            <div className="ml-benefit-icon">
              <MessageCircle size={20} />
            </div>
            <div>
              <p className="ml-benefit-title">Pedido por WhatsApp</p>
              <p className="ml-benefit-sub">
                Directo al {STORE_CONFIG.whatsappDisplay}
              </p>
            </div>
          </div>

          <div className="ml-benefit-item">
            <div className="ml-benefit-icon">
              <Truck size={20} />
            </div>
            <div>
              <p className="ml-benefit-title">Envíos rápidos</p>
              <p className="ml-benefit-sub">
                En compras superiores a {formatARS(FREE_SHIPPING_THRESHOLD)}
              </p>
            </div>
          </div>

          <div className="ml-benefit-item">
            <div className="ml-benefit-icon">
              <CreditCard size={20} />
            </div>
            <div>
              <p className="ml-benefit-title">Todos los medios de pago</p>
              <p className="ml-benefit-sub">Efectivo, transferencia o cuotas</p>
            </div>
          </div>

          <div className="ml-benefit-item">
            <div className="ml-benefit-icon">
              <ShieldCheck size={20} />
            </div>
            <div>
              <p className="ml-benefit-title">Garantía asegurada</p>
              <p className="ml-benefit-sub">Productos nuevos y verificados</p>
            </div>
          </div>
        </section>

        {/* Toolbar */}
        <div className="ml-toolbar">
          <h2 className="ml-section-title">
            <span>
              {selectedCategory === 'todas'
                ? 'Basado en tu última visita'
                : currentCatLabel}
            </span>
            <span className="ml-results-count">
              ({filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'resultado' : 'resultados'})
            </span>
          </h2>

          <div className="ml-filters">
            <button
              type="button"
              className={`ml-toggle-chip ${onlyFreeShipping ? 'active' : ''}`}
              onClick={() => setOnlyFreeShipping((v) => !v)}
            >
              <Truck size={15} />
              <span>Solo envío gratis</span>
            </button>

            <select
              className="ml-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Ordenar productos"
            >
              <option value="featured">Más relevantes</option>
              <option value="price-asc">Menor precio</option>
              <option value="price-desc">Mayor precio</option>
              <option value="discount">Mayor descuento</option>
            </select>
          </div>
        </div>

        {/* Grid */}
        {filteredProducts.length === 0 ? (
          <div className="ml-empty">
            <h3 style={{ margin: '0 0 8px' }}>
              No encontramos publicaciones que coincidan con tu búsqueda
            </h3>
            <p style={{ margin: '0 0 16px', color: 'var(--ml-muted)' }}>
              Probá con otra palabra clave o quitá los filtros activos.
            </p>
            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                setSearchQuery('');
                navigateCategory('todas');
                setOnlyFreeShipping(false);
              }}
            >
              Ver todos los productos
            </button>
          </div>
        ) : (
          <div className="ml-grid">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpenProduct={openProduct}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        )}
      </main>

      <footer className="ml-footer">
        <div className="container ml-footer-inner">
          <div>
            <strong>{STORE_CONFIG.name}</strong> — {STORE_CONFIG.location}
          </div>
          <div>
            Pedidos y atención al cliente por WhatsApp:{' '}
            <a
              href={generalWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--ml-blue)', fontWeight: 700 }}
            >
              {STORE_CONFIG.whatsappDisplay}
            </a>
          </div>
        </div>
      </footer>

      {/* Floating website creation button */}
      <a
        href={webCreationWaUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="ml-web-cta"
        aria-label="Consultá por la creación de tu página web por WhatsApp"
      >
        <MonitorUp size={19} aria-hidden="true" />
        <span>Creamos tu página web</span>
      </a>

      {/* Floating WhatsApp Button */}
      <a
        href={generalWaUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="ml-wa-float"
        aria-label="Chatear por WhatsApp"
      >
        <MessageCircle size={20} />
        <span>WhatsApp</span>
      </a>

      {/* Product Detail Modal */}
      {activeProduct && (
        <ProductModal
          product={activeProduct}
          onClose={closeProduct}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
      />

      {toast && <div className="ml-toast">{toast}</div>}
    </div>
  );
}
