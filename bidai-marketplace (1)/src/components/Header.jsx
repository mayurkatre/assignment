import React from 'react'

export default function Header({ onNav, cartCount, favoritesCount, query, setQuery }) {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-20">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="text-2xl font-bold text-indigo-600">Bid.ai</div>
          <nav className="hidden md:flex gap-2">
            <button onClick={() => onNav('home')} className="px-3 py-1 rounded hover:bg-gray-100">Home</button>
            <button onClick={() => onNav('sell')} className="px-3 py-1 rounded hover:bg-gray-100">Sell</button>
            <button onClick={() => onNav('about')} className="px-3 py-1 rounded hover:bg-gray-100">About</button>
          </nav>
        </div>

        <div className="flex-1 max-w-xl">
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products, categories, locations..." className="w-full border rounded px-3 py-2" />
        </div>

        <div className="flex items-center gap-3">
          <button onClick={() => onNav('favorites')} className="relative">❤️ {favoritesCount>0 && <span className="absolute -top-2 -right-3 bg-red-500 text-white rounded-full px-2 text-xs">{favoritesCount}</span>}</button>
          <button onClick={() => onNav('cart')} className="relative">🛒 {cartCount>0 && <span className="absolute -top-2 -right-3 bg-indigo-600 text-white rounded-full px-2 text-xs">{cartCount}</span>}</button>
          <div className="hidden md:block"><button onClick={() => onNav('profile')} className="px-3 py-1 border rounded">Profile</button></div>
        </div>
      </div>
    </header>
  )
}
