export const voucher = {
  brand: import.meta.env.VITE_VOUCHER_BRAND || 'Zomato',
  amount: '',
  code: import.meta.env.VITE_VOUCHER_CODE || 'VOUCHER-CODE-PENDING',
  pin: import.meta.env.VITE_VOUCHER_PIN || '',
  expiry: import.meta.env.VITE_VOUCHER_EXPIRY || 'Check during redemption',
  redemptionUrl: import.meta.env.VITE_VOUCHER_REDEMPTION_URL || '',
  isPlaceholder: !import.meta.env.VITE_VOUCHER_CODE,
}
