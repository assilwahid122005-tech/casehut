import { useEffect } from 'react'
import { X, Trash2, Minus, Plus, Truck } from 'lucide-react'
import { FREE_SHIPPING_THRESHOLD } from '../data/products'

export function CartDrawer({ cart, total, onClose, onSetQty, onRemove }) {
  // Close on Escape and lock page scroll while the drawer is open
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  const count = cart.reduce((n, i) => n + i.qty, 0)
  const remaining = FREE_SHIPPING_THRESHOLD - total
  const progress = Math.min(100, (total / FREE_SHIPPING_THRESHOLD) * 100)

  return (
    <div className="fixed inset-0 z-[100]" role="dialog" aria-modal="true" aria-label="Shopping cart">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl flex flex-col">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-2xl font-extrabold text-gray-900">Shopping Cart ({count})</h2>
          <button type="button" onClick={onClose} aria-label="Close cart" className="p-2 text-gray-500 hover:text-gray-700 cursor-pointer hover:scale-110 transition-transform">
            <X className="w-6 h-6" />
          </button>
        </div>

            {cart.length > 0 && (
              <div className="px-6 pt-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                  <Truck className="w-4 h-4 text-indigo-600" />
                  {remaining > 0 ? `Add $${remaining.toFixed(2)} more for free shipping` : 'You get free shipping!'}
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-indigo-600 to-pink-600 transition-all" style={{ width: `${progress}%` }} />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-gray-500 text-lg">Your cart is empty</p>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl">
                    <div className="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center overflow-hidden shrink-0">
                      {item.image ? (
                        <img src={item.image} alt={item.name} className="max-w-full max-h-full object-contain" />
                      ) : (
                        <svg viewBox="0 0 120 240" className="h-16" aria-hidden="true">
                          <defs>
                            <linearGradient id={`c${item.id}`} x1="0" y1="0" x2="1" y2="1">
                              <stop offset="0" stopColor={item.colors[0]} />
                              <stop offset="1" stopColor={item.colors[1]} />
                            </linearGradient>
                          </defs>
                          <rect x="4" y="4" width="112" height="232" rx="24" fill={`url(#c${item.id})`} />
                        </svg>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-gray-900 truncate">{item.name}</h3>
                      <p className="text-indigo-600 font-bold">${(item.price * item.qty).toFixed(2)}</p>
                      <div className="mt-2 inline-flex items-center gap-3 bg-white rounded-full border border-gray-200 px-2 py-1">
                        <button type="button" aria-label={`Decrease ${item.name} quantity`} onClick={() => onSetQty(item.id, item.qty - 1)} className="p-1 text-gray-600 hover:text-indigo-600 cursor-pointer">
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-5 text-center text-sm font-bold" aria-live="polite">{item.qty}</span>
                        <button type="button" aria-label={`Increase ${item.name} quantity`} onClick={() => onSetQty(item.id, item.qty + 1)} className="p-1 text-gray-600 hover:text-indigo-600 cursor-pointer">
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <button type="button" aria-label={`Remove ${item.name}`} onClick={() => onRemove(item.id)} className="p-2 text-red-500 hover:text-red-700 cursor-pointer hover:scale-110 transition-transform">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 border-t border-gray-200 bg-gray-50">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-lg font-bold text-gray-900">Total:</span>
                  <span className="text-2xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">${total.toFixed(2)}</span>
                </div>
                <p className="text-sm text-gray-600 mb-3" role="status">
                  Checkout is not available yet. Your cart is saved and no payment will be taken.
                </p>
                <button type="button" disabled className="w-full py-4 bg-gray-300 text-gray-600 rounded-2xl font-bold cursor-not-allowed">
                  Checkout unavailable
                </button>
              </div>
            )}
      </div>
    </div>
  )
}
