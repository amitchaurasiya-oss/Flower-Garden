import { initializeApp } from 'firebase/app'
import { inMemoryPersistence, initializeAuth, signInAnonymously } from 'firebase/auth'
import { doc, getFirestore, serverTimestamp, setDoc } from 'firebase/firestore/lite'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}
const databaseId = import.meta.env.VITE_FIREBASE_DATABASE_ID?.trim() || '(default)'

export async function saveVisitor(username) {
  if (Object.values(firebaseConfig).some((value) => !value)) {
    throw new Error('The Firebase guestbook configuration is incomplete')
  }

  const app = initializeApp(firebaseConfig, 'her-garden')
  const auth = initializeAuth(app, { persistence: inMemoryPersistence })
  await auth.authStateReady()
  const user = auth.currentUser ?? (await signInAnonymously(auth)).user

  const visitor = doc(getFirestore(app, databaseId), 'gardenVisitors', user.uid)
  await setDoc(visitor, { username, createdAt: serverTimestamp() })
}
