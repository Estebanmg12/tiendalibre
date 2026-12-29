export const FREE_SHIPPING_THRESHOLD = 50000;

export function hasFreeShipping(subtotal) {
  return subtotal > FREE_SHIPPING_THRESHOLD;
}

export function amountUntilFreeShipping(subtotal) {
  return hasFreeShipping(subtotal)
    ? 0
    : FREE_SHIPPING_THRESHOLD + 1 - subtotal;
}

export function getShippingLabel(subtotal) {
  return hasFreeShipping(subtotal)
    ? 'Gratis'
    : `A coordinar (gratis al superar $ ${FREE_SHIPPING_THRESHOLD.toLocaleString('es-AR')})`;
}

export function getProductShippingDescription(product) {
  const threshold = FREE_SHIPPING_THRESHOLD.toLocaleString('es-AR');

  if (hasFreeShipping(product.price)) {
    return `Este producto supera los $ ${threshold} y cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco.`;
  }

  return `El envío es gratis al superar los $ ${threshold} en el total del pedido. Podés retirar sin cargo o coordinar el envío en Resistencia, Chaco y alrededores.`;
}
