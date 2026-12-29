import { useState } from 'react';
import {
  MessageCircle,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
  X,
} from 'lucide-react';
import {
  STORE_CONFIG,
  buildSingleProductMessage,
  buildWhatsAppUrl,
  formatARS,
} from '../config/store';
import {
  amountUntilFreeShipping,
  hasFreeShipping,
} from '../config/shipping';

export default function ProductModal({ product, onClose, onAddToCart }) {
  const [qty, setQty] = useState(1);
  const [selectedImg, setSelectedImg] = useState(product?.image || '');

  if (!product) return null;

  const gallery = product.images && product.images.length > 0 ? product.images : [product.image];
  const currentImg = gallery.includes(selectedImg) ? selectedImg : gallery[0];

  const discount =
    product.originalPrice > product.price
      ? Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) * 100
        )
      : 0;

  const total = product.price * qty;
  const freeShipping = hasFreeShipping(total);

  const handleOrderWhatsApp = () => {
    const url = buildWhatsAppUrl(buildSingleProductMessage(product, qty));
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="ml-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={product.title}
    >
      <div className="ml-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="ml-modal-close"
          onClick={onClose}
          aria-label="Cerrar detalle"
        >
          <X size={18} />
        </button>

        <div className="ml-modal-grid">
          <div>
            <img
              src={currentImg}
              alt={product.title}
              className="ml-modal-img"
            />
            {gallery.length > 1 && (
              <div
                style={{
                  display: 'flex',
                  gap: '8px',
                  marginTop: '10px',
                  flexWrap: 'wrap',
                }}
              >
                {gallery.map((imgSrc, idx) => (
                  <button
                    key={imgSrc}
                    type="button"
                    onClick={() => setSelectedImg(imgSrc)}
                    style={{
                      padding: 0,
                      border:
                        currentImg === imgSrc
                          ? '2px solid var(--ml-blue)'
                          : '1px solid var(--ml-border)',
                      borderRadius: '4px',
                      overflow: 'hidden',
                      width: '54px',
                      height: '54px',
                      cursor: 'pointer',
                      background: '#fff',
                    }}
                    aria-label={`Ver foto ${idx + 1}`}
                  >
                    <img
                      src={imgSrc}
                      alt={`${product.title} ${idx + 1}`}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        display: 'block',
                      }}
                    />
                  </button>
                ))}
              </div>
            )}
            <p
              style={{
                fontSize: '13px',
                color: 'var(--ml-muted)',
                marginTop: '14px',
                lineHeight: 1.5,
              }}
            >
              {product.description}
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div className="ml-modal-meta">
              {product.condition} | {product.sold}
            </div>

            <h2 className="ml-modal-title">{product.title}</h2>

            <div className="ml-card-rating" style={{ marginBottom: '14px' }}>
              <Star size={14} fill="#3483FA" color="#3483FA" />
              <strong>{product.rating}</strong>
              <span>({product.reviews} opiniones)</span>
            </div>

            {product.originalPrice > product.price && (
              <div className="ml-card-old-price" style={{ fontSize: '15px' }}>
                {formatARS(product.originalPrice)}
              </div>
            )}

            <div className="ml-card-price-row">
              <span className="ml-card-price" style={{ fontSize: '30px' }}>
                {formatARS(product.price)}
              </span>
              {discount > 0 && (
                <span className="ml-card-discount" style={{ fontSize: '15px' }}>
                  {discount}% OFF
                </span>
              )}
            </div>

            {product.installments > 1 && (
              <div className="ml-card-installments" style={{ fontSize: '14px' }}>
                en {product.installments}x{' '}
                {formatARS(product.price / product.installments)} sin interés
              </div>
            )}

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginTop: '14px',
                color: freeShipping ? 'var(--ml-green)' : 'var(--ml-muted)',
                fontWeight: 700,
                fontSize: '14px',
              }}
            >
              <Truck size={18} />
              <span>
                {freeShipping
                  ? 'Envío gratis en este pedido'
                  : `Sumá ${formatARS(amountUntilFreeShipping(total))} al pedido para obtener envío gratis`}
              </span>
            </div>

            <div className="ml-qty-row">
              <span style={{ fontSize: '14px', fontWeight: 700 }}>Cantidad:</span>
              <div className="ml-qty-box">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Restar"
                >
                  -
                </button>
                <span>{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                  aria-label="Sumar"
                >
                  +
                </button>
              </div>
              <span style={{ fontSize: '12px', color: 'var(--ml-muted)' }}>
                ({product.stock} disponibles)
              </span>
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                marginTop: '6px',
              }}
            >
              <button
                type="button"
                className="btn-whatsapp"
                style={{ padding: '13px 20px', fontSize: '15px' }}
                onClick={handleOrderWhatsApp}
              >
                <MessageCircle size={18} />
                <span>
                  Pedir ahora por WhatsApp ({formatARS(total)})
                </span>
              </button>

              <button
                type="button"
                className="btn-soft"
                style={{ padding: '12px 20px', fontSize: '15px' }}
                onClick={() => {
                  onAddToCart(product, qty);
                  onClose();
                }}
              >
                <ShoppingCart size={18} />
                <span>Agregar al carrito</span>
              </button>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginTop: '14px',
                fontSize: '12px',
                color: 'var(--ml-muted)',
              }}
            >
              <ShieldCheck size={16} color="#3483FA" />
              <span>
                Atención directa por WhatsApp al{' '}
                <strong>{STORE_CONFIG.whatsappDisplay}</strong>
              </span>
            </div>

            {product.specs && product.specs.length > 0 && (
              <ul className="ml-specs">
                {product.specs.map((spec) => (
                  <li key={spec}>{spec}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
