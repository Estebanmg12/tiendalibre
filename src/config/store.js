export const STORE_CONFIG = {
  name: 'TiendaLibre',
  tagline: 'Comprá fácil y pedí directo por WhatsApp',
  whatsappNumber: '5493624682470', // Código país (54 9) + 3624682470
  whatsappDisplay: '3624682470',
  location: 'Resistencia, Chaco',
  currencySymbol: '$',
  // Porcentaje de ganancia aplicado sobre el precio de costo del catálogo
  profitMarginPercent: 30,
};

export function applyProfitMargin(costPrice) {
  const withMargin = costPrice * (1 + STORE_CONFIG.profitMarginPercent / 100);
  return Math.round(withMargin / 100) * 100;
}

export function formatARS(value) {
  return `${STORE_CONFIG.currencySymbol} ${Math.round(value).toLocaleString('es-AR')}`;
}

export function buildWhatsAppUrl(message) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encoded}`;
}

export function buildSingleProductMessage(product, quantity = 1) {
  const total = product.price * quantity;
  return [
    `¡Hola! Quiero hacer un pedido en *${STORE_CONFIG.name}*:`,
    '',
    `• *Producto:* ${product.title}`,
    `• *Cantidad:* ${quantity}`,
    `• *Precio unitario:* ${formatARS(product.price)}`,
    `• *Total:* ${formatARS(total)}`,
    '',
    '¿Me confirmás disponibilidad y cómo coordinamos la entrega?',
  ].join('\n');
}

export function buildCartMessage(items, customer) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const lines = [
    `¡Hola! Quiero confirmar este pedido en *${STORE_CONFIG.name}*:`,
    '',
    '*Detalle del pedido:*',
    ...items.map(
      (item) =>
        `• ${item.quantity}x ${item.title} — ${formatARS(item.price * item.quantity)}`
    ),
    '',
    `*Total a pagar:* ${formatARS(total)}`,
  ];

  if (customer?.name || customer?.address || customer?.payment || customer?.notes) {
    lines.push('', '*Datos de entrega:*');
    if (customer.name) lines.push(`• Nombre: ${customer.name}`);
    if (customer.address) lines.push(`• Dirección / Barrio: ${customer.address}`);
    if (customer.payment) lines.push(`• Forma de pago: ${customer.payment}`);
    if (customer.notes) lines.push(`• Notas: ${customer.notes}`);
  }

  return lines.join('\n');
}
