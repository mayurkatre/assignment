import React from 'react'
import { currency } from '../lib/currency'

export default function ProductDetail({ product, onClose, onAddCart, onFavorite, isFav }) {
  if (!product) return null
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-30">
      <div className="bg-white rounded-lg max-w-3xl w-full p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <img src={product.image} alt={product.title} className="w-full h-72 object-cover rounded" />
        </div>
        <div className="flex flex-col">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-2xl font-bold">{product.title}</h2>
              <div className="text-sm text-gray-500">{product.location} • {product.year}</div>
            </div>
            <div className="text-indigo-600 font-bold text-xl">{currency(product.price)}</div>
          </div>

          <p className="mt-3 text-gray-700">{product.description}</p>

          <div className="mt-4">
            <h5 className="font-semibold">Seller</h5>
            <div className="text-sm text-gray-600">{product.seller.name} • ⭐ {product.seller.rating}</div>
          </div>

          <div className="mt-4 flex gap-2">
            <button onClick={() => onAddCart(product)} className="px-4 py-2 bg-indigo-600 text-white rounded">Add to Cart</button>
            <button onClick={() => onFavorite(product.id)} className={`px-4 py-2 rounded ${isFav ? 'bg-red-100 text-red-600' : 'border'}`}>{isFav ? 'Unfavorite' : 'Favorite'}</button>
            <button onClick={onClose} className="px-4 py-2 border rounded">Close</button>
          </div>
        </div>
      </div>
    </div>
  )
}
