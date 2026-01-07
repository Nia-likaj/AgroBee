// lib/auth.ts
import { onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import type { User } from "@/types";

export async function signIn(email: string, password: string) {
  return signInWithEmailAndPassword(auth, email, password);
}

export async function signUp(email: string, password: string) {
  return createUserWithEmailAndPassword(auth, email, password);
}

export async function logout() {
  return signOut(auth);
}

export function onAuthChange(cb: (user: User | null) => void) {
  return onAuthStateChanged(auth, (u) => {
    if (!u) return cb(null);
    cb({ uid: u.uid, displayName: u.displayName || undefined, role: "user" });
  });
}

export default { signIn, signUp, logout, onAuthChange };
