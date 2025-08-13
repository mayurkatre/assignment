import React, { useState } from 'react'

export default function SellForm({ onAdd }) {
  const [form, setForm] = useState({ title: '', price: '', category: '', location: '', image: '', description: '' })
  function update(k, v) { setForm(f => ({ ...f, [k]: v })) }

  async function submit(e) {
    e.preventDefault()
    if (!form.title || !form.price) return alert('Please add title & price')
    const newP = {
      id: 'p' + Date.now(),
      title: form.title,
      price: Number(form.price),
      location: form.location || 'Unknown',
      category: form.category || 'Misc',
      year: new Date().getFullYear(),
      km: 0,
      eco: 80,
      image: form.image || `https://picsum.photos/seed/${Date.now()%1000}/600/400`,
      seller: { name: 'You', rating: 5 },
      description: form.description || ''
    }
    await onAdd(newP)
    setForm({ title: '', price: '', category: '', location: '', image: '', description: '' })
    alert('Product added — it appears in the listing!')
  }

  return (
    <form onSubmit={submit} className="bg-white p-4 rounded shadow">
      <h3 className="font-semibold mb-3">List an item to sell</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <input placeholder="Title" value={form.title} onChange={e => update('title', e.target.value)} className="border px-2 py-2 rounded" />
        <input placeholder="Price (number)" value={form.price} onChange={e => update('price', e.target.value)} className="border px-2 py-2 rounded" />
        <input placeholder="Category" value={form.category} onChange={e => update('category', e.target.value)} className="border px-2 py-2 rounded" />
        <input placeholder="Location" value={form.location} onChange={e => update('location', e.target.value)} className="border px-2 py-2 rounded" />
        <input placeholder="Image URL (optional)" value={form.image} onChange={e => update('image', e.target.value)} className="border px-2 py-2 rounded sm:col-span-2" />
        <textarea placeholder="Short description" value={form.description} onChange={e => update('description', e.target.value)} className="border px-2 py-2 rounded sm:col-span-2" />
      </div>
      <div className="mt-3 flex gap-2">
        <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded">Publish</button>
      </div>
    </form>
  )
}
