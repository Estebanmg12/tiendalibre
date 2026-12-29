import { MapPin, MessageCircle, Search, ShoppingCart } from 'lucide-react';
import { STORE_CONFIG, buildWhatsAppUrl } from '../config/store';
import { CATEGORIES } from '../data/products';

export default function Header({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onSelectCategory,
  cartCount,
  onOpenCart,
}) {
  const directWaUrl = buildWhatsAppUrl(
    `¡Hola! Estoy viendo los productos en ${STORE_CONFIG.name} y quiero hacer una consulta.`
  );

  return (
    <header className="ml-header">
      <div className="container">
        <div className="ml-header-top">
          <a
            href="/"
            className="ml-logo"
            onClick={(e) => {
              e.preventDefault();
              onSelectCategory('todas');
              onSearchChange('');
            }}
            style={{ textDecoration: 'none', color: 'inherit' }}
          >
            <span className="ml-logo-badge">TL</span>
            <span>{STORE_CONFIG.name}</span>
          </a>

          <form
            className="ml-search-form"
            onSubmit={(e) => e.preventDefault()}
            role="search"
          >
            <input
              type="search"
              className="ml-search-input"
              placeholder="Buscar productos, marcas y más..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Buscar productos"
            />
            <button type="submit" className="ml-search-btn" aria-label="Buscar">
              <Search size={18} />
            </button>
          </form>

          <div className="ml-header-actions">
            <a
              href={directWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-wa-pill"
              title="Escribinos por WhatsApp"
            >
              <MessageCircle size={16} />
              <span>WhatsApp {STORE_CONFIG.whatsappDisplay}</span>
            </a>

            <button
              type="button"
              className="ml-cart-btn"
              onClick={onOpenCart}
              aria-label="Abrir carrito"
            >
              <ShoppingCart size={20} />
              <span className="ml-cart-label">Carrito</span>
              {cartCount > 0 && <span className="ml-cart-count">{cartCount}</span>}
            </button>
          </div>
        </div>

        <div className="ml-header-sub">
          <div className="ml-location">
            <MapPin size={14} />
            <span>{STORE_CONFIG.location}</span>
          </div>

          <nav className="ml-nav-links" aria-label="Categorías">
            {CATEGORIES.map((cat) => {
              const href = cat.id === 'todas' ? '/' : `/categoria/${cat.id}`;
              return (
                <a
                  key={cat.id}
                  href={href}
                  className={`ml-nav-link ${
                    selectedCategory === cat.id ? 'active' : ''
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectCategory(cat.id);
                  }}
                  style={{ textDecoration: 'none' }}
                >
                  {cat.label}
                </a>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
