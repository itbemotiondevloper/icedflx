"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updatePassword,
  EmailAuthProvider,
  reauthenticateWithCredential,
  User,
} from "firebase/auth";
import {
  auth,
  isFirebaseConfigured,
  fetchProducts,
  saveProduct,
  deleteProduct,
  fetchGallery,
  addGalleryItem,
  deleteGalleryItem,
  fetchContacts,
  updateContactStatus,
  deleteContact,
  fetchEnquiries,
  updateEnquiryStatus,
  deleteEnquiry,
  fetchPageContent,
  savePageContent,
  DEFAULT_PAGE_CONTENT,
  uploadToCloudinary,
  GalleryItem,
  ContactSubmission,
  EnquirySubmission,
  PageContent,
} from "@/lib/firebase";
import { IMAGES, Product } from "@/data/assets";

type Tab = "overview" | "products" | "gallery" | "enquiries" | "contacts" | "settings";

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "10px 14px",
  background: "#13161f",
  border: "1px solid #262b38",
  borderRadius: "8px",
  color: "#f5f5f7",
  fontSize: "14px",
  outline: "none",
  fontFamily: "var(--font-sans, sans-serif)",
};

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "11px",
  fontWeight: 600,
  letterSpacing: "0.08em",
  color: "#8e95a5",
  marginBottom: "6px",
  textTransform: "uppercase",
};

const cardStyle: React.CSSProperties = {
  background: "#0f1219",
  border: "1px solid #1e2330",
  borderRadius: "12px",
  padding: "20px",
};

const primaryBtnStyle: React.CSSProperties = {
  background: "#c98b5b",
  color: "#090b10",
  border: "none",
  borderRadius: "8px",
  padding: "10px 18px",
  fontSize: "13px",
  fontWeight: 700,
  letterSpacing: "0.05em",
  cursor: "pointer",
};

const secondaryBtnStyle: React.CSSProperties = {
  background: "#181c26",
  color: "#e2e5ec",
  border: "1px solid #2a3040",
  borderRadius: "8px",
  padding: "10px 16px",
  fontSize: "13px",
  fontWeight: 600,
  cursor: "pointer",
};

const dangerBtnStyle: React.CSSProperties = {
  background: "rgba(239, 68, 68, 0.12)",
  color: "#f87171",
  border: "1px solid rgba(239, 68, 68, 0.25)",
  borderRadius: "8px",
  padding: "8px 14px",
  fontSize: "12px",
  fontWeight: 600,
  cursor: "pointer",
};

