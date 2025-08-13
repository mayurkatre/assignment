import React from 'react'

export default function SidebarFilters({ categories, activeCategory, setActiveCategory, sort, setSort }) {
  return (
    <aside className="w-full md:w-64 p-4 bg-white rounded shadow">
      <h4 className="font-semibold mb-2">Categories</h4>
      <div className="flex flex-col gap-2">
        <button onClick={() => setActiveCategory('')} className={`text-left px-2 py-1 rounded ${activeCategory === '' ? 'bg-indigo-50' : 'hover:bg-gray-100'}`}>All</button>
        {categories.map(c => <button key={c} onClick={() => setActiveCategory(c)} className={`text-left px-2 py-1 rounded ${activeCategory === c ? 'bg-indigo-50' : 'hover:bg-gray-100'}`}>{c}</button>)}
      </div>

      <h4 className="font-semibold mt-4 mb-2">Sort by</h4>
      <select value={sort} onChange={(e) => setSort(e.target.value)} className="w-full border rounded px-2 py-1">
        <option value="new">Newest</option>
        <option value="price_low">Price: Low to High</option>
        <option value="price_high">Price: High to Low</option>
      </select>
    </aside>
  )
}
