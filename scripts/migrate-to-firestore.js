// scripts/migrate-to-firestore.js
// Usage: set GOOGLE_APPLICATION_CREDENTIALS to your service account json file, then:
// node scripts/migrate-to-firestore.js
const admin = require('firebase-admin')
const fs = require('fs')
const path = require('path')

const DB = path.join(__dirname, '..', 'db.json')
if (!process.env.GOOGLE_APPLICATION_CREDENTIALS) {
  console.error('Set GOOGLE_APPLICATION_CREDENTIALS to your service account file path')
  process.exit(1)
}

admin.initializeApp({ credential: admin.credential.applicationDefault() })
const db = admin.firestore()

async function run(){
  const data = JSON.parse(fs.readFileSync(DB, 'utf8'))
  const products = data.products || []
  for (const p of products){
    const docRef = db.collection('products').doc(p.id)
    await docRef.set({ ...p, createdAt: admin.firestore.FieldValue.serverTimestamp() })
    console.log('Imported', p.id)
  }
  console.log('Done')
}

run().catch(e=>{ console.error(e); process.exit(1) })
