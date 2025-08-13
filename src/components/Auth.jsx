import React, { useState } from 'react'
import { registerWithEmail, signInEmail, auth } from '../firebaseConfig'

export default function Auth({ onUser }) {
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  async function submit(e) {
    e.preventDefault()
    try {
      let user
      if (mode === 'login') {
        user = await signInEmail(email, password)
      } else {
        user = await registerWithEmail(email, password)
      }
      onUser && onUser(user)
      localStorage.setItem('bidai_user', JSON.stringify({ uid: user.uid, email: user.email }))
      alert('Signed in as ' + user.email)
    } catch (err) {
      alert('Auth error: ' + (err.message || err))
    }
  }

  return (
    <div className="bg-white p-4 rounded shadow max-w-md mx-auto">
      <h3 className="text-lg font-semibold mb-2">{mode === 'login' ? 'Sign in' : 'Create account'}</h3>
      <form onSubmit={submit} className="flex flex-col gap-2">
        <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" className="border px-2 py-2 rounded" />
        <input value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" type="password" className="border px-2 py-2 rounded" />
        <div className="flex gap-2">
          <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded">{mode === 'login' ? 'Sign in' : 'Sign up'}</button>
          <button type="button" onClick={() => setMode(mode === 'login' ? 'signup' : 'login')} className="px-4 py-2 border rounded">{mode === 'login' ? 'Create account' : 'Have account?'}</button>
        </div>
      </form>
    </div>
  )
}
