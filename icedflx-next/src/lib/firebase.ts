import { initializeApp, getApps, getApp, FirebaseApp } from "firebase/app";
import {
  getFirestore,
  collection,
  getDocs,
  doc,
  getDoc,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  serverTimestamp,
  Firestore,
} from "firebase/firestore";
import { getAuth, Auth } from "firebase/auth";
import { IMAGES, PRODUCTS, Product } from "@/data/assets";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.projectId
);

let app: FirebaseApp | null = null;
let db: Firestore | null = null;
let auth: Auth | null = null;

if (typeof window !== "undefined" && isFirebaseConfigured) {
  app = getApps().length ? getApp() : initializeApp(firebaseConfig);
  db = getFirestore(app);
  auth = getAuth(app);
}

export { app, db, auth };

export interface GalleryItem {
  id: string;
  url: string;
  alt: string;
  order: number;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  whatsappOrInsta: string;
  message: string;
  status: "New" | "Replied" | "Archived";
  createdAt?: unknown;
}

export interface EnquirySubmission {
  id: string;
  fullName: string;
  contactDetails: string;
  whatsappOrInsta: string;
  orderType: string;
  designDescription: string;
  materialCombination: string;
  budget: string;
  shippingAndDate: string;
  status: "New" | "In Progress" | "Quoted" | "Completed";
  createdAt?: unknown;
}

export const DEFAULT_GALLERY_ITEMS: Omit<GalleryItem, "id">[] = [
  { url: IMAGES.h1, alt: "Street Flex Lookbook 01", order: 1 },
  { url: IMAGES.cross, alt: "Iced Cross Pendant", order: 2 },
  { url: IMAGES.watch, alt: "Skeleton Iced Watch", order: 3 },
  { url: IMAGES.grill, alt: "Full Set Iced Grillz", order: 4 },
  { url: IMAGES.h2, alt: "Iced Wrist & Chain", order: 5 },
  { url: IMAGES.ring4, alt: "Bolt Ring", order: 6 },
  { url: IMAGES.cuff, alt: "Onyx Link Bracelet", order: 7 },
  { url: IMAGES.neck, alt: "Green Signet Lightning Chain", order: 8 },
  { url: IMAGES.wat4, alt: "Baguette Bezel Watch", order: 9 },
  { url: IMAGES.h3, alt: "Full Fit Showcase", order: 10 },
  { url: IMAGES.rings, alt: "Cuban Ring Stack", order: 11 },
  { url: IMAGES.brace, alt: "Prong Tennis Bracelet", order: 12 },
  { url: IMAGES.knuck, alt: "Double Finger Knuckle Ring", order: 13 },
  { url: IMAGES.signet, alt: "Gemstone Signet Ring", order: 14 },
  { url: IMAGES.h4, alt: "Studio Ice", order: 15 },
  { url: IMAGES.mat_dia, alt: "Lab Diamonds", order: 16 },
  { url: IMAGES.mat_moi, alt: "VVS Moissanite", order: 17 },
  { url: IMAGES.mat_sil, alt: "925 Sterling Silver", order: 18 },
  { url: IMAGES.mat_gld, alt: "10K & 14K Gold", order: 19 },
];

// ── PRODUCTS ──────────────────────────────────────────────────────────────────
export async function fetchProducts(): Promise<Product[]> {
  if (!db) return PRODUCTS;
  try {
    const snap = await getDocs(collection(db, "products"));
    if (snap.empty) {
      await seedDefaultProducts().catch(() => {});
      return PRODUCTS;
    }
    return snap.docs.map((d) => ({ ...(d.data() as Product), id: d.id }));
  } catch {
    return PRODUCTS;
  }
}

export async function fetchProductById(id: string): Promise<Product | null> {
  if (!db) return PRODUCTS.find((p) => p.id === id) || PRODUCTS[0] || null;
  try {
    const ref = doc(db, "products", id);
    const snap = await getDoc(ref);
    if (snap.exists()) return { ...(snap.data() as Product), id: snap.id };
    return PRODUCTS.find((p) => p.id === id) || PRODUCTS[0] || null;
  } catch {
    return PRODUCTS.find((p) => p.id === id) || PRODUCTS[0] || null;
  }
}

export async function saveProduct(product: Product): Promise<void> {
  if (!db) throw new Error("Firebase is not configured.");
  await setDoc(doc(db, "products", product.id), product);
}

