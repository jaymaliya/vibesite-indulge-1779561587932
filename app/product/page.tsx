"use client";
export const dynamic = 'force-dynamic';

import { Suspense, useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";
import { useCart } from "../../components/CartContext";

const products = [
  { id: 1, img: "/product-1.jpg", name: "The Double Classic", description: "Two char-grilled beef patties, melted American cheese, crisp lettuce, ripe tomato, red onion, pickles, and our signature creamy sauce — all in a toasted sesame seed bun.", price: 499 },
  { id: 2, img: "/product-2.jpg", name: "Pepperoni Supreme", description: "Freshly baked whole pepperoni pizza with a perfectly charred crust, rich tomato sauce, mozzarella, and generously layered premium pepperoni slices.", price: 30 },
  { id: 3, img: "/product-3.jpg", name: "Golden Crispy Fries", description: "Classic American-style french fries, golden and crispy on the outside, fluffy inside — served in a generous portion that spills over the basket.", price: 40 },
  { id: 4, img: "/product-4.jpg", name: "Crispy Chicken Tenders", description: "A generous serving of crispy, golden-breaded chicken tenders — juicy inside, crunchy outside, with one piece halved to reveal perfect texture.", price: 50 },
];

const toppings = [
  { label: "Bacon", modifier: 60 },
  { label: "Jalapeños", modifier: 20 },
  { label: "Extra Cheese", modifier: 40 },
  { label: "Caramelized Onion", modifier: 30 },
  { label: "Mushrooms", modifier: 25 },
];

const reviews = [
  { name: "Rohan M.", date: "12 Jun 2025", rating: 5, text: "Absolutely mind-blowing. The cheese was perfectly melted and the patties were juicy. Worth every rupee — best burger I've had in Bangalore." },
  { name: "Priya S.", date: "04 Jun 2025", rating: 5, text: "Ordered for our Friday family dinner and everyone was stunned. Arrived hot, packaged beautifully. The sesame bun is soft and fresh. Will definitely reorder." },
  { name: "Aryan K.", date: "28 May 2025", rating: 4, text: "Really impressive quality for a D2C brand. The char-grilled texture is authentic. Docked one star only because I wanted it slightly spicier — but the flavour is superb." },
  { name: "Sneha T.", date: "15 May 2025", rating: 5, text: "The double patty is HUGE. I skipped dinner because this one burger was a full meal. The sauce has a lovely tang and the pickles were fresh and crunchy. 10/10." },
];

function StarRating({ count }: { count: number }) {
  return (
    <span style={{ display: "inline-flex", gap: "2px" }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill={i < count ? "#FDD100" : "#E0D0BB"}>
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </span>
  );
}

function ProductContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { addItem } = useCart() ?? { addItem: () => {} };

  const paramImg = searchParams.get("img") ? decodeURIComponent(searchParams.get("img")!) : null;
  const paramName = searchParams.get("name") ? decodeURIComponent(searchParams.get("name")!) : null;
  const paramPrice = searchParams.get("price") ? Number(searchParams.get("price")) : null;

  const currentProduct = products.find(p =>
    paramImg ? p.img === paramImg : true
  ) || products[0];

  const displayImg = paramImg ?? "/product-1.jpg";
  const displayName = paramName ?? currentProduct.name;
  const basePrice = paramPrice && paramPrice > 0 ? paramPrice : currentProduct.price > 0 ? currentProduct.price : 499;

  const thumbnails = [displayImg, "/product-2.jpg", "/product-3.jpg", "/product-4.jpg"];

  const [activeThumb, setActiveThumb] = useState(0);
  const [mainImg, setMainImg] = useState(displayImg);
  const [selectedToppings, setSelectedToppings] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [addedState, setAddedState] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [lightbox, setLightbox] = useState(false);
  const [navScrolled, setNavScrolled] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const revealRefs = useRef<(HTMLElement | null)[]>([]);

  const toppingTotal = selectedToppings.reduce((sum, t) => {
    const found = toppings.find(tp => tp.label === t);
    return sum + (found ? found.modifier : 0);
  }, 0);
  const totalPrice = (basePrice + toppingTotal) * quantity;

  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
          }
        });
      },
      { threshold: 0.12 }
    );
    revealRefs.current.forEach((el) => { if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  const addRevealRef = (el: HTMLElement | null, index: number) => {
    revealRefs.current[index] = el;
    if (el && !el.classList.contains("reveal-section")) {
      el.classList.add("reveal-section");
    }
  };

  const toggleTopping = (label: string) => {
    setSelectedToppings(prev =>
      prev.includes(label) ? prev.filter(t => t !== label) : [...prev, label]
    );
  };

  const handleAddToCart = () => {
    addItem({ id: `product-${currentProduct.id}-${Date.now()}`, name: displayName, price: totalPrice / quantity, quantity, image: displayImg });
    setAddedState(true);
    setShowToast(true);
    setTimeout(() => setAddedState(false), 1500);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleBuyNow = () => {
    addItem({ id: `product-${currentProduct.id}-${Date.now()}`, name: displayName, price: totalPrice / quantity, quantity, image: displayImg });
    router.push("/checkout");
  };

  const handleThumbClick = (idx: number) => {
    setActiveThumb(idx);
    setMainImg(thumbnails[idx]);
  };

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh", fontFamily: "'Manrope', sans-serif", color: "var(--text)" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&family=Manrope:wght@400;500;600;700&display=swap');
        :root { --bg:#FAF7F2; --surface:#E8C470; --primary:#C4860A; --accent:#FDD100; --text:#1A1A1A; --muted:#D4A574; }
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { overflow-x: hidden; }
        .reveal-section { opacity: 0; transform: translateY(28px); transition: opacity 0.65s ease-out, transform 0.65s ease-out; }
        .reveal-section.revealed { opacity: 1; transform: translateY(0); }
        .stagger-1 { transition-delay: 0.05s !important; }
        .stagger-2 { transition-delay: 0.12s !important; }
        .stagger-3 { transition-delay: 0.19s !important; }
        .stagger-4 { transition-delay: 0.26s !important; }
        button:focus-visible, a:focus-visible { outline: 2px solid var(--primary); outline-offset: 3px; }
        input:focus-visible { outline: 2px solid var(--primary); outline-offset: 2px; }
        .thumb-img { transition: transform 0.5s ease; }
        .thumb-img:hover { transform: scale(1.04); }
        .card-hover { transition: transform 0.3s cubic-bezier(0.4,0,0.2,1), box-shadow 0.3s cubic-bezier(0.4,0,0.2,1); }
        .card-hover:hover { transform: translateY(-4px); box-shadow: 0 20px 52px -8px rgba(196,134,10,0.22) !important; }
        .pill-btn { transition: background-color 0.18s ease, color 0.18s ease, border-color 0.18s ease; }
        .toast-enter { animation: toastIn 0.35s cubic-bezier(0.4,0,0.2,1) forwards; }
        @keyframes toastIn { from { opacity:0; transform:translateY(16px) scale(0.96); } to { opacity:1; transform:translateY(0) scale(1); } }
        .nav-link-hover { position: relative; text-decoration: none; }
        .nav-link-hover::after { content:''; position:absolute; bottom:-2px; left:0; width:0; height:2px; background:var(--primary); transition: width 0.25s ease; }
        .nav-link-hover:hover::after { width:100%; }
        @media (max-width: 768px) {
          .product-layout { flex-direction: column !important; }
          .sticky-gallery { position: static !important; }
          .desktop-cta { display: none !important; }
          .mobile-bar { display: flex !important; }
          .reviews-grid { grid-template-columns: 1fr !important; }
          .related-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .footer-grid { grid-template-columns: 1fr !important; }
          .nav-desktop { display: none !important; }
          .nav-mobile-btn { display: flex !important; }
        }
        @media (max-width: 480px) {
          .related-grid { grid-template-columns: 1fr !important; }
        }
        @media (min-width: 769px) {
          .mobile-bar { display: none !important; }
          .nav-mobile-btn { display: none !important; }
        }
      `}</style>

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
        background: navScrolled ? "#FFFFFF" : "rgba(250,247,242,0.95)",
        backdropFilter: "blur(8px)",
        borderBottom: navScrolled ? "1px solid #F0EDE8" : "1px solid transparent",
        transition: "background 0.25s ease, border-color 0.25s ease",
        boxShadow: navScrolled ? "0 2px 16px rgba(196,134,10,0.08)" : "none",
      }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 32px", height: "68px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <button onClick={() => router.push("/")} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px" }}>
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <circle cx="16" cy="16" r="16" fill="var(--primary)" />
              <path d="M9 20c0-3.86 3.13-7 7-7s7 3.14 7 7" stroke="#FDD100" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="16" cy="12" r="2.5" fill="#FDD100" />
            </svg>
            <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: "1.25rem", color: "var(--primary)", letterSpacing: "-0.02em" }}>Indulge</span>
          </button>

          <div className="nav-desktop" style={{ display: "flex", gap: "36px", alignItems: "center" }}>
            {["Shop", "Our Story", "About Us", "Contact"].map(link => (
              <button key={link} className="nav-link-hover" onClick={() => { if (link === "Shop") router.push("/shop"); else router.push("/"); }}
                style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'Manrope', sans-serif", fontWeight: 600, fontSize: "0.9375rem", color: "var(--text)" }}>
                {link}
              </button>
            ))}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <button onClick={() => router.push("/checkout")} style={{ background: "none", border: "none", cursor: "pointer", position: "relative", padding: "4px" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--text)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 01-8 0" />
              </svg>
              <span style={{ position: "absolute", top: "0", right: "0", width: "17px", height: "17px", borderRadius: "50%", background: "var(--primary)", color: "#fff", fontSize: "0.625rem", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>2</span>
            </button>
            <button className="nav-mobile-btn" onClick={() => setMobileNavOpen(true)} style={{ display: "none", background: "none", border: "none", cursor: "pointer", padding: "4px" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--text)" strokeWidth="2.2" strokeLinecap="round">
                <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* MOBILE NAV OVERLAY */}
      {mobileNavOpen && (
        <div style={{ position: "fixed", inset: 0, zIndex: 300, background: "rgba(255,255,255,0.98)", display: "flex", flexDirection: "column", padding: "24px 32px", animation: "toastIn 0.35s ease" }}>
          <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "40px" }}>
            <button onClick={() => setMobileNavOpen(false)} style={{ background: "none", border: "none", cursor: "pointer" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--text)" strokeWidth="2.2" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
          {["Shop", "Our Story", "About Us", "Contact"].map(link => (
            <button key={link} onClick={() => { setMobileNavOpen(false); if (link === "Shop") router.push("/shop"); else router.push("/"); }}
              style={{ background: "none", border: "none", cursor: "pointer", textAlign: "left", fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: "1.75rem", color: "var(--text)", padding: "14px 0", borderBottom: "1px solid #F0EDE8" }}>
              {link}
            </button>
          ))}
        </div>
      )}

      {/* LIGHTBOX */}
      {lightbox && (
        <div onClick={() => setLightbox(false)} style={{ position: "fixed", inset: 0, zIndex: 400, background: "rgba(0,0,0,0.72)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "zoom-out" }}>
          <img src={mainImg} alt={displayName} style={{ maxWidth: "90vw", maxHeight: "90vh", objectFit: "contain", borderRadius: "16px", boxShadow: "0 32px 80px rgba(0,0,0,0.5)" }} />
          <button onClick={() => setLightbox(false)} style={{ position: "absolute", top: "24px", right: "24px", background: "rgba(255,255,255,0.15)", border: "none", cursor: "pointer", borderRadius: "50%", width: "44px", height: "44px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
      )}

      {/* TOAST */}
      {showToast && (
        <div className="toast-enter" style={{ position: "fixed", bottom: "32px", right: "24px", zIndex: 500, background: "var(--text)", color: "#fff", borderRadius: "12px", padding: "16px 24px", fontFamily: "'Manrope', sans-serif", fontWeight: 500, fontSize: "0.9375rem", boxShadow: "0 12px 40px rgba(0,0,0,0.22)", display: "flex", alignItems: "center", gap: "10px" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FDD100" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
          Burger added to cart
        </div>
      )}

      <main style={{ paddingTop: "68px" }}>
        {/* BREADCRUMB */}
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "20px 32px 0" }}>
          <nav style={{ display: "flex", alignItems: "center", gap: "8px", fontFamily: "'Manrope', sans-serif", fontSize: "0.8125rem", color: "var(--muted)" }}>
            <button onClick={() => router.push("/")} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--muted)", fontFamily: "'Manrope', sans-serif", fontSize: "0.8125rem" }}>Home</button>
            <span>/</span>
            <button onClick={() => router.push("/shop")} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--muted)", fontFamily: "'Manrope', sans-serif", fontSize: "0.8125rem" }}>Shop</button>
            <span>/</span>
            <span style={{ color: "var(--text)", fontWeight: 500 }}>{displayName}</span>
          </nav>
        </div>

        {/* PRODUCT LAYOUT */}
        <section style={{ maxWidth: "1280px", margin: "0 auto", padding: "32px 32px 96px" }}>
          <div className="product-layout" style={{ display: "flex", gap: "64px", alignItems: "flex-start" }}>

            {/* LEFT: STICKY GALLERY */}
            <div className="sticky-gallery" style={{ flex: "0 0 50%", position: "sticky", top: "88px" }}>
              {/* Main Image */}
              <div onClick={() => setLightbox(true)} style={{ overflow: "hidden", borderRadius: "16px", background: "var(--surface)", cursor: "zoom-in", marginBottom: "16px", boxShadow: "0 24px 64px -16px rgba(196,134,10,0.2)" }}>
                <img
                  src={mainImg}
                  alt={displayName}
                  style={{ width: "100%", aspectRatio: "3/4", objectFit: "cover", display: "block", transition: "transform 0.6s ease" }}
                  onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.04)")}
                  onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
                />
              </div>

              {/* Thumbnails */}
              <div style={{ display: "flex", gap: "12px" }}>
                {thumbnails.map((src, idx) => (
                  <button key={idx} onClick={() => handleThumbClick(idx)} style={{ flex: 1, border: `3px solid ${activeThumb === idx ? "var(--primary)" : "transparent"}`, borderRadius: "10px", overflow: "hidden", cursor: "pointer", padding: 0, background: "#F0EDE8", transition: "border-color 0.2s ease" }}>
                    <img src={src} alt={`View ${idx + 1}`} className="thumb-img" style={{ width: "100%", aspectRatio: "4/3", objectFit: "cover", display: "block" }} />
                  </button>
                ))}
              </div>

              {/* Zoom hint */}
              <p style={{ marginTop: "10px", fontSize: "0.75rem", color: "var(--muted)", fontFamily: "'Manrope', sans-serif", textAlign: "center" }}>Click image to enlarge</p>
            </div>

            {/* RIGHT: PRODUCT INFO */}
            <div style={{ flex: 1, minWidth: 0 }}>
              {/* Category eyebrow */}
              <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.15em", color: "var(--muted)", marginBottom: "12px", fontWeight: 600 }}>Premium Burgers</p>

              {/* Name */}
              <h1 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: "clamp(2.2rem, 4vw, 3rem)", letterSpacing: "-0.02em", lineHeight: 1.08, color: "var(--text)", marginBottom: "16px" }}>
                {displayName}
              </h1>

              {/* Rating */}
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
                <StarRating count={5} />
                <span style={{ fontFamily: "'Manrope', sans-serif", fontSize: "0.875rem", color: "var(--muted)", fontWeight: 500 }}>4.9 · 318 reviews</span>
                <span style={{ width: "1px", height: "16px", background: "#E0D0BB" }} />
                <span style={{ fontFamily: "'Manrope', sans-serif", fontSize: "0.875rem", color: "#2E7D32", fontWeight: 600 }}>In Stock</span>
              </div>

              {/* Price */}
              <div style={{ marginBottom: "24px", display: "flex", alignItems: "baseline", gap: "12px" }}>
                <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: "2rem", color: "var(--primary)", letterSpacing: "-0.02em", transition: "color 0.15s ease" }}>
                  ₹{totalPrice.toLocaleString("en-IN")}
                </span>
                {toppingTotal > 0 && (
                  <span style={{ fontFamily: "'Manrope', sans-serif", fontSize: "0.875rem", color: "var(--muted)", textDecoration: "line-through" }}>
                    ₹{(basePrice * quantity).toLocaleString("en-IN")}
                  </span>
                )}
                <span style={{ fontFamily: "'Manrope', sans-serif", fontSize: "0.8125rem", color: "var(--muted)", background: "#F0EDE8", padding: "3px 10px", borderRadius: "999px" }}>Free delivery above ₹999</span>
              </div>

              {/* Divider */}
              <div style={{ height: "1px", background: "#EBE3D8", marginBottom: "24px" }} />

              {/* Description */}
              <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: "1rem", lineHeight: 1.72, color: "#444444", marginBottom: "28px" }}>
                {currentProduct.description}
              </p>

              {/* Trust badges */}
              <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", marginBottom: "28px" }}>
                {[
                  { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>, label: "100% Fresh Ingredients" },
                  { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>, label: "Ready in 30 min" },
                  { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>, label: "Made in India" },
                ].map(({ icon, label }, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: "6px", background: "rgba(196,134,10,0.08)", borderRadius: "999px", padding: "6px 14px" }}>
                    {icon}
                    <span style={{ fontFamily: "'Manrope', sans-serif", fontSize: "0.8125rem", fontWeight: 600, color: "var(--primary)" }}>{label}</span>
                  </div>
                ))}
              </div>

              {/* Toppings */}
              <div style={{ marginBottom: "28px" }}>
                <p style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 700, fontSize: "0.9375rem", color: "var(--text)", marginBottom: "12px", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                  Customize Your Burger
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                  {toppings.map((t) => {
                    const selected = selectedToppings.includes(t.label);
                    return (
                      <button
                        key={t.label}
                        className="pill-btn"
                        onClick={() => toggleTopping(t.label)}
                        style={{
                          height: "36px", padding: "0 20px", borderRadius: "999px",
                          fontFamily: "'Manrope', sans-serif", fontSize: "0.875rem", fontWeight: 600, cursor: "pointer",
                          background: selected ? "var(--primary)" : "#F0EDE8",
                          color: selected ? "#fff" : "var(--text)",
                          border: `1px solid ${selected ? "var(--primary)" : "#D1CAC3"}`,
                        }}
                      >
                        {t.label} {t.modifier > 0 && <span style={{ opacity: 0.8, fontSize: "0.8rem" }}>+₹{t.modifier}</span>}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity */}
              <div style={{ marginBottom: "28px" }}>
                <p style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 700, fontSize: "0.9375rem", color: "var(--text)", marginBottom: "12px", textTransform: "uppercase", letterSpacing: "0.08em" }}>Quantity</p>
                <div style={{ display: "flex", alignItems: "center", gap: "0", border: "1px solid #D1CAC3", borderRadius: "10px", overflow: "hidden", width: "fit-content" }}>
                  <button
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    style={{ width: "48px", height: "48px", background: "#F8F5F0", border: "none", cursor: "pointer", fontFamily: "'Outfit', sans-serif", fontSize: "1.25rem", color: "var(--text)", transition: "background 0.2s" }}
                    onMouseEnter={e => (e.currentTarget.style.background = "#EBE3D8")}
                    onMouseLeave={e => (e.currentTarget.style.background = "#F8F5F0")}
                  >−</button>
                  <div style={{ width: "56px", height: "48px", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: "1.125rem", color: "var(--text)", borderLeft: "1px solid #D1CAC3", borderRight: "1px solid #D1CAC3" }}>
                    {quantity}
                  </div>
                  <button
                    onClick={() => setQuantity(q => q + 1)}
                    style={{ width: "48px", height: "48px", background: "#F8F5F0", border: "none", cursor: "pointer", fontFamily: "'Outfit', sans-serif", fontSize: "1.25rem", color: "var(--text)", transition: "background 0.2s" }}
                    onMouseEnter={e => (e.currentTarget.style.background = "#EBE3D8")}
                    onMouseLeave={e => (e.currentTarget.style.background = "#F8F5F0")}
                  >+</button>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="desktop-cta" style={{ display: "flex", gap: "16px", marginBottom: "24px" }}>
                <button
                  onClick={handleAddToCart}
                  style={{
                    flex: 1, height: "60px", borderRadius: "10px", border: "2px solid var(--primary)",
                    background: addedState ? "var(--primary)" : "transparent",
                    color: addedState ? "#fff" : "var(--primary)",
                    fontFamily: "'Manrope', sans-serif", fontWeight: 700, fontSize: "1.0625rem",
                    cursor: "pointer", transition: "background 0.2s, color 0.2s, transform 0.15s",
                    display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
                  }}
                  onMouseEnter={e => { if (!addedState) { e.currentTarget.style.transform = "scale(1.02)"; e.currentTarget.style.background = "rgba(196,134,10,0.08)"; } }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; if (!addedState) e.currentTarget.style.background = "transparent"; }}
                  onMouseDown={e => (e.currentTarget.style.transform = "scale(0.98)")}
                >
                  {addedState ? (
                    <>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                      Added!
                    </>
                  ) : "Add to Cart"}
                </button>

                <button
                  onClick={handleBuyNow}
                  style={{
                    flex: 1, height: "60px", borderRadius: "10px", border: "none",
                    background: "var(--primary)", color: "#fff",
                    fontFamily: "'Manrope', sans-serif", fontWeight: 700, fontSize: "1.0625rem",
                    cursor: "pointer", transition: "transform 0.15s, box-shadow 0.2s",
                    boxShadow: "0 8px 28px -6px rgba(196,134,10,0.45)",
                  }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.02)"; e.currentTarget.style.boxShadow = "0 12px 36px -6px rgba(196,134,10,0.55)"; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "0 8px 28px -6px rgba(196,134,10,0.45)"; }}
                  onMouseDown={e => (e.currentTarget.style.transform = "scale(0.98)")}
                >
                  Order Now →
                </button>
              </div>

              {/* Delivery info */}
              <div style={{ background: "rgba(196,134,10,0.07)", borderRadius: "12px", padding: "16px 20px", display: "flex", gap: "24px", flexWrap: "wrap" }}>
                {[
                  { icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13" rx="2" /><path d="M16 8h4l3 5v3h-7V8z" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></svg>, text: "Delivery in 25–40 min" },
                  { icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>, text: "Free above ₹999" },
                  { icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>, text: "Quality guaranteed" },
                ].map(({ icon, text }, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    {icon}
                    <span style={{ fontFamily: "'Manrope', sans-serif", fontSize: "0.875rem", fontWeight: 500, color: "var(--text)" }}>{text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* WHAT'S IN IT */}
        <section ref={el => addRevealRef(el, 0)} style={{ background: "#fff", padding: "96px 32px" }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
            <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.15em", color: "var(--muted)", fontWeight: 600, marginBottom: "12px", textAlign: "center" }}>Ingredients</p>
            <h2 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: "clamp(2rem, 3.5vw, 2.75rem)", letterSpacing: "-0.02em", color: "var(--text)", marginBottom: "48px", textAlign: "center" }}>Every Layer, Crafted to Perfection</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "24px" }}>
              {[
                { name: "Toasted Sesame Bun", desc: "Soft, pillowy, perfectly golden", icon: "🍞", color: "#FFF3CD" },
                { name: "Char-Grilled Patties", desc: "Two 100g beef patties, flame-kissed", icon: "🥩", color: "#FFE0CC" },
                { name: "Melted American Cheese", desc: "Silky, drippy, two-slice perfect", icon: "🧀", color: "#FFFACD" },
                { name: "Crisp Lettuce", desc: "Freshly harvested iceberg", icon: "🥬", color: "#E8F5E9" },
                { name: "Ripe Tomato", desc: "Thick-sliced, vine-fresh", icon: "🍅", color: "#FFEBEE" },
                { name: "Signature Sauce", desc: "Creamy, tangy, housemade", icon: "🫙", color: "#F3E5F5" },
              ].map((item, i) => (
                <div key={i} className="card-hover" style={{ background: item.color, borderRadius: "16px", padding: "24px", boxShadow: "0 4px 16px rgba(196,134,10,0.08)" }}>
                  <div style={{ fontSize: "2rem", marginBottom: "12px" }}>{item.icon}</div>
                  <h3 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: "1rem", color: "var(--text)", marginBottom: "6px" }}>{item.name}</h3>
                  <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: "0.875rem", color: "#555", lineHeight: 1.55 }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* REVIEWS */}
        <section ref={el => addRevealRef(el, 1)} style={{ background: "var(--bg)", padding: "96px 32px" }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
            <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.15em", color: "var(--muted)", fontWeight: 600, marginBottom: "12px" }}>Customer Love</p>
            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "16px", marginBottom: "48px" }}>
              <div>
                <h2 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: "clamp(2rem, 3.5vw, 2.75rem)", letterSpacing: "-0.02em", color: "var(--text)", lineHeight: 1.1 }}>18,000+ Cravings<br />Satisfied</h2>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", background: "rgba(253,209,0,0.15)", borderRadius: "16px", padding: "16px 24px" }}>
                <StarRating count={5} />
                <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: "2rem", color: "var(--primary)" }}>4.9</span>
                <span style={{ fontFamily: "'Manrope', sans-serif", fontSize: "0.875rem", color: "var(--muted)" }}>avg rating</span>
              </div>
            </div>
            <div className="reviews-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "24px" }}>
              {reviews.map((review, i) => (
                <div key={i} className={`card-hover stagger-${i + 1}`} ref={el => addRevealRef(el, 10 + i)} style={{ background: "#fff", borderRadius: "16px", padding: "28px 32px", boxShadow: "0 4px 20px rgba(196,134,10,0.08)", border: "1px solid #F0EDE8" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "14px" }}>
                    <div>
                      <p style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: "1.0625rem", color: "var(--text)", marginBottom: "4px" }}>{review.name}</p>
                      <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: "0.8125rem", color: "var(--muted)" }}>{review.date}</p>
                    </div>
                    <StarRating count={review.rating} />
                  </div>
                  <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: "0.9375rem", lineHeight: 1.72, color: "#444" }}>{review.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* RELATED PRODUCTS */}
        <section ref={el => addRevealRef(el, 6)} style={{ background: "#fff", padding: "96px 32px" }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
            <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.15em", color: "var(--muted)", fontWeight: 600, marginBottom: "12px" }}>You Might Also Love</p>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "16px", marginBottom: "40px" }}>
              <h2 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: "clamp(2rem, 3.5vw, 2.75rem)", letterSpacing: "-0.02em", color: "var(--text)" }}>The Classics Collection</h2>
              <button onClick={() => router.push("/shop")} style={{ background: "none", border: "2px solid var(--primary)", borderRadius: "10px", padding: "10px 28px", fontFamily: "'Manrope', sans-serif", fontWeight: 700, fontSize: "0.9375rem", color: "var(--primary)", cursor: "pointer", transition: "background 0.2s, color 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.background = "var(--primary)"; e.currentTarget.style.color = "#fff"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--primary)"; }}>
                View All
              </button>
            </div>
            <div className="related-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "24px" }}>
              {products.filter(p => p.img !== displayImg).map((p, i) => {
                const price = p.price > 0 ? p.price : 499;
                return (
                  <article key={p.id} className={`card-hover stagger-${i + 1}`} ref={el => addRevealRef(el, 20 + i)} style={{ cursor: "pointer", background: "var(--bg)", borderRadius: "16px", overflow: "hidden", boxShadow: "0 4px 20px rgba(196,134,10,0.08)", border: "1px solid #F0EDE8" }}
                    onClick={() => router.push(`/product?name=${encodeURIComponent(p.name)}&price=${price}&img=${encodeURIComponent(p.img)}`)}>
                    <div style={{ overflow: "hidden", background: "#F8F5F0" }}>
                      <img src={p.img} alt={p.name} style={{ width: "100%", aspectRatio: "1/1", objectFit: "cover", display: "block", transition: "transform 0.6s ease" }}
                        onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.05)")}
                        onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")} />
                    </div>
                    <div style={{ padding: "16px 20px 20px" }}>
                      <h3 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: "1.0625rem", color: "var(--text)", marginBottom: "6px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.name}</h3>
                      <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: "0.875rem", color: "var(--muted)", marginBottom: "12px" }}>Two juicy patties</p>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: "1.125rem", color: "var(--primary)" }}>₹{price.toLocaleString("en-IN")}</span>
                        <button onClick={e => { e.stopPropagation(); addItem({ id: `${p.id}-${Date.now()}`, name: p.name, price, quantity: 1, image: p.img }); }}
                          style={{ height: "36px", padding: "0 16px", borderRadius: "8px", background: "#F0EDE8", border: "1px solid #D1CAC3", fontFamily: "'Manrope', sans-serif", fontWeight: 700, fontSize: "0.8125rem", color: "var(--text)", cursor: "pointer", transition: "background 0.2s, color 0.2s" }}
                          onMouseEnter={e => { e.currentTarget.style.background = "var(--primary)"; e.currentTarget.style.color = "#fff"; }}
                          onMouseLeave={e => { e.currentTarget.style.background = "#F0EDE8"; e.currentTarget.style.color = "var(--text)"; }}>
                          + Add
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* READY FOR INDULGENCE */}
        <section style={{ background: "var(--primary)", padding: "64px 32px", textAlign: "center", cursor: "pointer" }} onClick={() => router.push("/shop")}>
          <h2 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.02em", color: "#fff", lineHeight: 1.1 }}>
            Ready for Indulgence? Order Now!
          </h2>
          <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: "1.0625rem", color: "rgba(255,255,255,0.75)", marginTop: "16px" }}>Browse the full Classics Collection →</p>
        </section>

        {/* FOOTER */}
        <footer style={{ background: "#222222", padding: "64px 32px 0" }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
            <div className="footer-grid" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 2fr", gap: "48px", paddingBottom: "48px" }}>
              {/* Col 1 */}
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="16" fill="var(--primary)" /><path d="M9 20c0-3.86 3.13-7 7-7s7 3.14 7 7" stroke="#FDD100" strokeWidth="2.5" strokeLinecap="round" /><circle cx="16" cy="12" r="2.5" fill="#FDD100" /></svg>
                  <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: "1.375rem", color: "#fff", letterSpacing: "-0.02em" }}>Indulge</span>
                </div>
                <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: "0.875rem", color: "#BBBBBB", lineHeight: 1.65, marginBottom: "24px", maxWidth: "260px" }}>Indulgence, Simplified. Char-grilled cravings, studio-clean.</p>
                <div style={{ display: "flex", gap: "16px" }}>
                  {/* Instagram */}
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={{ width: "40px", height: "40px", borderRadius: "10px", background: "rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", transition: "background 0.2s" }}
                    onMouseEnter={e => (e.currentTarget.style.background = "var(--primary)")} onMouseLeave={e => (e.currentTarget.style.background = "rgba(255,255,255,0.1)")}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
                  </a>
                  {/* Facebook */}
                  <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" style={{ width: "40px", height: "40px", borderRadius: "10px", background: "rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", transition: "background 0.2s" }}
                    onMouseEnter={e => (e.currentTarget.style.background = "var(--primary)")} onMouseLeave={e => (e.currentTarget.style.background = "rgba(255,255,255,0.1)")}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" /></svg>
                  </a>
                  {/* TikTok */}
                  <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" style={{ width: "40px", height: "40px", borderRadius: "10px", background: "rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", transition: "background 0.2s" }}
                    onMouseEnter={e => (e.currentTarget.style.background = "var(--primary)")} onMouseLeave={e => (e.currentTarget.style.background = "rgba(255,255,255,0.1)")}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="#fff"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.32 6.32 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V9.14a8.23 8.23 0 004.84 1.55V7.26a4.84 4.84 0 01-1.07-.57z" /></svg>
                  </a>
                </div>
              </div>

              {/* Col 2: Shop */}
              <div>
                <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "#AAAAAA", fontWeight: 600, marginBottom: "20px" }}>Shop</p>
                {["Burgers", "Pizza", "Fries", "Chicken", "Gift Cards"].map(link => (
                  <button key={link} onClick={() => router.push("/shop")} style={{ display: "block", background: "none", border: "none", cursor: "pointer", fontFamily: "'Manrope', sans-serif", fontSize: "0.875rem", color: "#BBBBBB", textAlign: "left", marginBottom: "12px", padding: 0, transition: "color 0.2s" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "var(--accent)")} onMouseLeave={e => (e.currentTarget.style.color = "#BBBBBB")}>
                    {link}
                  </button>
                ))}
              </div>

              {/* Col 3: Learn */}
              <div>
                <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "#AAAAAA", fontWeight: 600, marginBottom: "20px" }}>Learn</p>
                {["Our Story", "Ingredients", "FAQ", "Contact Us"].map(link => (
                  <button key={link} onClick={() => router.push("/")} style={{ display: "block", background: "none", border: "none", cursor: "pointer", fontFamily: "'Manrope', sans-serif", fontSize: "0.875rem", color: "#BBBBBB", textAlign: "left", marginBottom: "12px", padding: 0, transition: "color 0.2s" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "var(--accent)")} onMouseLeave={e => (e.currentTarget.style.color = "#BBBBBB")}>
                    {link}
                  </button>
                ))}
              </div>

              {/* Col 4: Newsletter */}
              <div>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: "1.125rem", color: "#fff", marginBottom: "16px" }}>Stay in the loop</p>
                <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: "0.875rem", color: "#BBBBBB", lineHeight: 1.6, marginBottom: "20px" }}>New menu drops, exclusive offers, and craving-worthy content.</p>
                {subscribed ? (
                  <div style={{ background: "rgba(253,209,0,0.15)", borderRadius: "10px", padding: "16px 20px", display: "flex", alignItems: "center", gap: "8px" }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                    <span style={{ fontFamily: "'Manrope', sans-serif", fontSize: "0.9375rem", fontWeight: 600, color: "var(--accent)" }}>Thanks for subscribing!</span>
                  </div>
                ) : (
                  <div style={{ display: "flex", gap: "8px" }}>
                    <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="your@email.com"
                      style={{ flex: 1, height: "48px", background: "#333", border: "1px solid #666", borderRadius: "8px", padding: "0 16px", fontFamily: "'Manrope', sans-serif", fontSize: "0.9375rem", color: "#fff", outline: "none" }} />
                    <button onClick={() => { if (email) { setSubscribed(true); setEmail(""); } }}
                      style={{ height: "48px", padding: "0 20px", background: "var(--primary)", border: "none", borderRadius: "8px", fontFamily: "'Manrope', sans-serif", fontWeight: 700, fontSize: "0.9375rem", color: "#fff", cursor: "pointer", whiteSpace: "nowrap", transition: "transform 0.15s" }}
                      onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.02)")} onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}>
                      Subscribe
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Bottom strip */}
            <div style={{ borderTop: "1px solid #444", padding: "24px 0", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "16px" }}>
              <div style={{ display: "flex", gap: "20px", alignItems: "center", flexWrap: "wrap" }}>
                <span style={{ fontFamily: "'Manrope', sans-serif", fontSize: "0.75rem", color: "#888" }}>© 2025 Indulge.</span>
                <button onClick={() => router.push("/")} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'Manrope', sans-serif", fontSize: "0.75rem", color: "#888", transition: "color 0.2s" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "#ccc")} onMouseLeave={e => (e.currentTarget.style.color = "#888")}>Privacy Policy</button>
                <button onClick={() => router.push("/")} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'Manrope', sans-serif", fontSize: "0.75rem", color: "#888", transition: "color 0.2s" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "#ccc")} onMouseLeave={e => (e.currentTarget.style.color = "#888")}>Terms of Service</button>
              </div>
              <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                {["Visa", "MC", "Amex", "UPI"].map(pay => (
                  <div key={pay} style={{ background: "#333", borderRadius: "6px", padding: "4px 10px", fontFamily: "'Manrope', sans-serif", fontSize: "0.6875rem", fontWeight: 700, color: "#888", letterSpacing: "0.05em" }}>{pay}</div>
                ))}
              </div>
            </div>
          </div>
        </footer>
      </main>

      {/* STICKY MOBILE BOTTOM BAR */}
      <div className="mobile-bar" style={{ display: "none", position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 150, background: "#fff", borderTop: "1px solid #F0EDE8", padding: "12px 20px 20px", gap: "16px", alignItems: "center", boxShadow: "0 -8px 32px rgba(196,134,10,0.12)" }}>
        <div>
          <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: "0.75rem", color: "var(--muted)", fontWeight: 500 }}>{displayName}</p>
          <p style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: "1.25rem", color: "var(--primary)" }}>₹{totalPrice.toLocaleString("en-IN")}</p>
        </div>
        <button
          onClick={handleAddToCart}
          style={{ flex: 1, height: "52px", borderRadius: "10px", border: "none", background: addedState ? "#2E7D32" : "var(--primary)", color: "#fff", fontFamily: "'Manrope', sans-serif", fontWeight: 700, fontSize: "1rem", cursor: "pointer", transition: "background 0.2s", display: "flex", alignItems: "center", justifyContent: "center", gap: "6px" }}>
          {addedState ? (
            <>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
              Added!
            </>
          ) : "Add to Cart"}
        </button>
        <button
          onClick={handleBuyNow}
          style={{ flex: 1, height: "52px", borderRadius: "10px", border: "2px solid var(--primary)", background: "transparent", color: "var(--primary)", fontFamily: "'Manrope', sans-serif", fontWeight: 700, fontSize: "1rem", cursor: "pointer" }}>
          Order Now
        </button>
      </div>
    </div>
  );
}

export default function ProductPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: "100vh", background: "var(--bg)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "1.25rem", color: "var(--muted)" }}>Loading...</div>
    </div>}>
      <ProductContent />
    </Suspense>
  );
}