import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { voucher } from '../config/voucher'

export default function GiftVoucher() {
  const [copiedField, setCopiedField] = useState('')

  const copyValue = async (value, field) => {
    if (voucher.isPlaceholder || !value) return
    await navigator.clipboard.writeText(value)
    setCopiedField(field)
    window.setTimeout(() => setCopiedField(''), 1800)
  }

  return (
    <article className="gift-card">
      <div className="gift-card-shine" />
      <p className="gift-label">A little treat for Madam</p>
      <h3>{voucher.brand}</h3>
      {voucher.amount && <strong className="voucher-amount">{voucher.amount}</strong>}

      <div className="voucher-code-row">
        <code>{voucher.code}</code>
        <button type="button" onClick={() => copyValue(voucher.code, 'code')} disabled={voucher.isPlaceholder} aria-label="Copy voucher code">
          {copiedField === 'code' ? <Check size={17} /> : <Copy size={17} />}
        </button>
      </div>

      {voucher.pin && (
        <div className="voucher-code-row voucher-pin-row">
          <code><span>PIN</span> {voucher.pin}</code>
          <button type="button" onClick={() => copyValue(voucher.pin, 'pin')} aria-label="Copy voucher PIN">
            {copiedField === 'pin' ? <Check size={17} /> : <Copy size={17} />}
          </button>
        </div>
      )}

      <p className="voucher-expiry">{voucher.expiry}</p>
      {voucher.isPlaceholder && <p className="placeholder-note">Genuine voucher details will appear here soon.</p>}
      {voucher.redemptionUrl && <a className="redemption-link" href={voucher.redemptionUrl} target="_blank" rel="noreferrer">Redeem your gift</a>}
    </article>
  )
}
