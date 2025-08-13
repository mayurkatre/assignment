import React from 'react'
import { currency } from '../lib/currency'

export default function ProductCard({ p, onView, onFavorite, isFav, onAddCart }) {
  return (
    <div className="bg-white rounded-lg shadow hover:shadow-md overflow-hidden flex flex-col">
      <img src={p.image} alt={p.title} className="h-40 w-full object-cover" />
      <div className="p-3 flex-1 flex flex-col">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold text-lg">{p.title}</h3>
            <div className="text-sm text-gray-500">{p.location} • {p.year}</div>
          </div>
          <div className="text-indigo-600 font-bold">{currency(p.price)}</div>
        </div>

        <p className="text-sm text-gray-600 mt-2 flex-1">{p.description}</p>

        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>Eco: {p.eco}%</span>
            <span>•</span>
            <span>{p.km ? `${p.km} km` : 'N/A'}</span>
          </div>

          <div className="flex items-center gap-2">
            <button onClick={() => onFavorite(p.id)} className={`px-2 py-1 rounded ${isFav ? 'bg-red-100 text-red-600' : 'hover:bg-gray-100'}`}>{isFav ? '♥' : '♡'}</button>
            <button onClick={() => onView(p)} className="px-3 py-1 border rounded">View</button>
            <button onClick={() => onAddCart(p)} className="px-3 py-1 bg-indigo-600 text-white rounded">Buy</button>
          </div>
        </div>
      </div>
    </div>
  )
}
