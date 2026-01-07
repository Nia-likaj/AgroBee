import { db } from "@/lib/firebase";
import { doc, getDoc, setDoc, serverTimestamp, updateDoc } from "firebase/firestore";

export type UserRole = "user" | "farmer" | "agronomist" | "specialist" | "admin";

export type UserProfile = {
  uid: string;
  displayName: string;
  email: string;
  role: UserRole;
  createdAt?: any;
};

const COL = "users";

export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  const ref = doc(db, COL, uid);
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;
  const data: any = snap.data();
  return {
    uid,
    displayName: data?.displayName ?? "",
    email: data?.email ?? "",
    role: (data?.role ?? "user") as UserRole,
    createdAt: data?.createdAt,
  };
}

export async function upsertUserProfile(input: {
  uid: string;
  displayName: string;
  email: string;
  role?: UserRole;
}): Promise<void> {
  const ref = doc(db, COL, input.uid);
  await setDoc(
    ref,
    {
      displayName: input.displayName,
      email: input.email,
      role: input.role ?? "user",
      createdAt: serverTimestamp(),
    },
    { merge: true }
  );
}

export async function updateUserRole(uid: string, role: UserRole): Promise<void> {
  const ref = doc(db, COL, uid);
  await updateDoc(ref, { role });
}
