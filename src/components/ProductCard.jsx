import { MessageCircle, Plus, Star, Zap } from 'lucide-react';
import {
  buildSingleProductMessage,
  buildWhatsAppUrl,
  formatARS,
} from '../config/store';

export default function ProductCard({ product, onOpenProduct, onAddToCart }) {
  const discount =
    product.originalPrice > product.price
      ? Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) * 100
        )
      : 0;

  const installmentValue = product.installments
    ? product.price / product.installments
    : 0;

  const handleDirectWhatsApp = (e) => {
    e.stopPropagation();
    const url = buildWhatsAppUrl(buildSingleProductMessage(product, 1));
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleAdd = (e) => {
    e.stopPropagation();
    onAddToCart(product, 1);
  };

  return (
    <article
      className="ml-card"
      onClick={() => onOpenProduct(product)}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter') onOpenProduct(product);
      }}
    >
      <div className="ml-card-img-wrap">
        <img
          src={product.image}
          alt={product.title}
          className="ml-card-img"
          width="240"
          height="240"
          loading="lazy"
          decoding="async"
        />
        {product.badge && <span className="ml-card-badge">{product.badge}</span>}
      </div>

      <div className="ml-card-body">
        <div className="ml-card-old-price">
          {product.originalPrice > product.price
            ? formatARS(product.originalPrice)
            : ''}
        </div>

        <div className="ml-card-price-row">
          <span className="ml-card-price">{formatARS(product.price)}</span>
          {discount > 0 && (
            <span className="ml-card-discount">{discount}% OFF</span>
          )}
        </div>

        {product.installments > 1 && (
          <div className="ml-card-installments">
            {product.installments}x {formatARS(installmentValue)} sin interés
          </div>
        )}

        {product.freeShipping && (
          <div className="ml-card-shipping">
            <span>Envío gratis</span>
            {product.full && (
              <span className="ml-full-tag">
                <Zap size={12} style={{ display: 'inline', verticalAlign: '-1px' }} />
                FULL
              </span>
            )}
          </div>
        )}

        <h3 className="ml-card-title">
          <a
            href={`/producto/${product.id}`}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onOpenProduct(product);
            }}
            style={{ color: 'inherit', textDecoration: 'none' }}
          >
            {product.title}
          </a>
        </h3>

        <div className="ml-card-rating">
          <Star size={13} fill="#3483FA" color="#3483FA" />
          <span>{product.rating}</span>
          <span>({product.reviews})</span>
        </div>

        <div className="ml-card-actions">
          <button
            type="button"
            className="ml-card-wa-btn"
            onClick={handleDirectWhatsApp}
          >
            <MessageCircle size={15} />
            <span>Pedir por WhatsApp</span>
          </button>

          <button
            type="button"
            className="ml-card-add-btn"
            onClick={handleAdd}
            title="Agregar al carrito"
            aria-label={`Agregar ${product.title} al carrito`}
          >
            <Plus size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}
