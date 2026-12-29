export const INSTALLMENT_THRESHOLD = 75000;

export function getInstallments(price) {
  return price > INSTALLMENT_THRESHOLD ? 3 : 0;
}

export function getProductPaymentDescription(product) {
  return getInstallments(product.price) > 0
    ? 'Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia.'
    : 'Podés pagar en efectivo o transferencia.';
}
