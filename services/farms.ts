import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  where,
} from "firebase/firestore";
import { db } from "@/lib/firebase";

export type Farm = {
  id: string;
  name: string;
  slug: string;
  category: string;
  isFeatured: boolean;
  rating: number;
  location: { qarku: string; qyteti: string };
  tags?: string[];
  images?: string[];
  createdAt?: any;
};

const COL = "farms";

function mapFarm(id: string, data: any): Farm {
  return {
    id,
    name: data?.name ?? "",
    slug: data?.slug ?? id,
    category: data?.category ?? "N/A",
    isFeatured: !!data?.isFeatured,
    rating: typeof data?.rating === "number" ? data.rating : 0,
    location: data?.location ?? { qarku: "—", qyteti: "—" },
    tags: Array.isArray(data?.tags) ? data.tags : [],
    images: Array.isArray(data?.images) ? data.images : [],
    createdAt: data?.createdAt,
  };
}

export async function getFeaturedFarms(max = 9): Promise<Farm[]> {
  const qy = query(
    collection(db, COL),
    where("isFeatured", "==", true),
    orderBy("rating", "desc"),
    limit(max)
  );
  const snap = await getDocs(qy);
  return snap.docs.map((d) => mapFarm(d.id, d.data()));
}

export async function getFarms(max = 30): Promise<Farm[]> {
  const qy = query(collection(db, COL), orderBy("createdAt", "desc"), limit(max));
  const snap = await getDocs(qy);
  return snap.docs.map((d) => mapFarm(d.id, d.data()));
}

export async function getFarmBySlug(slug: string): Promise<Farm | null> {
  // Option A: store slug field and query it (recommended)
  const qy = query(collection(db, COL), where("slug", "==", slug), limit(1));
  const snap = await getDocs(qy);
  if (!snap.empty) {
    const d = snap.docs[0];
    return mapFarm(d.id, d.data());
  }

  // Option B: fallback: doc id == slug
  const ref = doc(db, COL, slug);
  const byId = await getDoc(ref);
  if (!byId.exists()) return null;
  return mapFarm(byId.id, byId.data());
}

// ...
export async function getFarmsByIds(ids: string[]): Promise<Farm[]> {
  const out: Farm[] = [];
  for (const id of ids) {
    const ref = doc(db, COL, id);
    const snap = await getDoc(ref);
    if (snap.exists()) out.push(mapFarm(snap.id, snap.data()));
  }
  return out;
}
