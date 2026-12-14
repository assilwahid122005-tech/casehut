import { useState } from 'react'
import { ShoppingCart, Star, Heart } from 'lucide-react'
import { PhoneCaseArt } from './PhoneCaseArt'

export function ProductCard({ product, addToCart }) {
  const [liked, setLiked] = useState(false)
  const [imgFailed, setImgFailed] = useState(false)

  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 flex flex-col h-full border border-gray-100 group">
      <div className="relative h-80 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center overflow-hidden p-8">
        {product.image && !imgFailed ? (
          <img
            src={product.image}
            alt={product.name}
            className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-300"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <PhoneCaseArt colors={product.colors} className="h-full max-h-64 drop-shadow-xl group-hover:scale-105 transition-transform duration-300" />
        )}

        {product.badge && (
          <span className="absolute top-4 left-4 px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm font-bold rounded-full shadow-lg shadow-indigo-500/30">
            {product.badge}
          </span>
        )}

        <button
          type="button"
          aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}
          onClick={() => setLiked((v) => !v)}
          className="absolute top-4 right-4 p-2.5 bg-white/90 backdrop-blur rounded-full shadow-lg hover:bg-white transition cursor-pointer hover:scale-110 hover:shadow-xl"
        >
          <Heart className={`w-5 h-5 transition-colors ${liked ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
        </button>
      </div>

      <div className="p-7 flex flex-col flex-grow">
        <div className="flex items-center gap-1.5 mb-3">
          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          <span className="text-sm font-bold text-gray-900">{product.rating.toFixed(1)}</span>
          <span className="text-sm text-gray-500">({product.reviews} reviews)</span>
        </div>

        <h3 className="text-2xl font-bold text-gray-900 mb-3">{product.name}</h3>
        <p className="text-gray-500 text-sm mb-5 flex-grow leading-relaxed">
          Premium quality phone case with excellent protection and stylish design.
        </p>

        <div className="flex items-center justify-between mt-auto">
          <span className="text-3xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            ${product.price.toFixed(2)}
          </span>
          <button
            type="button"
            onClick={() => addToCart(product)}
            className="px-6 py-3 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white rounded-full font-bold flex items-center gap-2 shadow-xl shadow-purple-500/30 cursor-pointer hover:scale-105 transition hover:shadow-2xl hover:shadow-purple-500/40"
          >
            <ShoppingCart className="w-5 h-5" />
            Add
          </button>
        </div>
      </div>
    </div>
  )
}
