import React from 'react'
import { currency } from '../lib/currency'

export default function Cart({ cart, onUpdateQty, onRemove, onCheckout }) {
  const total = cart.reduce((s, it) => s + it.qty * it.product.price, 0)
  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="font-semibold mb-2">Your Cart</h3>
      {cart.length === 0 ? (
        <div className="p-4 text-gray-600">Cart is empty.</div>
      ) : (
        <div className="flex flex-col gap-3">
          {cart.map(it => (
            <div key={it.product.id} className="flex items-center gap-3">
              <img src={it.product.image} className="w-20 h-16 object-cover rounded" />
              <div className="flex-1">
                <div className="font-semibold">{it.product.title}</div>
                <div className="text-sm text-gray-500">{currency(it.product.price)}</div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => onUpdateQty(it.product.id, Math.max(1, it.qty - 1))} className="px-2 py-1 border rounded">-</button>
                <div className="px-3">{it.qty}</div>
                <button onClick={() => onUpdateQty(it.product.id, it.qty + 1)} className="px-2 py-1 border rounded">+</button>
              </div>
              <div className="font-semibold">{currency(it.product.price * it.qty)}</div>
              <button onClick={() => onRemove(it.product.id)} className="px-2 py-1 text-red-600">Remove</button>
            </div>
          ))}

          <div className="mt-2 flex items-center justify-between font-semibold">
            <div>Total</div>
            <div>{currency(total)}</div>
          </div>

          <div className="flex gap-2 mt-2">
            <button onClick={onCheckout} className="px-4 py-2 bg-green-600 text-white rounded">Checkout</button>
            <button onClick={() => alert('Continue shopping!')} className="px-4 py-2 border rounded">Continue</button>
          </div>
        </div>
      )}
    </div>
  )
}
