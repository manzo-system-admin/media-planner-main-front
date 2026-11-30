import "server-only";
import { getAdminDb } from "@/lib/firebase/admin";
import { toText, toStringArray } from "./types";
import type { Service, GradientKey } from "@/lib/dictionaries/types";

// Services created before the `icon` field existed have no stored icon;
// map their known slugs to a sensible icon so they don't all fall back to the default.
const LEGACY_SLUG_ICONS: Record<string, string> = {
  "media-planning-buying": "target",
  "digital-social-media": "network",
  "creative-content-production": "play",
  "pr-event": "megaphone",
};

export type ServiceDoc = {
  id: string;
  slug: string;
  gradient: GradientKey;
  icon?: string;
  image: string;
  images?: string[];
  order?: number;
  title: string;
  summary: string;
  description: string;
  highlights: string[];
  deleted?: boolean;
};

function toService(id: string, data: FirebaseFirestore.DocumentData): Service {
  const doc = data as Omit<ServiceDoc, "id">;
  const images = toStringArray(doc.images);
  const legacyImage = toText(doc.image);
  const serviceImages = images.length ? images : legacyImage ? [legacyImage] : [];
  return {
    slug: doc.slug,
    title: toText(doc.title),
    summary: toText(doc.summary),
    description: toText(doc.description),
    gradient: doc.gradient,
    icon: doc.icon ?? LEGACY_SLUG_ICONS[doc.slug] ?? "star",
    image: serviceImages[0] ?? legacyImage,
    images: serviceImages,
    highlights: toStringArray(doc.highlights),
  };
}

export async function getServiceList(): Promise<Service[]> {
  const snapshot = await getAdminDb().collection("services").orderBy("order", "asc").get();
  return snapshot.docs
    .filter((doc) => !doc.data().deleted)
    .map((doc) => toService(doc.id, doc.data()));
}

export async function getServiceBySlug(slug: string): Promise<Service | null> {
  const snapshot = await getAdminDb().collection("services").where("slug", "==", slug).limit(1).get();
  const doc = snapshot.docs[0];
  if (!doc || doc.data().deleted) return null;
  return toService(doc.id, doc.data());
}
