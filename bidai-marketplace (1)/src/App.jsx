import React, { useEffect, useMemo, useState } from 'react'
import Header from './components/Header'
import ProductList from './components/ProductList'
import ProductDetail from './components/ProductDetail'
import SidebarFilters from './components/SidebarFilters'
import SellForm from './components/SellForm'
import Cart from './components/Cart'
import * as api from './lib/api'

const SAMPLE_PRODUCTS = [
  { id: 'p1', title: 'Honda City 2013 - 75,000km', price: 375000, location: 'Bengaluru', category: 'Cars', year: 2013, km: 75000, eco: 82, image: 'https://picsum.photos/seed/car1/600/400', seller: { name: 'Geolife Agritech India', rating: 4.8 }, description: 'Honda City 1.5 SV i-VTEC MT in good condition.' },
  { id: 'p2', title: 'Royal Enfield Meteor 350', price: 78000, location: 'Bengaluru', category: 'Bikes', year: 2022, km: 15000, eco: 78, image: 'https://picsum.photos/seed/bike1/600/400', seller: { name: 'Mahesh Babu Motors', rating: 4.6 }, description: 'Well-maintained Meteor 350.' },
  { id: 'p3', title: 'LG LED Smart TV 43"', price: 55000, location: 'Bengaluru', category: 'Electronics', year: 2022, km: 0, eco: 90, image: 'https://picsum.photos/seed/tv1/600/400', seller: { name: 'HomeElectro', rating: 4.4 }, description: '43 inch 4K HDR Smart LED TV.' },
  { id: 'p4', title: 'Blue Refrigerator', price: 18000, location: 'Bengaluru', category: 'Home Appliances', year: 2018, km: 0, eco: 82, image: 'https://picsum.photos/seed/fridge1/600/400', seller: { name: 'KitchenPlus', rating: 4.2 }, description: 'Spacious two-door fridge.' }
]

export default function App(){
  const [products, setProducts] = useState(SAMPLE_PRODUCTS)
  const [nav, setNav] = useState('home')
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('')
  const [sort, setSort] = useState('new')
  const [selected, setSelected] = useState(null)
  const [favorites, setFavorites] = useState([])
  const [cart, setCart] = useState([])

  useEffect(() => {
    (async () => {
      try {
        const remote = await api.fetchProducts()
        if (remote && remote.length > 0) setProducts(remote)
      } catch (e) {
        console.warn('Could not load remote products, using local sample')
      }
    })()
  }, [])

  const categories = useMemo(() => Array.from(new Set(products.map(p => p.category))), [products])

  async function handleAddProduct(p){
    try {
      const saved = await api.addProduct(p)
      setProducts(s => [saved, ...s])
    } catch (e) {
      setProducts(s => [p, ...s])
    }
    setNav('home')
  }

  function handleFavorite(id){ setFavorites(f => f.includes(id) ? f.filter(x => x!==id) : [...f, id]) }

  function handleAddCart(product){ setCart(c => { const found = c.find(it => it.product.id===product.id); if(found) return c.map(it => it.product.id===product.id ? {...it, qty: it.qty+1}:it); return [{product, qty:1}, ...c] }) }

  function updateQty(productId, qty){ setCart(c => c.map(it => it.product.id===productId ? {...it, qty} : it)) }
  function removeFromCart(productId){ setCart(c => c.filter(it => it.product.id !== productId)) }
  function checkout(){ const total = cart.reduce((s,it)=>s+it.qty*it.product.price,0); alert('Checkout - Total: ' + total); setCart([]); setNav('home') }

  const filtered = useMemo(() => {
    let out = products.filter(p => {
      const q = query.toLowerCase();
      if (!q) return true;
      return p.title.toLowerCase().includes(q) || (p.category||'').toLowerCase().includes(q) || (p.location||'').toLowerCase().includes(q) || (p.description||'').toLowerCase().includes(q)
    })
    if (activeCategory) out = out.filter(p => p.category === activeCategory)
    if (sort === 'price_low') out = out.sort((a,b) => a.price - b.price)
    if (sort === 'price_high') out = out.sort((a,b) => b.price - a.price)
    return out
  }, [products, query, activeCategory, sort])

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onNav={setNav} cartCount={cart.length} favoritesCount={favorites.length} query={query} setQuery={setQuery} />

      <main className="max-w-6xl mx-auto px-4 py-6 grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1">
          <SidebarFilters categories={categories} activeCategory={activeCategory} setActiveCategory={setActiveCategory} sort={sort} setSort={setSort} />

          <div className="mt-4">
            {nav === 'sell' ? <SellForm onAdd={handleAddProduct} /> : (
              <div className="bg-white p-4 rounded shadow">
                <h4 className="font-semibold">Tips</h4>
                <p className="text-sm text-gray-600 mt-2">List items with clear photos and accurate prices. Use honest descriptions to build trust.</p>
              </div>
            )}
          </div>
        </div>

        <div className="md:col-span-3">
          {nav === 'home' && (
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Featured Listings</h2>
                <div className="text-sm text-gray-600">{filtered.length} results</div>
              </div>
              <ProductList products={filtered} onView={(p)=>setSelected(p)} onFavorite={handleFavorite} favorites={favorites} onAddCart={handleAddCart} />
            </section>
          )}

          {nav === 'favorites' && (
            <section>
              <h2 className="text-xl font-semibold mb-4">Favorites</h2>
              <ProductList products={products.filter(p => favorites.includes(p.id))} onView={(p)=>setSelected(p)} onFavorite={handleFavorite} favorites={favorites} onAddCart={handleAddCart} />
            </section>
          )}

          {nav === 'cart' && (
            <section>
              <Cart cart={cart} onUpdateQty={updateQty} onRemove={removeFromCart} onCheckout={checkout} />
            </section>
          )}

          {nav === 'about' && (
            <div className="bg-white p-4 rounded shadow">
              <h2 className="text-xl font-semibold">About Bid.ai</h2>
              <p className="mt-2 text-gray-600">Bid.ai is a mock marketplace demo.
              This React project includes client-side flows and an optional backend integration with json-server or Firestore.</p>
            </div>
          )}

          {nav === 'profile' && (
            <div className="bg-white p-4 rounded shadow">
              <h2 className="text-xl font-semibold">Profile</h2>
              <p className="mt-2 text-gray-600">Demo profile. Integrate with auth and backend to persist data.</p>
            </div>
          )}

        </div>
      </main>

      <footer className="mt-6 py-6 bg-white border-t">
        <div className="max-w-6xl mx-auto px-4 text-sm text-gray-600 flex justify-between">
          <div>© 2025 Bid.ai. All rights reserved.</div>
          <div>Privacy • Terms</div>
        </div>
      </footer>

    </div>
  )
}
