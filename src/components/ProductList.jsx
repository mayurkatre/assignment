import React from 'react'
import ProductCard from './ProductCard'

export default function ProductList({ products, onView, onFavorite, favorites, onAddCart }) {
  if (!products || products.length === 0) return <div className="p-6">No products match your search.</div>
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {products.map(p => (
        <ProductCard key={p.id} p={p} onView={onView} onFavorite={onFavorite} isFav={favorites.includes(p.id)} onAddCart={onAddCart} />
      ))}
    </div>
  )
}