export async function deleteProduct(id: string): Promise<void> {
  if (!db) throw new Error("Firebase is not configured.");
  await deleteDoc(doc(db, "products", id));
}

export async function seedDefaultProducts(): Promise<void> {
  if (!db) throw new Error("Firebase is not configured.");
  for (const p of PRODUCTS) {
    await setDoc(doc(db, "products", p.id), p);
  }
}

// ── GALLERY ───────────────────────────────────────────────────────────────────
export async function fetchGallery(): Promise<GalleryItem[]> {
  if (!db) {
    return DEFAULT_GALLERY_ITEMS.map((item, idx) => ({
      ...item,
      id: `default-${idx + 1}`,
    }));
  }
  try {
    const q = query(collection(db, "gallery"), orderBy("order", "asc"));
    const snap = await getDocs(q);
    if (snap.empty) {
      await seedDefaultGallery().catch(() => {});
      return DEFAULT_GALLERY_ITEMS.map((item, idx) => ({
        ...item,
        id: `lookbox-${idx + 1}`,
      }));
    }
    return snap.docs.map((d) => ({ ...(d.data() as Omit<GalleryItem, "id">), id: d.id }));
  } catch {
    return DEFAULT_GALLERY_ITEMS.map((item, idx) => ({
      ...item,
      id: `default-${idx + 1}`,
    }));
  }
}

export async function addGalleryItem(item: Omit<GalleryItem, "id">): Promise<string> {
  if (!db) throw new Error("Firebase is not configured.");
  const ref = await addDoc(collection(db, "gallery"), item);
  return ref.id;
}

export async function updateGalleryItem(
  id: string,
  data: Partial<Omit<GalleryItem, "id">>
): Promise<void> {
  if (!db) throw new Error("Firebase is not configured.");
  await updateDoc(doc(db, "gallery", id), data);
}

export async function deleteGalleryItem(id: string): Promise<void> {
  if (!db) throw new Error("Firebase is not configured.");
  await deleteDoc(doc(db, "gallery", id));
}

export async function seedDefaultGallery(): Promise<void> {
  if (!db) throw new Error("Firebase is not configured.");
  for (let i = 0; i < DEFAULT_GALLERY_ITEMS.length; i++) {
    await setDoc(doc(db, "gallery", `lookbox-${i + 1}`), DEFAULT_GALLERY_ITEMS[i]);
  }
}

export interface PageContent {
  productsHeroTitle: string;
  productsHeroHighlight: string;
  productsHeroSubtitle: string;
  productsHeroImage: string;
  galleryEyebrow: string;
  galleryTitle: string;
  galleryHighlight: string;
  gallerySubtitle: string;
  productCustomNote: string;
  productMetalOptions: string[];
  productEnquireCta: string;
  productBackCta: string;
  privacyLastUpdated: string;
  privacyBody: string;
  termsLastUpdated: string;
  termsBody: string;
}

export const DEFAULT_PAGE_CONTENT: PageContent = {
  productsHeroTitle: "Iced",
  productsHeroHighlight: "archive.",
  productsHeroSubtitle:
    "Hand-set pendants, heavy Cuban links, baguette bussdowns, and custom grillz. Explore signature silhouettes or commission a 1-of-1 piece built around your attitude.",
  productsHeroImage: IMAGES.h1,
  galleryEyebrow: "LOOKBOX // ARCHIVE",
  galleryTitle: "THE",
  galleryHighlight: "LOOKBOX.",
  gallerySubtitle:
    "Unfiltered frames of custom ice, heavy links, and bespoke wristwear. Built around the culture of hip-hop, streetwear, and unapologetic self-expression.",
  productCustomNote:
    "Every piece is customised to your exact dimensions, metal choice, and stone setting.",
  productMetalOptions: [
    "14K Gold · Lab Diamond",
    "14K Gold · VVS Moissanite",
    "10K Gold · VVS Moissanite",
    "925 Silver · VVS Moissanite",
  ],
  productEnquireCta: "ENQUIRE / REQUEST CAD",
  productBackCta: "BACK TO VAULT",
  privacyLastUpdated: "LAST UPDATED: 2026",
  privacyBody: `1. INFORMATION WE COLLECT
When you submit an enquiry or contact form on ICEDFLX, we collect the details you provide—such as your name, email address, WhatsApp number or Instagram handle, design preferences, budget range, and shipping destination—solely to prepare your custom jewellery quote, 3D CAD renders, and order fulfilment.

2. HOW WE USE YOUR INFORMATION
Your information is used strictly to communicate with you regarding your custom piece, wholesale inquiry, or order status. We never sell, rent, or trade your personal details to third-party marketers.

3. DESIGN CONFIDENTIALITY
All custom sketches, logos, and unreleased drop concepts shared with ICEDFLX are treated as confidential. Bilateral NDA protection is available upon request for artist and brand commissions.

4. CONTACT US
For any privacy-related questions or to request deletion of your enquiry data, contact us at hello@icedflx.com.`,
  termsLastUpdated: "LAST UPDATED: 2026",
  termsBody: `1. CUSTOM COMMISSIONS & CAD APPROVAL
Every custom ICEDFLX piece is made to order based on your approved 3D CAD render, dimensions, metal selection, and stone specification. Production begins only after you confirm the final CAD design.

2. PRICING & ESTIMATES
Quotes provided through our enquiry desk reflect current metal weights and stone grades. Final pricing is confirmed prior to casting and deposit.

3. PRODUCTION & SHIPPING
Standard custom production takes 7–14 business days following CAD approval. All orders ship via insured worldwide express courier with tracking.

4. CONTACT
Questions about these terms? Reach out at hello@icedflx.com or via our Enquiries page.`,
};

