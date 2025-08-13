// src/lib/storage.js
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage'
import { getStorage } from 'firebase/storage'
import { initializeApp } from 'firebase/app'

// Note: we assume firebaseConfig is initialized in firebaseConfig.js and exported storage if used.
import firebaseApp from './firebaseConfig' // not used, but ensure firebase is initialized

const storage = getStorage()

export async function uploadFile(file, pathPrefix = 'uploads'){
  if (!file) throw new Error('No file provided')
  const fileName = `${pathPrefix}/${Date.now()}_${file.name}`
  const storageRef = ref(storage, fileName)
  const snap = await uploadBytes(storageRef, file)
  const url = await getDownloadURL(snap.ref)
  return url
}