export default function AdminPage() {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");

  const [tab, setTab] = useState<Tab>("overview");
  const [statusMsg, setStatusMsg] = useState("");

  const [products, setProducts] = useState<Product[]>([]);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [enquiries, setEnquiries] = useState<EnquirySubmission[]>([]);
  const [contacts, setContacts] = useState<ContactSubmission[]>([]);
  const [pageContent, setPageContent] = useState<PageContent>(DEFAULT_PAGE_CONTENT);
  const [uploading, setUploading] = useState(false);

  // Search & Filter states
  const [enqSearch, setEnqSearch] = useState("");
  const [enqStatusFilter, setEnqStatusFilter] = useState("All");
  const [enqTypeFilter, setEnqTypeFilter] = useState("All");
  const [contactSearch, setContactSearch] = useState("");
  const [contactStatusFilter, setContactStatusFilter] = useState("All");

  // Password change states
  const [currentPass, setCurrentPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [passLoading, setPassLoading] = useState(false);

  useEffect(() => {
    const onPopState = () => {
      setEditingProduct(null);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    if (!auth) {
      setAuthLoading(false);
      return;
    }
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthLoading(false);
      if (u) loadAll();
    });
    return () => unsub();
  }, []);

  const loadAll = async () => {
    const [p, g, e, c, pc] = await Promise.all([
      fetchProducts(),
      fetchGallery(),
      fetchEnquiries(),
      fetchContacts(),
      fetchPageContent(),
    ]);
    setProducts(p);
    setGallery(g);
    setEnquiries(e);
    setContacts(c);
    setPageContent(pc);
  };

  const flash = (msg: string) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(""), 4000);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth) return;
    setAuthError("");
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err: unknown) {
      setAuthError(err instanceof Error ? err.message : "Login failed");
    }
  };

  const handleLogout = async () => {
    if (!auth) return;
    await signOut(auth);
  };

  const handleProductMainImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file || !editingProduct) return;
    setUploading(true);
    try {
      const url = await uploadToCloudinary(file, "icedflx/products");
      setEditingProduct({ ...editingProduct, img: url });
      await addGalleryItem({
        url,
        alt: editingProduct.name || file.name.replace(/\.[^/.]+$/, ""),
        order: gallery.length + 1,
      }).catch(() => {});
      flash("Main image uploaded to Cloudinary & added to Lookbox.");
    } catch (err: unknown) {
      flash(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleProductGalleryUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file || !editingProduct) return;
    setUploading(true);
    try {
      const url = await uploadToCloudinary(file, "icedflx/products");
      setEditingProduct({
        ...editingProduct,
        gallery: [...editingProduct.gallery, url],
      });
      await addGalleryItem({
        url,
        alt: editingProduct.name || file.name.replace(/\.[^/.]+$/, ""),
        order: gallery.length + 1,
      }).catch(() => {});
      flash("Gallery image added & synced to Lookbox.");
    } catch (err: unknown) {
      flash(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;
    try {
      await saveProduct(editingProduct);
      setEditingProduct(null);
      await loadAll();
      flash("Product saved to Firestore.");
    } catch (err: unknown) {
      flash(err instanceof Error ? err.message : "Save failed");
    }
  };

  const handleDeleteProduct = async (id: string) => {
    await deleteProduct(id);
    await loadAll();
    flash("Product deleted.");
  };

  const handleAddGalleryImage = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadToCloudinary(file, "icedflx/gallery");
      await addGalleryItem({
        url,
        alt: file.name.replace(/\.[^/.]+$/, ""),
        order: gallery.length + 1,
      });
      await loadAll();
      flash("Image added to Lookbox.");
    } catch (err: unknown) {
      flash(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteGallery = async (id: string) => {
    await deleteGalleryItem(id);
    await loadAll();
    flash("Gallery image removed.");
  };

  if (!isFirebaseConfigured) {
    return (
      <div style={{ minHeight: "100vh", background: "#090b10", color: "#fff", padding: "60px 40px" }}>
        <h1 style={{ fontSize: "24px", marginBottom: "12px" }}>Firebase Not Configured</h1>
        <p style={{ color: "#8e95a5" }}>
          Add your Firebase &amp; Cloudinary keys to <code>.env.local</code> and restart the server.
        </p>
      </div>
    );
  }

  if (authLoading) {
    return (
      <div style={{ minHeight: "100vh", background: "#090b10", color: "#8e95a5", display: "grid", placeItems: "center" }}>
        Loading Admin Panel...
      </div>
    );
  }

  if (!user) {
    return (
      <div style={{ minHeight: "100vh", background: "#090b10", display: "grid", placeItems: "center", padding: "24px" }}>
        <form onSubmit={handleLogin} style={{ ...cardStyle, width: "100%", maxWidth: "400px", padding: "32px" }}>
          <div style={{ fontSize: "11px", color: "#c98b5b", letterSpacing: "0.14em", fontWeight: 700, marginBottom: "8px" }}>
            ICEDFLX // ADMIN PANEL
          </div>
          <h1 style={{ fontSize: "24px", marginBottom: "24px", color: "#fff" }}>Sign In</h1>
          {authError && (
            <div style={{ background: "rgba(239,68,68,0.12)", color: "#f87171", padding: "10px 12px", borderRadius: "8px", fontSize: "13px", marginBottom: "16px" }}>
              {authError}
            </div>
          )}
          <div style={{ marginBottom: "16px" }}>
            <label style={labelStyle} htmlFor="adm-email">Email</label>
            <input id="adm-email" style={inputStyle} type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div style={{ marginBottom: "24px" }}>
            <label style={labelStyle} htmlFor="adm-pass">Password</label>
            <input id="adm-pass" style={inputStyle} type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <button type="submit" style={{ ...primaryBtnStyle, width: "100%", padding: "12px" }}>
            Sign In to Dashboard
          </button>
        </form>
      </div>
    );
  }

  const navItems: { id: Tab; label: string; count?: number }[] = [
    { id: "overview", label: "Overview" },
    { id: "products", label: "Products", count: products.length },
    { id: "gallery", label: "Lookbox Gallery", count: gallery.length },
    { id: "enquiries", label: "Enquiries", count: enquiries.length },
    { id: "contacts", label: "Contacts", count: contacts.length },
    { id: "settings", label: "Settings" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#090b10", color: "#f5f5f7", display: "flex", fontFamily: "var(--font-sans, sans-serif)" }}>
      {/* SIDEBAR */}
      <aside style={{ width: "250px", background: "#0d1017", borderRight: "1px solid #1e2330", padding: "24px 16px", display: "flex", flexDirection: "column", flexShrink: 0 }}>
        <div style={{ padding: "0 12px 24px", borderBottom: "1px solid #1e2330", marginBottom: "20px" }}>
          <img src={IMAGES.logo_nav} alt="ICEDFLX" style={{ height: "24px", width: "auto", display: "block" }} />
          <div style={{ fontSize: "11px", color: "#c98b5b", letterSpacing: "0.1em", marginTop: "8px" }}>ADMIN DASHBOARD</div>
        </div>

        <div role="navigation" style={{ display: "flex", flexDirection: "column", gap: "6px", flex: 1 }}>
          {navItems.map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "11px 14px",
                  borderRadius: "8px",
                  border: "none",
                  background: active ? "rgba(201, 139, 91, 0.14)" : "transparent",
                  color: active ? "#c98b5b" : "#9ca3af",
                  fontWeight: active ? 700 : 500,
                  fontSize: "14px",
                  cursor: "pointer",
                  textAlign: "left",
                }}
              >
                <span>{item.label}</span>
                {item.count !== undefined && (
                  <span style={{ fontSize: "12px", background: "#181c26", color: "#cbd5e1", padding: "2px 8px", borderRadius: "999px" }}>
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div style={{ borderTop: "1px solid #1e2330", paddingTop: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
          <Link href="/" target="_blank" style={{ ...secondaryBtnStyle, textAlign: "center", textDecoration: "none", display: "block" }}>
            View Live Site ↗
          </Link>
          <button type="button" onClick={handleLogout} style={{ ...dangerBtnStyle, width: "100%" }}>
            Sign Out
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main style={{ flex: 1, padding: "28px 36px", overflowY: "auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "28px" }}>
          <div>
            <h1 style={{ fontSize: "24px", fontWeight: 700, margin: 0, textTransform: "capitalize" }}>
              {tab === "gallery" ? "Lookbox Gallery" : tab}
            </h1>
            <p style={{ fontSize: "13px", color: "#8e95a5", margin: "4px 0 0" }}>
              Signed in as {user.email}
            </p>
          </div>
          {statusMsg && (
            <div style={{ background: "rgba(201,139,91,0.16)", border: "1px solid #c98b5b", color: "#f5d0b5", padding: "8px 16px", borderRadius: "8px", fontSize: "13px" }}>
              {statusMsg}
            </div>
          )}
        </div>

        {/* OVERVIEW */}
        {tab === "overview" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px", marginBottom: "28px" }}>
              <div style={cardStyle}>
                <div style={labelStyle}>Total Products</div>
                <div style={{ fontSize: "32px", fontWeight: 700, color: "#fff" }}>{products.length}</div>
              </div>
              <div style={cardStyle}>
                <div style={labelStyle}>Lookbox Images</div>
                <div style={{ fontSize: "32px", fontWeight: 700, color: "#fff" }}>{gallery.length}</div>
              </div>
              <div style={cardStyle}>
                <div style={labelStyle}>Enquiries</div>
                <div style={{ fontSize: "32px", fontWeight: 700, color: "#c98b5b" }}>{enquiries.length}</div>
              </div>
              <div style={cardStyle}>
                <div style={labelStyle}>Contact Messages</div>
                <div style={{ fontSize: "32px", fontWeight: 700, color: "#fff" }}>{contacts.length}</div>
              </div>
            </div>

            <div style={cardStyle}>
              <h2 style={{ fontSize: "16px", marginBottom: "12px" }}>Quick Actions</h2>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <button type="button" style={primaryBtnStyle} onClick={() => setTab("products")}>
                  Manage Products
                </button>
                <button type="button" style={secondaryBtnStyle} onClick={() => setTab("gallery")}>
                  Upload Lookbox Photos
                </button>
                <button type="button" style={secondaryBtnStyle} onClick={() => setTab("enquiries")}>
                  View Enquiries
                </button>
              </div>
            </div>
          </div>
        )}

        {/* PRODUCTS */}
        {tab === "products" && (
          <div>
            {editingProduct ? (
              <form onSubmit={handleSaveProduct} style={{ ...cardStyle, maxWidth: "860px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
                  <h2 style={{ fontSize: "18px", color: "#c98b5b", margin: 0 }}>
                    Edit Product — {editingProduct.name || "New Piece"}
                  </h2>
                  <button
                    type="button"
                    style={secondaryBtnStyle}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setEditingProduct(null);
                    }}
                  >
                    ← Back to Products
                  </button>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "16px", marginBottom: "16px" }}>
                  <div>
                    <label style={labelStyle}>Product ID (Slug)</label>
                    <input style={inputStyle} type="text" value={editingProduct.id} onChange={(e) => setEditingProduct({ ...editingProduct, id: e.target.value })} required />
                  </div>
                  <div>
                    <label style={labelStyle}>Name</label>
                    <input style={inputStyle} type="text" value={editingProduct.name} onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })} required />
                  </div>
                  <div>
                    <label style={labelStyle}>Category</label>
                    <select style={inputStyle} value={editingProduct.category} onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value })}>
                      <option value="Pendants">Pendants</option>
                      <option value="Watch">Watch</option>
                      <option value="Grills">Grills</option>
                      <option value="Ring">Ring</option>
                      <option value="Bracelets">Bracelets</option>
                      <option value="Chains">Chains</option>
                    </select>
                  </div>
                  <div>
                    <label style={labelStyle}>Badge</label>
                    <input style={inputStyle} type="text" value={editingProduct.badge} onChange={(e) => setEditingProduct({ ...editingProduct, badge: e.target.value })} />
                  </div>
                </div>

                <div style={{ marginBottom: "16px" }}>
                  <label style={labelStyle}>Tagline</label>
                  <input style={inputStyle} type="text" value={editingProduct.tagline} onChange={(e) => setEditingProduct({ ...editingProduct, tagline: e.target.value })} />
                </div>

                <div style={{ marginBottom: "16px" }}>
                  <label style={labelStyle}>Description</label>
                  <textarea style={{ ...inputStyle, minHeight: "90px" }} value={editingProduct.description} onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })} />
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "12px", marginBottom: "16px" }}>
                  {["Setting", "Dimensions", "CAD Lead", "Finish"].map((specKey) => (
                    <div key={specKey}>
                      <label style={labelStyle}>{specKey}</label>
                      <input
                        style={inputStyle}
                        type="text"
                        value={editingProduct.specs?.[specKey] || ""}
                        onChange={(e) =>
                          setEditingProduct({
                            ...editingProduct,
                            specs: { ...(editingProduct.specs || {}), [specKey]: e.target.value },
                          })
                        }
                      />
                    </div>
                  ))}
                </div>

                <div style={{ marginBottom: "16px" }}>
                  <label style={labelStyle}>Metal &amp; Stone Options for This Product (One per line, optional)</label>
                  <textarea
                    style={{ ...inputStyle, minHeight: "85px" }}
                    placeholder="Leave blank to use default options"
                    value={(editingProduct.metalOptions || []).join("\n")}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        metalOptions: e.target.value ? e.target.value.split("\n") : [],
                      })
                    }
                  />
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "16px" }}>
                  <div>
                    <label style={labelStyle}>Enquire Button Text (optional)</label>
                    <input
                      style={inputStyle}
                      type="text"
                      placeholder="ENQUIRE / REQUEST CAD"
                      value={editingProduct.enquireCta || ""}
                      onChange={(e) => setEditingProduct({ ...editingProduct, enquireCta: e.target.value })}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Back Button Text (optional)</label>
                    <input
                      style={inputStyle}
                      type="text"
                      placeholder="BACK TO VAULT"
                      value={editingProduct.backCta || ""}
                      onChange={(e) => setEditingProduct({ ...editingProduct, backCta: e.target.value })}
                    />
                  </div>
                </div>

                <div style={{ marginBottom: "16px" }}>
                  <label style={labelStyle}>Main Image (Cloudinary Upload or URL)</label>
                  <div style={{ display: "flex", gap: "12px", alignItems: "center", flexWrap: "wrap" }}>
                    <input style={{ ...inputStyle, flex: 1, minWidth: "240px" }} type="text" value={editingProduct.img} onChange={(e) => setEditingProduct({ ...editingProduct, img: e.target.value })} />
                    <label style={{ ...secondaryBtnStyle, cursor: "pointer" }}>
                      {uploading ? "Uploading..." : "Upload Image"}
                      <input type="file" accept="image/*" onChange={handleProductMainImageUpload} disabled={uploading} style={{ display: "none" }} />
                    </label>
                  </div>
                </div>

                <div style={{ marginBottom: "20px" }}>
                  <label style={labelStyle}>Gallery Images ({editingProduct.gallery.length})</label>
                  <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "10px" }}>
                    {editingProduct.gallery.map((g, idx) => (
                      <div key={idx} style={{ position: "relative", width: "76px", height: "76px" }}>
                        <img src={IMAGES[g] || g} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "6px", border: "1px solid #2a3040" }} />
                        <button
                          type="button"
                          onClick={() => setEditingProduct({ ...editingProduct, gallery: editingProduct.gallery.filter((_, i) => i !== idx) })}
                          style={{ position: "absolute", top: "-6px", right: "-6px", background: "#ef4444", color: "#fff", border: "none", borderRadius: "50%", width: "20px", height: "20px", cursor: "pointer", fontSize: "11px" }}
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                  <label style={{ ...secondaryBtnStyle, display: "inline-block", cursor: "pointer" }}>
                    + Add Gallery Image
                    <input type="file" accept="image/*" onChange={handleProductGalleryUpload} disabled={uploading} style={{ display: "none" }} />
                  </label>
                </div>

                <div style={{ display: "flex", gap: "10px" }}>
                  <button type="submit" style={primaryBtnStyle} disabled={uploading}>
                    {uploading ? "Uploading..." : "Save Product"}
                  </button>
                  <button type="button" style={secondaryBtnStyle} onClick={() => setEditingProduct(null)}>
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <>
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    await savePageContent(pageContent);
                    flash("Products & Product Details sections saved.");
                  }}
                  style={{ ...cardStyle, marginBottom: "28px" }}
                >
                  <h2 style={{ fontSize: "16px", color: "#c98b5b", marginBottom: "16px" }}>
                    1. Products Page — Hero Content
                  </h2>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "14px" }}>
                    <div>
                      <label style={labelStyle}>Hero Title</label>
                      <input style={inputStyle} type="text" value={pageContent.productsHeroTitle} onChange={(e) => setPageContent({ ...pageContent, productsHeroTitle: e.target.value })} />
                    </div>
                    <div>
                      <label style={labelStyle}>Hero Highlight (Orange)</label>
                      <input style={inputStyle} type="text" value={pageContent.productsHeroHighlight} onChange={(e) => setPageContent({ ...pageContent, productsHeroHighlight: e.target.value })} />
                    </div>
                  </div>
                  <div style={{ marginBottom: "14px" }}>
                    <label style={labelStyle}>Hero Subtitle</label>
                    <textarea style={{ ...inputStyle, minHeight: "75px" }} value={pageContent.productsHeroSubtitle} onChange={(e) => setPageContent({ ...pageContent, productsHeroSubtitle: e.target.value })} />
                  </div>
                  <div style={{ marginBottom: "14px" }}>
                    <label style={labelStyle}>Hero Background Image (Cloudinary)</label>
                    <div style={{ display: "flex", gap: "12px", alignItems: "center", flexWrap: "wrap" }}>
                      <input style={{ ...inputStyle, flex: 1, minWidth: "240px" }} type="text" value={pageContent.productsHeroImage} onChange={(e) => setPageContent({ ...pageContent, productsHeroImage: e.target.value })} />
                      <label style={{ ...secondaryBtnStyle, cursor: "pointer" }}>
                        {uploading ? "Uploading..." : "Upload Image"}
                        <input
                          type="file"
                          accept="image/*"
                          disabled={uploading}
                          style={{ display: "none" }}
                          onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            setUploading(true);
                            try {
                              const url = await uploadToCloudinary(file, "icedflx/pages");
                              setPageContent({ ...pageContent, productsHeroImage: url });
                              await addGalleryItem({
                                url,
                                alt: "Products Hero",
                                order: gallery.length + 1,
                              }).catch(() => {});
                              flash("Products hero image uploaded & added to Lookbox.");
                            } finally {
                              setUploading(false);
                            }
                          }}
                        />
                      </label>
                    </div>
                  </div>
                  <button type="submit" style={primaryBtnStyle} disabled={uploading}>
                    Save Page Content
                  </button>
                </form>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                  <h2 style={{ fontSize: "16px", color: "#fff", margin: 0 }}>
                    2. Products Catalog ({products.length})
                  </h2>
                  <button
                    type="button"
                    style={primaryBtnStyle}
                    onClick={() =>
                      setEditingProduct({
                        id: `piece-${Date.now()}`,
                        name: "",
                        category: "Pendants",
                        badge: "CUSTOM",
                        tagline: "",
                        description: "",
                        img: IMAGES.cross,
                        gallery: [],
                        specs: {
                          Setting: "Micro-Pavé",
                          Dimensions: "Custom",
                          "CAD Lead": "24-48 Hours",
                          Finish: "Hand-Set Mirror Polish",
                        },
                      })
                    }
                  >
                    + Add New Product
                  </button>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "16px" }}>
                  {products.map((p) => (
                    <div key={p.id} style={{ ...cardStyle, padding: "14px", display: "flex", flexDirection: "column", gap: "10px" }}>
                      <img src={IMAGES[p.img] || p.img} alt={p.name} style={{ width: "100%", aspectRatio: "4/5", objectFit: "cover", borderRadius: "8px" }} />
                      <div style={{ fontSize: "11px", color: "#c98b5b", fontWeight: 700 }}>{p.category.toUpperCase()}</div>
                      <div style={{ fontSize: "16px", fontWeight: 600 }}>{p.name}</div>
                      <div style={{ display: "flex", gap: "8px", marginTop: "auto" }}>
                        <button
                          type="button"
                          style={{ ...primaryBtnStyle, flex: 1, padding: "8px" }}
                          onClick={() => {
                            window.history.pushState({ editing: p.id }, "");
                            setEditingProduct(p);
                          }}
                        >
                          Edit
                        </button>
                        <button type="button" style={dangerBtnStyle} onClick={() => handleDeleteProduct(p.id)}>
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {/* GALLERY */}
        {tab === "gallery" && (
          <div>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                await savePageContent(pageContent);
                flash("Lookbox Gallery section saved.");
              }}
              style={{ ...cardStyle, marginBottom: "28px" }}
            >
              <h2 style={{ fontSize: "16px", color: "#c98b5b", marginBottom: "16px" }}>
                1. Lookbox Gallery Page — Hero Section
              </h2>
              <div style={{ marginBottom: "14px" }}>
                <label style={labelStyle}>Eyebrow</label>
                <input style={inputStyle} type="text" value={pageContent.galleryEyebrow} onChange={(e) => setPageContent({ ...pageContent, galleryEyebrow: e.target.value })} />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "14px" }}>
                <div>
                  <label style={labelStyle}>Title</label>
                  <input style={inputStyle} type="text" value={pageContent.galleryTitle} onChange={(e) => setPageContent({ ...pageContent, galleryTitle: e.target.value })} />
                </div>
                <div>
                  <label style={labelStyle}>Highlight (Italic)</label>
                  <input style={inputStyle} type="text" value={pageContent.galleryHighlight} onChange={(e) => setPageContent({ ...pageContent, galleryHighlight: e.target.value })} />
                </div>
              </div>
              <div style={{ marginBottom: "16px" }}>
                <label style={labelStyle}>Subtitle</label>
                <textarea style={{ ...inputStyle, minHeight: "80px" }} value={pageContent.gallerySubtitle} onChange={(e) => setPageContent({ ...pageContent, gallerySubtitle: e.target.value })} />
              </div>
              <button type="submit" style={primaryBtnStyle} disabled={uploading}>
                Save Gallery Page Section
              </button>
            </form>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
              <h2 style={{ fontSize: "16px", color: "#fff", margin: 0 }}>
                2. Lookbox Images ({gallery.length})
              </h2>
              <label style={{ ...primaryBtnStyle, display: "inline-block", cursor: "pointer" }}>
                {uploading ? "Uploading..." : "+ Upload Lookbox Image"}
                <input type="file" accept="image/*" onChange={handleAddGalleryImage} disabled={uploading} style={{ display: "none" }} />
              </label>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))", gap: "14px" }}>
              {gallery.map((g) => (
                <div key={g.id} style={{ ...cardStyle, padding: "10px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <img src={g.url} alt={g.alt} style={{ width: "100%", aspectRatio: "1/1", objectFit: "cover", borderRadius: "8px" }} />
                  <div style={{ fontSize: "12px", color: "#9ca3af", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{g.alt}</div>
                  <button type="button" style={dangerBtnStyle} onClick={() => handleDeleteGallery(g.id)}>
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ENQUIRIES */}
        {tab === "enquiries" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginBottom: "6px" }}>
              <input
                type="text"
                placeholder="Search name, contact, WhatsApp/IG, design..."
                value={enqSearch}
                onChange={(e) => setEnqSearch(e.target.value)}
                style={{ ...inputStyle, flex: 1, minWidth: "240px" }}
              />
              <select
                value={enqStatusFilter}
                onChange={(e) => setEnqStatusFilter(e.target.value)}
                style={{ ...inputStyle, width: "auto" }}
              >
                <option value="All">All Statuses</option>
                <option value="New">New</option>
                <option value="In Progress">In Progress</option>
                <option value="Quoted">Quoted</option>
                <option value="Completed">Completed</option>
              </select>
              <select
                value={enqTypeFilter}
                onChange={(e) => setEnqTypeFilter(e.target.value)}
                style={{ ...inputStyle, width: "auto" }}
              >
                <option value="All">All Types</option>
                <option value="Retail">Retail</option>
                <option value="Wholesale">Wholesale</option>
              </select>
            </div>
            {enquiries.filter((eq) => {
              const q = enqSearch.toLowerCase();
              const matchQ =
                !q ||
                eq.fullName.toLowerCase().includes(q) ||
                eq.contactDetails.toLowerCase().includes(q) ||
                eq.whatsappOrInsta.toLowerCase().includes(q) ||
                eq.designDescription.toLowerCase().includes(q);
              const matchStatus = enqStatusFilter === "All" || eq.status === enqStatusFilter;
              const matchType = enqTypeFilter === "All" || eq.orderType === enqTypeFilter;
              return matchQ && matchStatus && matchType;
            }).length === 0 && <div style={cardStyle}>No matching enquiries found.</div>}
            {enquiries
              .filter((eq) => {
                const q = enqSearch.toLowerCase();
                const matchQ =
                  !q ||
                  eq.fullName.toLowerCase().includes(q) ||
                  eq.contactDetails.toLowerCase().includes(q) ||
                  eq.whatsappOrInsta.toLowerCase().includes(q) ||
                  eq.designDescription.toLowerCase().includes(q);
                const matchStatus = enqStatusFilter === "All" || eq.status === enqStatusFilter;
                const matchType = enqTypeFilter === "All" || eq.orderType === enqTypeFilter;
                return matchQ && matchStatus && matchType;
              })
              .map((eq) => (
              <div key={eq.id} style={cardStyle}>
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "10px", marginBottom: "10px" }}>
                  <div>
                    <strong style={{ fontSize: "16px" }}>{eq.fullName}</strong>
                    <span style={{ color: "#c98b5b", fontSize: "13px", marginLeft: "10px" }}>
                      {eq.orderType} · {eq.budget}
                    </span>
                  </div>
                  <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                    <select
                      value={eq.status}
                      onChange={async (e) => {
                        await updateEnquiryStatus(eq.id, e.target.value as EnquirySubmission["status"]);
                        await loadAll();
                      }}
                      style={{ ...inputStyle, width: "auto", padding: "6px 10px" }}
                    >
                      <option value="New">New</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Quoted">Quoted</option>
                      <option value="Completed">Completed</option>
                    </select>
                    <button type="button" style={dangerBtnStyle} onClick={async () => { await deleteEnquiry(eq.id); await loadAll(); }}>
                      Delete
                    </button>
                  </div>
                </div>
                <div style={{ fontSize: "13px", color: "#9ca3af", lineHeight: 1.6 }}>
                  <div><b>Contact:</b> {eq.contactDetails} &nbsp;|&nbsp; <b>WhatsApp / IG:</b> {eq.whatsappOrInsta}</div>
                  <div><b>Material:</b> {eq.materialCombination} &nbsp;|&nbsp; <b>Ship &amp; Date:</b> {eq.shippingAndDate}</div>
                  <div style={{ marginTop: "6px", color: "#f5f5f7" }}><b>Design:</b> {eq.designDescription}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* CONTACTS */}
        {tab === "contacts" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginBottom: "6px" }}>
              <input
                type="text"
                placeholder="Search name, email, WhatsApp/IG, message..."
                value={contactSearch}
                onChange={(e) => setContactSearch(e.target.value)}
                style={{ ...inputStyle, flex: 1, minWidth: "240px" }}
              />
              <select
                value={contactStatusFilter}
                onChange={(e) => setContactStatusFilter(e.target.value)}
                style={{ ...inputStyle, width: "auto" }}
              >
                <option value="All">All Statuses</option>
                <option value="New">New</option>
                <option value="Replied">Replied</option>
                <option value="Archived">Archived</option>
              </select>
            </div>
            {contacts.filter((c) => {
              const q = contactSearch.toLowerCase();
              const matchQ =
                !q ||
                c.name.toLowerCase().includes(q) ||
                c.email.toLowerCase().includes(q) ||
                c.whatsappOrInsta.toLowerCase().includes(q) ||
                c.message.toLowerCase().includes(q);
              const matchStatus = contactStatusFilter === "All" || c.status === contactStatusFilter;
              return matchQ && matchStatus;
            }).length === 0 && <div style={cardStyle}>No matching contact messages found.</div>}
            {contacts
              .filter((c) => {
                const q = contactSearch.toLowerCase();
                const matchQ =
                  !q ||
                  c.name.toLowerCase().includes(q) ||
                  c.email.toLowerCase().includes(q) ||
                  c.whatsappOrInsta.toLowerCase().includes(q) ||
                  c.message.toLowerCase().includes(q);
                const matchStatus = contactStatusFilter === "All" || c.status === contactStatusFilter;
                return matchQ && matchStatus;
              })
              .map((c) => (
              <div key={c.id} style={cardStyle}>
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "10px", marginBottom: "8px" }}>
                  <div>
                    <strong style={{ fontSize: "16px" }}>{c.name}</strong>
                    <span style={{ color: "#9ca3af", fontSize: "13px", marginLeft: "10px" }}>
                      {c.email} · {c.whatsappOrInsta}
                    </span>
                  </div>
                  <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                    <select
                      value={c.status}
                      onChange={async (e) => {
                        await updateContactStatus(c.id, e.target.value as ContactSubmission["status"]);
                        await loadAll();
                      }}
                      style={{ ...inputStyle, width: "auto", padding: "6px 10px" }}
                    >
                      <option value="New">New</option>
                      <option value="Replied">Replied</option>
                      <option value="Archived">Archived</option>
                    </select>
                    <button type="button" style={dangerBtnStyle} onClick={async () => { await deleteContact(c.id); await loadAll(); }}>
                      Delete
                    </button>
                  </div>
                </div>
                <p style={{ fontSize: "14px", color: "#f5f5f7", lineHeight: 1.6, margin: 0 }}>{c.message}</p>
              </div>
            ))}
          </div>
        )}
        {/* SETTINGS */}
        {tab === "settings" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "24px", maxWidth: "820px" }}>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (!user || !user.email) return;
                if (newPass !== confirmPass) {
                  flash("New passwords do not match.");
                  return;
                }
                if (newPass.length < 6) {
                  flash("New password must be at least 6 characters.");
                  return;
                }
                setPassLoading(true);
                try {
                  const cred = EmailAuthProvider.credential(user.email, currentPass);
                  await reauthenticateWithCredential(user, cred);
                  await updatePassword(user, newPass);
                  setCurrentPass("");
                  setNewPass("");
                  setConfirmPass("");
                  flash("Admin password updated successfully.");
                } catch (err: unknown) {
                  flash(err instanceof Error ? err.message : "Failed to update password.");
                } finally {
                  setPassLoading(false);
                }
              }}
              style={{ ...cardStyle, maxWidth: "460px" }}
            >
              <h2 style={{ fontSize: "18px", color: "#c98b5b", marginBottom: "18px" }}>
                Change Admin Password
              </h2>
              <div style={{ marginBottom: "14px" }}>
                <label style={labelStyle} htmlFor="cur-pass">Current Password</label>
                <input
                  id="cur-pass"
                  style={inputStyle}
                  type="password"
                  value={currentPass}
                  onChange={(e) => setCurrentPass(e.target.value)}
                  required
                />
              </div>
              <div style={{ marginBottom: "14px" }}>
                <label style={labelStyle} htmlFor="new-pass">New Password</label>
                <input
                  id="new-pass"
                  style={inputStyle}
                  type="password"
                  value={newPass}
                  onChange={(e) => setNewPass(e.target.value)}
                  required
                />
              </div>
              <div style={{ marginBottom: "20px" }}>
                <label style={labelStyle} htmlFor="conf-pass">Confirm New Password</label>
                <input
                  id="conf-pass"
                  style={inputStyle}
                  type="password"
                  value={confirmPass}
                  onChange={(e) => setConfirmPass(e.target.value)}
                  required
                />
              </div>
              <button type="submit" style={primaryBtnStyle} disabled={passLoading}>
                {passLoading ? "Updating..." : "Update Password"}
              </button>
            </form>

            <form
              onSubmit={async (e) => {
                e.preventDefault();
                await savePageContent(pageContent);
                flash("Privacy Policy & Terms of Service saved.");
              }}
              style={cardStyle}
            >
              <h2 style={{ fontSize: "18px", color: "#c98b5b", marginBottom: "18px" }}>
                Privacy Policy &amp; Terms of Service
              </h2>
              <div style={{ marginBottom: "14px" }}>
                <label style={labelStyle}>Privacy — Last Updated</label>
                <input
                  style={inputStyle}
                  type="text"
                  value={pageContent.privacyLastUpdated || ""}
                  onChange={(e) => setPageContent({ ...pageContent, privacyLastUpdated: e.target.value })}
                />
              </div>
              <div style={{ marginBottom: "20px" }}>
                <label style={labelStyle}>Privacy Policy Content</label>
                <textarea
                  style={{ ...inputStyle, minHeight: "180px", lineHeight: 1.6 }}
                  value={pageContent.privacyBody || ""}
                  onChange={(e) => setPageContent({ ...pageContent, privacyBody: e.target.value })}
                />
              </div>
              <div style={{ marginBottom: "14px" }}>
                <label style={labelStyle}>Terms — Last Updated</label>
                <input
                  style={inputStyle}
                  type="text"
                  value={pageContent.termsLastUpdated || ""}
                  onChange={(e) => setPageContent({ ...pageContent, termsLastUpdated: e.target.value })}
                />
              </div>
              <div style={{ marginBottom: "20px" }}>
                <label style={labelStyle}>Terms of Service Content</label>
                <textarea
                  style={{ ...inputStyle, minHeight: "180px", lineHeight: 1.6 }}
                  value={pageContent.termsBody || ""}
                  onChange={(e) => setPageContent({ ...pageContent, termsBody: e.target.value })}
                />
              </div>
              <button type="submit" style={primaryBtnStyle}>
                Save Legal Pages
              </button>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}
