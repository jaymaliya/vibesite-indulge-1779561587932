"use client";
export const dynamic = 'force-dynamic';

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "../../components/CartContext";

export default function ShopPage() {
  const { addItem } = useCart() ?? { addItem: () => {} };
  const router = useRouter();

  const products = [
  { id: 1, img: "/product-1.jpg", name: "image showcases meticulously", description: "This image showcases a meticulously crafted, indulgent **double cheeseburger**, falling", price: 0, badge: "NEW" },
  { id: 2, img: "/product-2.jpg", name: "image presents freshly", description: "This image presents a freshly baked, whole pepperoni pizza, captured dynamically as a", price: 30, badge: "" },
  { id: 3, img: "/product-3.jpg", name: "image vibrantly displays", description: "The image vibrantly displays classic American fast-food french fries, specifically from", price: 40, badge: "" },
  { id: 4, img: "/product-4.jpg", name: "image prominently features", description: "This image prominently features a generous serving of crispy, breaded fried chicken", price: 50, badge: "" }
];

  const filters = ["All", "Burgers", "Pizza", "Fries", "Chicken"];
  const [activeFilter, setActiveFilter] = useState("All");
  const [addedStates, setAddedStates] = useState<Record<number, boolean>>({});
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set());
  const { cartItems } = (useCart() ?? { cartItems: [] }) as any;
  const cartCount = cartItems?.reduce((a: number, i: any) => a + i.quantity, 0) ?? 0;
  const scrollRef = useRef<HTMLDivElement>(null);

  const displayedProducts =
    activeFilter === "All" ? products : products.filter((p) => p.category === activeFilter);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = parseInt((entry.target as HTMLElement).dataset.idx || "0");
            setVisibleCards((prev) => new Set([...prev, idx]));
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll(".product-card-reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [displayedProducts]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".section-reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleAddToCart = (p: (typeof products)[0]) => {
    addItem({ id: crypto.randomUUID(), name: p.name, price: p.price, quantity: 1, image: p.img });
    setAddedStates((prev) => ({ ...prev, [p.id]: true }));
    setTimeout(() => setAddedStates((prev) => ({ ...prev, [p.id]: false })), 1500);
  };

  const cravingItems = [
    { img: "/product-1.jpg", label: "BURGER", name: "The Double Classic Burger", price: 599 },
    { img: "/product-3.jpg", label: "FRIES", name: "Golden Crispy Fries", price: 40 },
    { img: "/product-2.jpg", label: "PIZZA", name: "Spicy Pepperoni Pizza", price: 30 },
  ];

  return (
    <div style={{ fontFamily: "'Manrope', sans-serif", backgroundColor: "var(--bg)", color: "var(--text)", minHeight: "100vh", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&family=Manrope:wght@400;500;600;700&family=Fraunces:ital,wght@1,700&display=swap');
        :root { --bg:#FAF7F2; --surface:#E8C470; --primary:#C4860A; --accent:#FDD100; --text:#1A1A1A; --muted:#D4A574; }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .section-reveal { opacity: 0; transform: translateY(28px); transition: opacity 600ms ease-out, transform 600ms ease-out; }
        .section-reveal.reveal-visible { opacity: 1; transform: translateY(0); }
        .craving-scroll::-webkit-scrollbar { display: none; }
        .craving-scroll { -ms-overflow-style: none; scrollbar-width: none; scroll-snap-type: x mandatory; }
        .filter-pill { transition: background-color 200ms ease, color 200ms ease, border-color 200ms ease; }
        .nav-link { position: relative; text-decoration: none; color: #333; font-weight: 600; font-size: 16px; }
        .nav-link::after { content: ''; position: absolute; bottom: -2px; left: 0; width: 0; height: 2px; background: var(--primary); transition: width 250ms ease; }
        .nav-link:hover::after { width: 100%; }
        .footer-link { color: #BBBBBB; text-decoration: none; font-size: 14px; transition: color 200ms ease; display: block; marginBottom: 8px; }
        .footer-link:hover { color: var(--accent); }
        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr !important; }
          .products-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .why-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .footer-grid { grid-template-columns: 1fr !important; }
          .craving-item { width: 82vw !important; flex: 0 0 82vw !important; }
        }
        @media (max-width: 480px) {
          .products-grid { grid-template-columns: 1fr !important; }
          .why-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {/* NAV */}
      <nav style={{ position: "sticky", top: 0, zIndex: 100, backgroundColor: scrolled ? "#FFFFFF" : "#FAF7F2", borderBottom: scrolled ? "1px solid #F0EDE8" : "1px solid transparent", transition: "background-color 250ms ease, border-color 250ms ease", padding: "0 48px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", height: 72, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* Hamburger mobile */}
          <button onClick={() => setMobileNavOpen(true)} aria-label="Open menu" style={{ background: "none", border: "none", cursor: "pointer", padding: 8, display: "flex", flexDirection: "column", gap: 5 }}
            className="hamburger-btn">
            <span style={{ display: "block", width: 24, height: 2, backgroundColor: "var(--text)", transition: "transform 280ms ease" }} />
            <span style={{ display: "block", width: 24, height: 2, backgroundColor: "var(--text)", transition: "transform 280ms ease" }} />
            <span style={{ display: "block", width: 24, height: 2, backgroundColor: "var(--text)", transition: "transform 280ms ease" }} />
          </button>

          {/* Logo */}
          <button onClick={() => router.push("/")} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 28, letterSpacing: "-0.02em", color: "var(--primary)" }}>
            Indulge
          </button>

          {/* Desktop links */}
          <div style={{ display: "flex", gap: 36, alignItems: "center" }}>
            <a className="nav-link" onClick={() => router.push("/shop")} style={{ cursor: "pointer", color: "var(--primary)" }}>Shop</a>
            <a className="nav-link" onClick={() => document.getElementById("our-story")?.scrollIntoView({ behavior: "smooth" })} style={{ cursor: "pointer" }}>Our Story</a>
            <a className="nav-link" style={{ cursor: "pointer" }}>About Us</a>
            <a href="mailto:maliyajay77@gmail.com" style={{color:"inherit",textDecoration:"none",cursor:"pointer"}}>Contact</a>
          </div>

          {/* Cart icon */}
          <button onClick={() => router.push("/checkout")} aria-label="Cart" style={{ background: "none", border: "none", cursor: "pointer", position: "relative", padding: 8 }}
            onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}>
            <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="var(--text)" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1={3} y1={6} x2={21} y2={6}/><path d="M16 10a4 4 0 01-8 0"/>
            </svg>
            {cartCount > 0 && (
              <span style={{ position: "absolute", top: 0, right: 0, width: 16, height: 16, borderRadius: "50%", backgroundColor: "var(--primary)", color: "#fff", fontSize: 10, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>{cartCount}</span>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Nav Overlay */}
      {mobileNavOpen && (
        <div style={{ position: "fixed", inset: 0, zIndex: 200, backgroundColor: "rgba(255,255,255,0.98)", display: "flex", flexDirection: "column", padding: "32px 40px", animation: "slideInLeft 350ms cubic-bezier(0.25,0.46,0.45,0.94) forwards" }}>
          <style>{`@keyframes slideInLeft { from { opacity:0; transform: translateX(-100%); } to { opacity:1; transform: translateX(0); } }`}</style>
          <button onClick={() => setMobileNavOpen(false)} aria-label="Close menu" style={{ alignSelf: "flex-end", background: "none", border: "none", cursor: "pointer", padding: 8 }}>
            <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth={2.5} strokeLinecap="round"><line x1={18} y1={6} x2={6} y2={18}/><line x1={6} y1={6} x2={18} y2={18}/></svg>
          </button>
          <div style={{ marginTop: 48, display: "flex", flexDirection: "column", gap: 0 }}>
            {[{ label: "Shop", action: () => { router.push("/shop"); setMobileNavOpen(false); } },
              { label: "Our Story", action: () => { setMobileNavOpen(false); setTimeout(() => document.getElementById("our-story")?.scrollIntoView({ behavior: "smooth" }), 400); } },
              { label: "About Us", action: () => setMobileNavOpen(false) },
              { label: "Contact", action: () => setMobileNavOpen(false) }
            ].map((item) => (
              <button key={item.label} onClick={item.action} style={{ background: "none", border: "none", borderBottom: "1px solid #F0EDE8", cursor: "pointer", textAlign: "left", padding: "20px 0", fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: 28, color: "var(--text)" }}>
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* SHOP HERO STRIP */}
      <section style={{ backgroundColor: "var(--bg)", paddingTop: 64, paddingBottom: 64, borderBottom: "1px solid #EDE8DF" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 48px" }}>
          <span style={{ fontFamily: "'Manrope', sans-serif", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 600, color: "var(--muted)", display: "block", marginBottom: 16 }}>The Collection</span>
          <h1 style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic", fontWeight: 700, fontSize: "clamp(2.8rem, 5vw, 4.5rem)", letterSpacing: "-0.03em", lineHeight: 1.05, color: "#4A2C0A", marginBottom: 20, maxWidth: 640 }}>
            Cravings, Crafted.<br />Yours to Order.
          </h1>
          <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: "1.1rem", lineHeight: 1.7, color: "#6B5445", maxWidth: 480 }}>
            Char-grilled patties, hand-stretched dough, golden fries — every item made to satisfy your deepest cravings.
          </p>
        </div>
      </section>

      {/* ░░░ VISUAL FINGERPRINT: CRAVING SCROLLBAR ░░░ */}
      <section className="section-reveal" style={{ padding: "80px 0 64px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 48px 24px" }}>
          <span style={{ fontFamily: "'Manrope', sans-serif", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 600, color: "var(--muted)" }}>Scroll to Explore</span>
          <h2 style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic", fontWeight: 700, fontSize: "clamp(1.8rem, 3vw, 2.6rem)", letterSpacing: "-0.02em", color: "#4A2C0A", marginTop: 8 }}>What are you craving?</h2>
        </div>
        <div ref={scrollRef} className="craving-scroll" style={{ display: "flex", overflowX: "scroll", gap: 24, paddingLeft: 48, paddingRight: 48, paddingBottom: 24, scrollSnapType: "x mandatory" }}>
          {cravingItems.map((item, idx) => (
            <div key={idx} className="craving-item" style={{ flex: "0 0 68vw", width: "68vw", maxWidth: 760, scrollSnapAlign: "start", position: "relative", borderRadius: 12, overflow: "hidden", boxShadow: "0 16px 48px rgba(196,134,10,0.18)", cursor: "pointer" }}
              onClick={() => router.push("/shop")}>
              <div style={{ overflow: "hidden", aspectRatio: "3/2" }}>
                <img src={item.img} alt={item.name} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 600ms ease" }}
                  onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.05)")}
                  onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")} />
              </div>
              {/* Overlay */}
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.55) 100%)" }} />
              {/* Label overlay */}
              <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, calc(-50% - 8px))", textAlign: "center", pointerEvents: "none" }}>
                <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: "clamp(2.2rem, 4.5vw, 3.8rem)", letterSpacing: "0.1em", color: "#fff", textShadow: "0 2px 8px rgba(0,0,0,0.45)", display: "block", textTransform: "uppercase" }}>{item.label}</span>
              </div>
              {/* Bottom info + button */}
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "24px 28px", display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
                <div>
                  <p style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 600, fontSize: 18, color: "#fff", marginBottom: 4 }}>{item.name}</p>
                  <p style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 16, color: "var(--accent)" }}>₹{item.price.toLocaleString("en-IN")}</p>
                </div>
                <button onClick={(e) => { e.stopPropagation(); router.push("/shop"); }}
                  style={{ backgroundColor: "var(--primary)", color: "#fff", border: "none", cursor: "pointer", fontFamily: "'Manrope', sans-serif", fontWeight: 600, fontSize: 14, padding: "0 20px", height: 48, borderRadius: 8, transition: "transform 200ms ease, box-shadow 200ms ease", whiteSpace: "nowrap" }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.04)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(196,134,10,0.4)"; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "none"; }}>
                  Order Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FILTER PILLS + GRID */}
      <section style={{ padding: "80px 48px 96px", maxWidth: 1280, margin: "0 auto" }}>
        <div className="section-reveal">
          <span style={{ fontFamily: "'Manrope', sans-serif", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 600, color: "var(--muted)", marginBottom: 12, display: "block" }}>Browse All</span>
          <h2 style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic", fontWeight: 700, fontSize: "clamp(2rem, 3.5vw, 3rem)", letterSpacing: "-0.02em", color: "#4A2C0A", marginBottom: 36 }}>The Classics Collection</h2>

          {/* Filter Pills */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 48 }}>
            {filters.map((f) => (
              <button key={f} onClick={() => setActiveFilter(f)} className="filter-pill"
                style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 600, fontSize: 14, height: 36, padding: "0 20px", borderRadius: 9999, border: activeFilter === f ? "none" : "1px solid #D1CAC3", backgroundColor: activeFilter === f ? "var(--primary)" : "transparent", color: activeFilter === f ? "#fff" : "var(--text)", cursor: "pointer" }}>
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="products-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32 }}>
          {displayedProducts.map((p, idx) => (
            <article key={p.id} data-idx={idx} className="product-card-reveal"
              style={{ opacity: visibleCards.has(idx) ? 1 : 0, transform: visibleCards.has(idx) ? "translateY(0)" : "translateY(20px)", transition: `opacity 300ms ease-out ${idx * 80}ms, transform 300ms ease-out ${idx * 80}ms`, cursor: "pointer", borderRadius: 16, overflow: "hidden", backgroundColor: "#fff", boxShadow: "0 4px 20px rgba(196,134,10,0.08)", display: "flex", flexDirection: "column" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = visibleCards.has(idx) ? "translateY(-6px)" : "translateY(20px)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 16px 48px rgba(196,134,10,0.18)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = visibleCards.has(idx) ? "translateY(0)" : "translateY(20px)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 20px rgba(196,134,10,0.08)"; }}
              onClick={() => router.push(`/product?name=${encodeURIComponent(p.name)}&price=${p.price}&img=${encodeURIComponent(p.img)}`)}>
              {/* Image */}
              <div style={{ overflow: "hidden", aspectRatio: "4/5", backgroundColor: "#FDF9F3", position: "relative" }}>
                <img src={p.img} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 600ms ease" }}
                  onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.05)")}
                  onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")} />
                <span style={{ position: "absolute", top: 12, right: 12, backgroundColor: "var(--surface)", color: "#4A2C0A", fontFamily: "'Manrope', sans-serif", fontWeight: 700, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", padding: "4px 10px", borderRadius: 9999 }}>{p.category}</span>
              </div>
              {/* Info */}
              <div style={{ padding: "20px 20px 20px", display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
                <h3 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: 18, color: "var(--text)", lineHeight: 1.3, textTransform: "capitalize" }}>
                  {p.category === "Burgers" ? "The Double Classic Burger" : p.category === "Pizza" ? "Spicy Pepperoni Pizza" : p.category === "Fries" ? "Golden Crispy Fries" : "Crispy Chicken Tenders"}
                </h3>
                <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: 14, lineHeight: 1.5, color: "#7A7A7A", flex: 1 }}>{p.description.replace(/\*\*/g, "").substring(0, 58)}…</p>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 8 }}>
                  <span style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic", fontWeight: 600, fontSize: 18, color: "var(--primary)" }}>₹{p.price.toLocaleString("en-IN")}</span>
                  <button onClick={(e) => { e.stopPropagation(); handleAddToCart(p); }}
                    style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 600, fontSize: 13, height: 38, padding: "0 18px", borderRadius: 8, border: `1px solid ${addedStates[p.id] ? "var(--primary)" : "var(--primary)"}`, backgroundColor: addedStates[p.id] ? "var(--primary)" : "transparent", color: addedStates[p.id] ? "#fff" : "var(--primary)", cursor: "pointer", transition: "background-color 200ms ease, color 200ms ease, transform 150ms ease" }}
                    onMouseEnter={e => { if (!addedStates[p.id]) { e.currentTarget.style.backgroundColor = "var(--primary)"; e.currentTarget.style.color = "#fff"; } e.currentTarget.style.transform = "scale(1.03)"; }}
                    onMouseLeave={e => { if (!addedStates[p.id]) { e.currentTarget.style.backgroundColor = "transparent"; e.currentTarget.style.color = "var(--primary)"; } e.currentTarget.style.transform = "scale(1)"; }}>
                    {addedStates[p.id] ? "Added ✓" : "Add to Cart"}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* OUR STORY SECTION */}
      <section id="our-story" className="section-reveal" style={{ position: "relative", overflow: "hidden", padding: "0" }}>
        <div style={{ display: "grid", gridTemplateColumns: "60% 40%" }} className="hero-grid">
          {/* Left: image */}
          <div style={{ overflow: "hidden", minHeight: 420 }}>
            <img src="/product-1.jpg" alt="Premium double cheeseburger lifestyle shot showing melted cheese and char-grilled patty" style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 700ms ease" }}
              onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.04)")}
              onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")} />
          </div>
          {/* Right: text */}
          <div style={{ backgroundColor: "#F8F5F0", padding: "64px 56px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 20 }}>
            <span style={{ fontFamily: "'Manrope', sans-serif", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 600, color: "var(--muted)" }}>Our Story</span>
            <div>
              <span style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic", fontSize: 14, color: "var(--primary)", display: "block", marginBottom: 6 }}>Crafted with Passion</span>
              <h2 style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic", fontWeight: 700, fontSize: "clamp(2rem, 3.5vw, 2.8rem)", letterSpacing: "-0.02em", color: "#4A2C0A", lineHeight: 1.1 }}>A Feast for Your Senses</h2>
            </div>
            <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: 16, lineHeight: 1.7, color: "#333" }}>
              We believe every meal should be an event. Our double cheeseburgers are built on char-grilled, hand-formed patties — never frozen, never rushed. Fresh vegetables, a signature sauce, and perfectly melted American cheese, assembled with intention on every single order.
            </p>
            <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: 16, lineHeight: 1.7, color: "#333" }}>
              From our kitchens to your table, every ingredient earns its place. That's the Indulge promise.
            </p>
            <button onClick={() => document.getElementById("our-story")?.scrollIntoView({ behavior: "smooth" })}
              style={{ alignSelf: "flex-start", marginTop: 8, fontFamily: "'Manrope', sans-serif", fontWeight: 600, fontSize: 16, height: 48, padding: "0 32px", borderRadius: 8, border: "2px solid var(--primary)", backgroundColor: "transparent", color: "var(--primary)", cursor: "pointer", transition: "background-color 200ms ease, color 200ms ease, transform 150ms ease" }}
              onMouseEnter={e => { e.currentTarget.style.backgroundColor = "var(--primary)"; e.currentTarget.style.color = "#fff"; e.currentTarget.style.transform = "scale(1.02)"; }}
              onMouseLeave={e => { e.currentTarget.style.backgroundColor = "transparent"; e.currentTarget.style.color = "var(--primary)"; e.currentTarget.style.transform = "scale(1)"; }}>
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section-reveal" style={{ backgroundColor: "#fff", padding: "96px 48px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <span style={{ fontFamily: "'Manrope', sans-serif", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 600, color: "var(--muted)", display: "block", marginBottom: 12 }}>Why Indulge</span>
            <h2 style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic", fontWeight: 700, fontSize: "clamp(2rem, 3vw, 2.8rem)", letterSpacing: "-0.02em", color: "#4A2C0A" }}>Why Choose Us?</h2>
          </div>
          <div className="why-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 40 }}>
            {[
              {
                title: "Premium Ingredients", desc: "Only the freshest, never frozen. Every patty hand-formed, every vegetable sourced daily.",
                icon: <svg width={40} height={40} viewBox="0 0 40 40" fill="none" stroke="var(--primary)" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M20 4C14 4 9 10 9 16c0 8 11 20 11 20s11-12 11-20c0-6-5-12-11-12z"/><circle cx={20} cy={16} r={3}/></svg>
              },
              {
                title: "Crafted with Care", desc: "Char-grilled over high heat, assembled with precision. We take our burgers seriously.",
                icon: <svg width={40} height={40} viewBox="0 0 40 40" fill="none" stroke="var(--primary)" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M8 28l6-12 6 8 4-6 8 10"/><path d="M6 34h28M6 8h6m0 0v8m8-8h6m0 0v8"/></svg>
              },
              {
                title: "Unforgettable Taste", desc: "The drippy cheese, the crunch, the char — we obsess over every bite, every time.",
                icon: <svg width={40} height={40} viewBox="0 0 40 40" fill="none" stroke="var(--primary)" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M20 4l4 8 9 1.3-6.5 6.3 1.5 9L20 24l-8 4.6 1.5-9L7 13.3l9-1.3z"/></svg>
              },
              {
                title: "Fast & Fresh Delivery", desc: "Straight from kitchen to door in under 30 minutes. Hot, fresh, exactly as intended.",
                icon: <svg width={40} height={40} viewBox="0 0 40 40" fill="none" stroke="var(--primary)" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><rect x={2} y={12} width={26} height={16} rx={2}/><path d="M28 18l4 4-4 4"/><path d="M28 22h8"/><circle cx={9} cy={32} r={3}/><circle cx={23} cy={32} r={3}/></svg>
              },
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 16 }}>
                <div style={{ width: 72, height: 72, borderRadius: "50%", backgroundColor: "#FDF3D6", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {item.icon}
                </div>
                <h3 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: 20, color: "var(--text)" }}>{item.title}</h3>
                <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: 15, lineHeight: 1.65, color: "#555" }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* READY FOR INDULGENCE CTA STRIP */}
      <section className="section-reveal" style={{ backgroundColor: "var(--primary)", padding: "72px 48px", textAlign: "center", cursor: "pointer" }}
        onClick={() => router.push("/shop")}
        onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#B07A08")}
        onMouseLeave={e => (e.currentTarget.style.backgroundColor = "var(--primary)")}>
        <h2 style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic", fontWeight: 700, fontSize: "clamp(2.2rem, 4.5vw, 3.5rem)", letterSpacing: "-0.02em", color: "#fff", lineHeight: 1.1 }}>
          Ready for Indulgence? Order Now!
        </h2>
        <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: 16, color: "rgba(255,255,255,0.8)", marginTop: 16 }}>Click anywhere to explore the full menu →</p>
      </section>

      {/* FOOTER */}
      <footer style={{ backgroundColor: "#222", padding: "64px 48px 0" }}>
        <div className="footer-grid" style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 48, paddingBottom: 48 }}>
          {/* Col1: Brand */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 28, color: "#fff", letterSpacing: "-0.02em" }}>Indulge</span>
            <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: 14, color: "#BBBBBB", lineHeight: 1.6 }}>Indulgence, Simplified.</p>
            <div style={{ display: "flex", gap: 16, marginTop: 8 }}>
              {[
                { label: "Instagram", path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" },
                { label: "Facebook", path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" },
                { label: "TikTok", path: "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" },
              ].map(({ label, path }) => (
                <button key={label} aria-label={label} style={{ background: "none", border: "none", cursor: "pointer", padding: 4, transition: "color 200ms ease" }}
                  onMouseEnter={e => e.currentTarget.querySelector("svg")!.setAttribute("fill", "var(--accent)")}
                  onMouseLeave={e => e.currentTarget.querySelector("svg")!.setAttribute("fill", "#fff")}>
                  <svg width={24} height={24} viewBox="0 0 24 24" fill="#fff"><path d={path} /></svg>
                </button>
              ))}
            </div>
          </div>
          {/* Col2: Shop */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <span style={{ fontFamily: "'Manrope', sans-serif", fontSize: 12, textTransform: "uppercase", letterSpacing: "0.1em", color: "#AAAAAA", fontWeight: 600, marginBottom: 8 }}>Shop</span>
            {["Burgers", "Pizza", "Fries", "Chicken", "Gift Cards"].map((l) => (
              <a key={l} className="footer-link" onClick={() => router.push("/shop")} style={{ cursor: "pointer" }}>{l}</a>
            ))}
          </div>
          {/* Col3: Learn */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <span style={{ fontFamily: "'Manrope', sans-serif", fontSize: 12, textTransform: "uppercase", letterSpacing: "0.1em", color: "#AAAAAA", fontWeight: 600, marginBottom: 8 }}>Learn</span>
            {["Our Story", "Ingredients", "FAQ", "Contact Us"].map((l) => (
              <a key={l} className="footer-link" style={{ cursor: "pointer" }}>{l}</a>
            ))}
          </div>
          {/* Col4: Newsletter */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <h3 style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic", fontWeight: 600, fontSize: 18, color: "#fff" }}>Stay in the loop</h3>
            {subscribed ? (
              <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: 15, color: "var(--accent)", lineHeight: 1.6 }}>Thanks for subscribing! 🎉</p>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="your@email.com"
                  style={{ height: 48, padding: "0 16px", borderRadius: 4, border: "1px solid #666", backgroundColor: "#333", color: "#fff", fontFamily: "'Manrope', sans-serif", fontSize: 15, outline: "none", width: "100%" }} />
                <button onClick={() => { if (email.trim()) { setSubscribed(true); setEmail(""); } }}
                  style={{ height: 48, borderRadius: 4, border: "none", backgroundColor: "var(--primary)", color: "#fff", fontFamily: "'Manrope', sans-serif", fontWeight: 600, fontSize: 15, cursor: "pointer", transition: "transform 150ms ease, background-color 200ms ease" }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.02)"; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; }}>
                  Subscribe
                </button>
              </div>
            )}
          </div>
        </div>
        {/* Bottom strip */}
        <div style={{ maxWidth: 1280, margin: "0 auto", borderTop: "1px solid #444", padding: "24px 0", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: 12, color: "#888" }}>© 2025 Indulge. <a style={{ color: "#888", textDecoration: "none" }}>Privacy Policy</a> · <a style={{ color: "#888", textDecoration: "none" }}>Terms of Service</a></p>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            {["VISA", "MC", "AMEX", "UPI"].map((p) => (
              <span key={p} style={{ fontFamily: "'Manrope', sans-serif", fontSize: 10, fontWeight: 700, color: "#888", border: "1px solid #555", borderRadius: 4, padding: "3px 8px" }}>{p}</span>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}