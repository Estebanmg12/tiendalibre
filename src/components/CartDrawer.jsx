import { useState } from 'react';
import { MessageCircle, ShoppingBag, Trash2, X } from 'lucide-react';
import {
  STORE_CONFIG,
  buildCartMessage,
  buildWhatsAppUrl,
  formatARS,
} from '../config/store';
import {
  amountUntilFreeShipping,
  hasFreeShipping,
} from '../config/shipping';

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) {
  const [customer, setCustomer] = useState({
    name: '',
    address: '',
    payment: 'Transferencia / Mercado Pago',
    notes: '',
  });

  if (!isOpen) return null;

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const freeShipping = hasFreeShipping(total);

  const handleCheckoutWhatsApp = (e) => {
    e.preventDefault();
    if (items.length === 0) return;
    const message = buildCartMessage(items, customer);
    const url = buildWhatsAppUrl(message);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="ml-drawer-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Carrito de compras"
    >
      <aside className="ml-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="ml-drawer-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ShoppingBag size={20} color="#3483FA" />
            <h2 style={{ margin: 0, fontSize: '18px' }}>Tu carrito</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '4px',
            }}
            aria-label="Cerrar carrito"
          >
            <X size={20} />
          </button>
        </div>

        <div className="ml-drawer-body">
          {items.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '48px 16px' }}>
              <ShoppingBag
                size={44}
                color="#cccccc"
                style={{ marginBottom: '12px' }}
              />
              <h3 style={{ margin: '0 0 8px', fontSize: '17px' }}>
                Tu carrito está vacío
              </h3>
              <p
                style={{
                  margin: 0,
                  fontSize: '14px',
                  color: 'var(--ml-muted)',
                }}
              >
                Agregá productos para armar tu pedido y enviarlo por WhatsApp.
              </p>
            </div>
          ) : (
            <>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'flex-end',
                  marginBottom: '12px',
                }}
              >
                <button
                  type="button"
                  onClick={onClearCart}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--ml-blue)',
                    fontSize: '13px',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  Vaciar carrito
                </button>
              </div>

              {items.map((item) => (
                <div key={item.id} className="ml-cart-item">
                  <img src={item.image} alt={item.title} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: '13px',
                        fontWeight: 600,
                        marginBottom: '4px',
                      }}
                    >
                      {item.title}
                    </div>
                    <div
                      style={{
                        fontSize: '15px',
                        fontWeight: 700,
                        marginBottom: '8px',
                      }}
                    >
                      {formatARS(item.price * item.quantity)}
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <div className="ml-qty-box">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQty(item.id, item.quantity - 1)
                          }
                          aria-label="Restar unidad"
                        >
                          -
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQty(item.id, item.quantity + 1)
                          }
                          aria-label="Sumar unidad"
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: 'var(--ml-muted)',
                          cursor: 'pointer',
                          padding: '4px',
                        }}
                        aria-label="Eliminar producto"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              <form id="wa-checkout-form" onSubmit={handleCheckoutWhatsApp}>
                <h3
                  style={{
                    fontSize: '15px',
                    margin: '16px 0 10px',
                    fontWeight: 700,
                  }}
                >
                  Tus datos para el envío
                </h3>

                <div className="ml-form-group">
                  <label htmlFor="cust-name">Nombre y apellido</label>
                  <input
                    id="cust-name"
                    type="text"
                    placeholder="Ej: Juan Pérez"
                    value={customer.name}
                    onChange={(e) =>
                      setCustomer({ ...customer, name: e.target.value })
                    }
                  />
                </div>

                <div className="ml-form-group">
                  <label htmlFor="cust-address">Dirección o Barrio</label>
                  <input
                    id="cust-address"
                    type="text"
                    placeholder="Ej: Av. 9 de Julio 1250 / Retiro en local"
                    value={customer.address}
                    onChange={(e) =>
                      setCustomer({ ...customer, address: e.target.value })
                    }
                  />
                </div>

                <div className="ml-form-group">
                  <label htmlFor="cust-payment">Forma de pago</label>
                  <select
                    id="cust-payment"
                    value={customer.payment}
                    onChange={(e) =>
                      setCustomer({ ...customer, payment: e.target.value })
                    }
                  >
                    <option value="Transferencia / Mercado Pago">
                      Transferencia / Mercado Pago
                    </option>
                    <option value="Efectivo al recibir">
                      Efectivo al recibir
                    </option>
                    <option value="Tarjeta de crédito / débito">
                      Tarjeta de crédito / débito
                    </option>
                  </select>
                </div>

                <div className="ml-form-group">
                  <label htmlFor="cust-notes">Notas (opcional)</label>
                  <textarea
                    id="cust-notes"
                    rows={2}
                    placeholder="Horario preferido, talle, color..."
                    value={customer.notes}
                    onChange={(e) =>
                      setCustomer({ ...customer, notes: e.target.value })
                    }
                  />
                </div>
              </form>
            </>
          )}
        </div>

        {items.length > 0 && (
          <div className="ml-drawer-footer">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                marginBottom: '12px',
              }}
            >
              <span style={{ fontSize: '15px', fontWeight: 600 }}>Total</span>
              <span style={{ fontSize: '22px', fontWeight: 800 }}>
                {formatARS(total)}
              </span>
            </div>

            <p
              style={{
                margin: '0 0 12px',
                fontSize: '13px',
                fontWeight: 600,
                color: freeShipping ? 'var(--ml-green)' : 'var(--ml-muted)',
              }}
            >
              {freeShipping
                ? '¡Tu pedido tiene envío gratis!'
                : `Sumá ${formatARS(amountUntilFreeShipping(total))} para obtener envío gratis`}
            </p>

            <button
              type="submit"
              form="wa-checkout-form"
              className="btn-whatsapp"
              style={{ width: '100%', padding: '13px 16px', fontSize: '15px' }}
            >
              <MessageCircle size={18} />
              <span>
                Enviar pedido por WhatsApp ({STORE_CONFIG.whatsappDisplay})
              </span>
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
