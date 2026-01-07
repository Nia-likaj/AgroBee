import { auth } from "@/lib/firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  type User,
} from "firebase/auth";
import { upsertUserProfile } from "@/services/users";

export async function registerWithEmail(params: {
  displayName: string;
  email: string;
  password: string;
}) {
  const cred = await createUserWithEmailAndPassword(auth, params.email, params.password);

  // Set Firebase Auth displayName
  await updateProfile(cred.user, { displayName: params.displayName });

  // Create users doc
  await upsertUserProfile({
    uid: cred.user.uid,
    displayName: params.displayName,
    email: params.email,
    role: "user",
  });

  return cred.user;
}

export async function loginWithEmail(email: string, password: string): Promise<User> {
  const cred = await signInWithEmailAndPassword(auth, email, password);
  return cred.user;
}

export async function logout(): Promise<void> {
  await signOut(auth);
}
