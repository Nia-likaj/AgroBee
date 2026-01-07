// lib/firebase.ts
import { getApp, getApps, initializeApp, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";

const clientConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY!,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN!,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID!,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET!,
};

export const app: FirebaseApp = getApps().length ? getApp() : initializeApp(clientConfig);
export const auth: Auth = getAuth(app);
export const db: Firestore = getFirestore(app);

let storagePromise: Promise<import("firebase/storage").FirebaseStorage> | null = null;

export async function getStorageClient() {
  if (typeof window === "undefined") return null;
  if (!storagePromise) {
    storagePromise = import("firebase/storage").then(({ getStorage }) => getStorage(app));
  }
  return storagePromise;
}