export async function fetchPageContent(): Promise<PageContent> {
  if (!db) return DEFAULT_PAGE_CONTENT;
  try {
    const ref = doc(db, "settings", "pages");
    const snap = await getDoc(ref);
    if (snap.exists()) {
      return { ...DEFAULT_PAGE_CONTENT, ...(snap.data() as Partial<PageContent>) };
    }
    await setDoc(ref, DEFAULT_PAGE_CONTENT).catch(() => {});
    return DEFAULT_PAGE_CONTENT;
  } catch {
    return DEFAULT_PAGE_CONTENT;
  }
}

export async function savePageContent(content: PageContent): Promise<void> {
  if (!db) throw new Error("Firebase is not configured.");
  await setDoc(doc(db, "settings", "pages"), content);
}

// ── CONTACTS ──────────────────────────────────────────────────────────────────
export async function submitContact(
  data: Omit<ContactSubmission, "id" | "status" | "createdAt">
): Promise<void> {
  if (!db) return;
  await addDoc(collection(db, "contacts"), {
    ...data,
    status: "New",
    createdAt: serverTimestamp(),
  });
}

export async function fetchContacts(): Promise<ContactSubmission[]> {
  if (!db) return [];
  const q = query(collection(db, "contacts"), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ ...(d.data() as Omit<ContactSubmission, "id">), id: d.id }));
}

export async function updateContactStatus(
  id: string,
  status: ContactSubmission["status"]
): Promise<void> {
  if (!db) return;
  await updateDoc(doc(db, "contacts", id), { status });
}

export async function deleteContact(id: string): Promise<void> {
  if (!db) return;
  await deleteDoc(doc(db, "contacts", id));
}

// ── ENQUIRIES ─────────────────────────────────────────────────────────────────
export async function submitEnquiry(
  data: Omit<EnquirySubmission, "id" | "status" | "createdAt">
): Promise<void> {
  if (!db) return;
  await addDoc(collection(db, "enquiries"), {
    ...data,
    status: "New",
    createdAt: serverTimestamp(),
  });
}

export async function fetchEnquiries(): Promise<EnquirySubmission[]> {
  if (!db) return [];
  const q = query(collection(db, "enquiries"), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ ...(d.data() as Omit<EnquirySubmission, "id">), id: d.id }));
}

export async function updateEnquiryStatus(
  id: string,
  status: EnquirySubmission["status"]
): Promise<void> {
  if (!db) return;
  await updateDoc(doc(db, "enquiries", id), { status });
}

export async function deleteEnquiry(id: string): Promise<void> {
  if (!db) return;
  await deleteDoc(doc(db, "enquiries", id));
}

// ── CLOUDINARY UPLOAD ─────────────────────────────────────────────────────────
export async function uploadToCloudinary(file: File, folder = "icedflx"): Promise<string> {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("folder", folder);

  const res = await fetch("/api/upload", {
    method: "POST",
    body: formData,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Upload failed");
  return data.url as string;
}
