import { Link } from 'react-router-dom'
import { ShoppingCart, Minus, Plus, Package, Star } from 'lucide-react'
import type { Product, CustomerTier } from '../../lib/types'
import { getPriceForTier, isOutOfStock, formatPrice } from '../../lib/pricing'
import { useCartStore } from '../../lib/cartStore'
import { useSettings } from '../../lib/useSettings'
import { useState } from 'react'

interface Props { product: Product; tier: CustomerTier; showPrice: boolean }

type StockState = { key: 'out' | 'low' | 'in'; label: string; style: React.CSSProperties }

function stockState(product: Product): StockState {
  const stock = product.stock_quantity - (product.reserved_quantity || 0)
  const lowThreshold = Math.max(1, Math.ceil((product.min_stock_level || 0) * 0.5)) || 5
  if (stock <= 0) return { key: 'out', label: 'غير متوفر', style: { background: 'rgba(220,38,38,.1)', color: '#b91c1c' } }
  if (stock <= lowThreshold) return { key: 'low', label: 'مشارف على النفاد', style: { background: 'rgba(245,158,11,.15)', color: '#92400e' } }
  return { key: 'in', label: 'متوفر', style: { background: 'rgba(0,187,127,.12)', color: '#047a54' } }
}

export default function ProductCard({ product, tier, showPrice }: Props) {
  const { addItem } = useCartStore()
  const { settings } = useSettings()
  const [qty, setQty] = useState('')
  const [added, setAdded] = useState(false)
  const price = getPriceForTier(product, tier)
  const out = isOutOfStock(product)
  const cur = settings['currency_symbol'] || 'ر.ي'
  const availability = stockState(product)

  const handleAdd = () => {
    const n = parseInt(qty, 10)
    if (out || !n || n <= 0) return
    addItem(product, n, price)
    setQty('')
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', borderRadius: 16, transition: 'all var(--transition)' }}
      onMouseEnter={e => { e.currentTarget.style.boxShadow = 'var(--shadow-lg)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
      onMouseLeave={e => { e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; e.currentTarget.style.transform = 'translateY(0)' }}>
      <Link to={`/product/${product.id}`} style={{ display: 'block', aspectRatio: '1', background: 'var(--color-bg-alt)', position: 'relative', overflow: 'hidden' }}>
        {product.image_url
          ? <img src={product.image_url} alt={product.name} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform .3s' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.05)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)' }} />
          : <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--color-text-light)' }}><Package size={48} /></div>}
        {product.is_featured && (
          <span style={{ position: 'absolute', top: 8, right: 8, display: 'inline-flex', alignItems: 'center', gap: 4, background: 'linear-gradient(120deg, #f99c00, #fcbb00)', color: '#fff', fontSize: 10, fontWeight: 800, padding: '3px 9px', borderRadius: 999, boxShadow: '0 4px 10px rgba(249,156,0,.35)' }}>
            <Star size={11} /> مميز
          </span>
        )}
        <span style={{ position: 'absolute', top: 8, left: 8, fontSize: 10, fontWeight: 700, padding: '3px 9px', borderRadius: 999, ...availability.style }}>
          {availability.label}
        </span>
      </Link>
      <div style={{ padding: 12, display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
        <Link to={`/product/${product.id}`}>
          <h3 style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.5, textAlign: 'center', minHeight: 42, overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>{product.name}</h3>
        </Link>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
          <span className="badge badge-neutral" style={{ fontSize: 11 }}>{product.item_code}</span>
          <span className="text-muted" style={{ fontSize: 12 }}>{product.unit}</span>
        </div>
        {showPrice && !out && <div style={{ fontWeight: 800, fontSize: 16, color: 'var(--color-primary)', textAlign: 'center' }}>{formatPrice(price, cur)}</div>}
        {!out && (
          <div style={{ display: 'flex', gap: 6, alignItems: 'stretch', marginTop: 'auto' }}>
            <input
              type="text" inputMode="numeric" pattern="[0-9]*" autoComplete="off" placeholder="الكمية"
              value={qty} onChange={e => setQty(e.target.value.replace(/\D/g, ''))}
              onKeyDown={e => { if (e.key === 'Enter') handleAdd() }}
              onFocus={e => e.currentTarget.select()}
              style={{ width: 64, textAlign: 'center', border: '1px solid var(--color-border)', borderRadius: 10, fontSize: 14, outline: 'none' }}
            />
            <button onClick={handleAdd} className={`btn ${added ? 'btn-accent' : 'btn-primary'} btn-sm`} style={{ flex: 1, borderRadius: 10 }}>
              {added ? 'تمت الإضافة ✓' : <><ShoppingCart size={16} /> إضافة للطلب</>}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
