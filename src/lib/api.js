// src/lib/api.js
import { collection, addDoc, getDocs, query, orderBy } from 'firebase/firestore'
import { db } from './firebaseConfig'

const USE_FIREBASE = false // set to true to use Firebase/Firestore
const BASE = 'http://localhost:4000'

export async function fetchProducts() {
  if (!USE_FIREBASE) {
    const res = await fetch(`${BASE}/products`)
    return res.json()
  }

  const q = query(collection(db, 'products'), orderBy('createdAt', 'desc'))
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() }))
}

export async function addProduct(payload) {
  if (!USE_FIREBASE) {
    const res = await fetch(`${BASE}/products`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload)
    })
    return res.json()
  }

  const withMeta = { ...payload, createdAt: new Date().toISOString() }
  const ref = await addDoc(collection(db, 'products'), withMeta)
  return { id: ref.id, ...withMeta }
}
