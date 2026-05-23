"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "../components/CartContext";

const products = [
  { id: 1, img: "/product-1.jpg", name: "The Double Classic", description: "Two juicy char-grilled patties, molten cheese, crisp lettuce", price: 599 },
  { id: 2, img: "/product-2.jpg", name: "Pepperoni Paradise", description: "Fresh-baked, loaded with pepperoni and mozzarella", price: 30 },
  { id: 3, img: "/product-3.jpg", name: "Golden Crispy Fries", description: "Hand-cut, seasoned, perfectly golden every time", price: 40 },
  { id: 4, img: "/product-4.jpg", name: "Crunchy Tenders", description: "Crispy breaded chicken, golden outside, juicy inside", price: 50 },
];

const cravingSlides = [
  { img: "/product-1.jpg", label: "BURGER", name: "The Double Classic", price: 599 },
  { img: "/product-2.jpg", label: "PIZZA", name: "Pepperoni Paradise", price: 30 },
  { img: "/product-3.jpg", label: "FRIES", name: "Golden Crispy Fries", price: 40 },
];

export default function HomePage() {
  const router = useRouter();
  const { addItem, items } = useCart();
  const cartCount = items.reduce((s: number, i: any) => s + i.quantity, 0);

  const [scrolled, setScrolled] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [addedId, setAddedId] = useState<number | null>(null);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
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
    document.querySelectorAll(".reveal").forEach((el) => {
      el.classList.add("pre-reveal");
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&family=Manrope:wght@400;500;600&display=swap');
      :root {
        --bg: #FAF7F2;
        --surface: #E8C470;
        --primary: #C4860A;
        --accent: #FDD100;
        --text: #1A1A1A;
        --muted: #D4A574;
      }
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body { background: var(--bg); color: var(--text); font-family: 'Manrope', sans-serif; }
      .pre-reveal { opacity: 0; transform: translateY(28px); transition: opacity 600ms ease-out, transform 600ms ease-out; }
      .revealed { opacity: 1 !important; transform: translateY(0) !important; }
      .stagger-1 { transition-delay: 80ms; }
      .stagger-2 { transition-delay: 160ms; }
      .stagger-3 { transition-delay: 240ms; }
      .stagger-4 { transition-delay: 320ms; }
      .craving-scroll::-webkit-scrollbar { display: none; }
      .craving-scroll { -ms-overflow-style: none; scrollbar-width: none; }
    `;
    document.head.appendChild(style);
    return () => { document.head.removeChild(style); };
  }, []);

  const handleAddToCart = (p: typeof products[0]) => {
    addItem({ id: String(p.id), name: p.name, price: p.price, quantity: 1, image: p.img });
    setAddedId(p.id);
    setTimeout(() => setAddedId(null), 1500);
  };

  const navBg = scrolled ? "#FFFFFF" : "transparent";
  const navTextColor = scrolled ? "var(--text)" : "#FFFFFF";
  const navBorder = scrolled ? "1px solid #F0EDE8" : "none";

  return (
    <div style={{ fontFamily: "'Manrope', sans-serif", background: "var(--bg)", overflowX: "hidden" }}>

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
        background: navBg, borderBottom: navBorder,
        transition: "background 250ms ease, border 250ms ease",
        padding: "0 48px", height: "72px", display: "flex", alignItems: "center", justifyContent: "space-between"
      }}>
        <button onClick={() => router.push("/")} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: "1.5rem", color: scrolled ? "var(--primary)" : "#FFFFFF", letterSpacing: "-0.02em" }}>
          Indulge
        </button>

        {/* Desktop links */}
        <div style={{ display: "flex", gap: "36px", alignItems: "center" }} className="desktop-nav">
          {["Shop", "Our Story", "About Us", "Contact"].map((link) => (
            <button key={link} onClick={() => {
              if (link === "Shop") router.push("/shop");
              else if (link === "Our Story") document.getElementById("our-story")?.scrollIntoView({ behavior: "smooth" });
              else if (link === "About Us") document.getElementById("our-story")?.scrollIntoView({ behavior: "smooth" });
              else if (link === "Contact") document.getElementById("footer")?.scrollIntoView({ behavior: "smooth" });
            }} style={{
              background: "none", border: "none", cursor: "pointer",
              fontFamily: "'Manrope', sans-serif", fontWeight: 600, fontSize: "0.9375rem",
              color: navTextColor, transition: "color 250ms ease", padding: "4px 0",
              borderBottom: "2px solid transparent",
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.borderBottomColor = "var(--primary)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.borderBottomColor = "transparent"; }}
            >
              {link}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          {/* Cart */}
          <button onClick={() => router.push("/checkout")} style={{ background: "none", border: "none", cursor: "pointer", position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={navTextColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            {cartCount > 0 && (
              <span style={{ position: "absolute", top: "-6px", right: "-6px", background: "var(--primary)", color: "#fff", borderRadius: "50%", width: "16px", height: "16px", fontSize: "0.625rem", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>
                {cartCount}
              </span>
            )}
          </button>
          {/* Hamburger */}
          <button onClick={() => setMobileNavOpen(true)} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", gap: "5px", padding: "4px" }} className="hamburger-btn">
            {[0, 1, 2].map(i => (
              <span key={i} style={{ display: "block", width: "22px", height: "2px", background: navTextColor, borderRadius: "2px", transition: "all 280ms ease-out" }} />
            ))}
          </button>
        </div>
      </nav>

      {/* Mobile Nav Overlay */}
      {mobileNavOpen && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 300, background: "rgba(255,255,255,0.98)",
          display: "flex", flexDirection: "column", padding: "24px 32px",
          animation: "slideInLeft 350ms cubic-bezier(0.25,0.46,0.45,0.94)"
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "48px" }}>
            <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: "1.4rem", color: "var(--primary)" }}>Indulge</span>
            <button onClick={() => setMobileNavOpen(false)} style={{ background: "none", border: "none", cursor: "pointer" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--text)" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12" /></svg>
            </button>
          </div>
          {["Shop", "Our Story", "About Us", "Contact"].map((link) => (
            <button key={link} onClick={() => {
              setMobileNavOpen(false);
              if (link === "Shop") router.push("/shop");
              else document.getElementById("our-story")?.scrollIntoView({ behavior: "smooth" });
            }} style={{
              background: "none", border: "none", cursor: "pointer", textAlign: "left",
              fontFamily: "'Manrope', sans-serif", fontWeight: 600, fontSize: "1.75rem",
              color: "var(--text)", height: "56px", display: "flex", alignItems: "center",
              borderBottom: "1px solid #F0EDE8"
            }}>
              {link}
            </button>
          ))}
        </div>
      )}

      {/* HERO — 55/45 split */}
      <section style={{
        minHeight: "100vh", display: "grid", gridTemplateColumns: "55% 45%",
        background: "var(--text)", position: "relative", overflow: "hidden"
      }}>
        {/* Left text */}
        <div style={{
          display: "flex", flexDirection: "column", justifyContent: "center",
          padding: "120px 64px 96px 72px", gap: "28px"
        }}>
          <span style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 600, fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.18em", color: "var(--accent)" }}>
            Char-grilled · Crave-worthy · Made Fresh
          </span>
          <h1 style={{
            fontFamily: "'Outfit', sans-serif", fontWeight: 700,
            fontSize: "clamp(3.2rem, 6vw, 5.2rem)", lineHeight: 1.05,
            letterSpacing: "-0.04em", color: "#FAF7F2"
          }}>
            The Craving<br />
            <span style={{ color: "var(--accent)" }}>Starts Here.</span>
          </h1>
          <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: "1.125rem", lineHeight: 1.7, color: "#C8B89A", maxWidth: "480px" }}>
            Double-stacked, char-grilled beef, molten cheese, hand-cut fries. Premium fast-casual, no compromise, every single time.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px", alignItems: "flex-start" }}>
            <button onClick={() => router.push("/shop")} style={{
              background: "var(--primary)", color: "#fff", border: "none", cursor: "pointer",
              padding: "18px 40px", borderRadius: "12px", fontFamily: "'Manrope', sans-serif",
              fontWeight: 700, fontSize: "1rem", letterSpacing: "0.01em",
              boxShadow: "0 12px 32px -8px #C4860A80",
              transition: "transform 200ms ease, box-shadow 200ms ease"
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.02)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)"; }}
              onMouseDown={e => { (e.currentTarget as HTMLButtonElement).style.transform = "scale(0.98)"; }}
              onMouseUp={e => { (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.02)"; }}
            >
              Order Now
            </button>
            <div style={{ display: "flex", gap: "24px", flexWrap: "wrap", fontSize: "0.8125rem", color: "#9A8878", fontFamily: "'Manrope', sans-serif" }}>
              <span>⭐ 4.9 rating</span>
              <span>18,000+ cravings satisfied</span>
              <span>Free delivery over ₹599</span>
            </div>
          </div>
        </div>

        {/* Right image */}
        <div style={{ position: "relative", overflow: "hidden" }}>
          <img
            src="/product-1.jpg"
            alt="The Double Classic Cheeseburger — two char-grilled patties with molten cheese and fresh vegetables"
            style={{
              width: "100%", height: "100%", objectFit: "cover",
              objectPosition: "center",
              filter: "drop-shadow(0 16px 64px rgba(0,0,0,0.1))",
              transition: "transform 700ms ease"
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLImageElement).style.transform = "scale(1.04)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLImageElement).style.transform = "scale(1)"; }}
          />
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(to right, rgba(26,26,26,0.35) 0%, transparent 60%)"
          }} />
        </div>
      </section>

      {/* CRAVING SCROLLBAR */}
      <section style={{ background: "var(--bg)", padding: "96px 0 80px" }} id="craving">
        <div className="reveal" style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px 32px" }}>
          <span style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 600, fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.15em", color: "var(--muted)" }}>
            What's craving you today?
          </span>
          <h2 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.02em", color: "var(--text)", marginTop: "8px" }}>
            The Cravings Edit
          </h2>
        </div>

        <div className="craving-scroll" style={{
          display: "flex", gap: "24px", overflowX: "scroll",
          scrollSnapType: "x mandatory", padding: "0 48px 16px",
          cursor: "grab"
        }}>
          {cravingSlides.map((slide, i) => (
            <div key={i} style={{
              flex: "0 0 80vw", maxWidth: "820px", scrollSnapAlign: "center",
              position: "relative", borderRadius: "12px", overflow: "hidden",
              boxShadow: "0 16px 48px rgba(0,0,0,0.15)", cursor: "pointer"
            }} onClick={() => router.push(`/product?name=${encodeURIComponent(slide.name)}&price=${slide.price}&img=${encodeURIComponent(slide.img)}`)}>
              <div style={{ aspectRatio: "3/2", overflow: "hidden" }}>
                <img src={slide.img} alt={slide.name}
                  style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 600ms ease" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLImageElement).style.transform = "scale(1.05)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLImageElement).style.transform = "scale(1)"; }}
                />
              </div>
              {/* Overlay label */}
              <div style={{
                position: "absolute", top: "50%", left: "50%",
                transform: "translate(-50%, calc(-50% - 8px))",
                pointerEvents: "none"
              }}>
                <span style={{
                  fontFamily: "'Outfit', sans-serif", fontWeight: 800,
                  fontSize: "clamp(2.5rem, 5vw, 4rem)", color: "#fff",
                  letterSpacing: "0.08em", textTransform: "uppercase",
                  textShadow: "0 2px 8px rgba(0,0,0,0.4)"
                }}>
                  {slide.label}
                </span>
              </div>
              {/* Bottom card info */}
              <div style={{
                position: "absolute", bottom: 0, left: 0, right: 0,
                background: "linear-gradient(to top, rgba(0,0,0,0.72) 0%, transparent 100%)",
                padding: "48px 28px 24px",
                display: "flex", alignItems: "flex-end", justifyContent: "space-between"
              }}>
                <div>
                  <p style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 600, fontSize: "1.125rem", color: "#fff" }}>{slide.name}</p>
                  <p style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 700, fontSize: "1rem", color: "var(--accent)", marginTop: "4px" }}>
                    ₹{slide.price.toLocaleString("en-IN")}
                  </p>
                </div>
                <button onClick={(e) => { e.stopPropagation(); router.push("/shop"); }} style={{
                  background: "var(--primary)", color: "#fff", border: "none", cursor: "pointer",
                  padding: "12px 22px", borderRadius: "8px", fontFamily: "'Manrope', sans-serif",
                  fontWeight: 600, fontSize: "0.875rem",
                  transition: "transform 200ms ease"
                }}
                  onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.04)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)"; }}
                >
                  Shop Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* A FEAST FOR YOUR SENSES — 60/40 */}
      <section style={{ background: "#fff", padding: "96px 0" }} id="feast">
        <div className="reveal" style={{
          maxWidth: "1280px", margin: "0 auto", padding: "0 48px",
          display: "grid", gridTemplateColumns: "60% 40%", gap: "0", alignItems: "stretch"
        }}>
          {/* Left image */}
          <div style={{ borderRadius: "12px", overflow: "hidden", position: "relative" }}>
            <img src="/product-1.jpg" alt="Close-up of char-grilled double cheeseburger showing melted cheese drip and fresh vegetable layers"
              style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 700ms ease" }}
              onMouseEnter={e => { (e.currentTarget as HTMLImageElement).style.transform = "scale(1.03)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLImageElement).style.transform = "scale(1)"; }}
            />
          </div>
          {/* Right text panel */}
          <div style={{
            background: "#F8F5F0", padding: "64px 48px",
            display: "flex", flexDirection: "column", justifyContent: "center", gap: "20px",
            borderRadius: "0 12px 12px 0"
          }}>
            <span style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 600, fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.15em", color: "var(--muted)" }}>
              Crafted with Passion
            </span>
            <h2 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: "clamp(2.2rem, 4vw, 3.2rem)", letterSpacing: "-0.03em", lineHeight: 1.1, color: "#4A2C0A" }}>
              A Feast for Your Senses
            </h2>
            <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: "1rem", lineHeight: 1.7, color: "#333333" }}>
              Every ingredient is chosen with intention — ripe tomatoes, crisp hand-picked lettuce, hand-formed beef patties char-grilled to perfection, and American cheese that melts into golden rivers of indulgence.
            </p>
            <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: "1rem", lineHeight: 1.7, color: "#333333" }}>
              From the first bite to the last, every layer tells a story of freshness, quality, and craft. No shortcuts. Just real food done right.
            </p>
            <button onClick={() => router.push("/shop")} style={{
              alignSelf: "flex-start", background: "var(--primary)", color: "#fff", border: "none", cursor: "pointer",
              padding: "14px 32px", borderRadius: "10px", fontFamily: "'Manrope', sans-serif",
              fontWeight: 700, fontSize: "0.9375rem", marginTop: "8px",
              boxShadow: "0 8px 24px -6px #C4860A60",
              transition: "transform 200ms ease"
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.02)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)"; }}
            >
              Explore the Menu
            </button>
          </div>
        </div>
      </section>

      {/* THE CLASSICS COLLECTION */}
      <section style={{ background: "var(--bg)", padding: "96px 0" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px" }}>
          <div className="reveal" style={{ marginBottom: "56px" }}>
            <span style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 600, fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.15em", color: "var(--muted)" }}>
              The signature lineup
            </span>
            <h2 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.02em", color: "var(--text)", marginTop: "8px" }}>
              The Classics Collection
            </h2>
          </div>

          <div style={{
            display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "32px"
          }}>
            {products.map((p, i) => (
              <article key={p.id} className={`reveal stagger-${i + 1}`} style={{
                background: "#fff", borderRadius: "16px", overflow: "hidden",
                boxShadow: "0 4px 20px rgba(196,134,10,0.08)",
                cursor: "pointer",
                transition: "transform 300ms cubic-bezier(0.4,0,0.2,1), box-shadow 300ms cubic-bezier(0.4,0,0.2,1)"
              }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 16px 48px rgba(196,134,10,0.18)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 20px rgba(196,134,10,0.08)";
                }}
              >
                {/* Image */}
                <div style={{ overflow: "hidden", aspectRatio: "1/1", background: "#FAFAFA" }}
                  onClick={() => router.push(`/product?name=${encodeURIComponent(p.name)}&price=${p.price}&img=${encodeURIComponent(p.img)}`)}>
                  <img src={p.img} alt={p.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 600ms ease", borderRadius: "8px" }}
                    onMouseEnter={e => { (e.currentTarget as HTMLImageElement).style.transform = "scale(1.05)"; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLImageElement).style.transform = "scale(1)"; }}
                  />
                </div>
                {/* Info */}
                <div style={{ padding: "20px 20px 24px" }}>
                  <h3 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: "1.125rem", color: "#333", textAlign: "center" }}>{p.name}</h3>
                  <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: "0.875rem", color: "#7A7A7A", textAlign: "center", marginTop: "4px", lineHeight: 1.5 }}>{p.description}</p>
                  <p style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 700, fontSize: "1.125rem", color: "var(--primary)", textAlign: "center", marginTop: "10px" }}>
                    ₹{p.price.toLocaleString("en-IN")}
                  </p>
                  <button onClick={() => handleAddToCart(p)} style={{
                    width: "100%", marginTop: "14px", padding: "10px 16px",
                    background: addedId === p.id ? "var(--primary)" : "#F0EDE8",
                    color: addedId === p.id ? "#fff" : "var(--text)",
                    border: "1px solid #D1CAC3", borderRadius: "8px", cursor: "pointer",
                    fontFamily: "'Manrope', sans-serif", fontWeight: 600, fontSize: "0.875rem",
                    transition: "background 200ms ease, color 200ms ease, transform 200ms ease"
                  }}
                    onMouseEnter={e => {
                      if (addedId !== p.id) {
                        (e.currentTarget as HTMLButtonElement).style.background = "var(--primary)";
                        (e.currentTarget as HTMLButtonElement).style.color = "#fff";
                      }
                    }}
                    onMouseLeave={e => {
                      if (addedId !== p.id) {
                        (e.currentTarget as HTMLButtonElement).style.background = "#F0EDE8";
                        (e.currentTarget as HTMLButtonElement).style.color = "var(--text)";
                      }
                    }}
                  >
                    {addedId === p.id ? "✓ Added!" : "Add to Cart"}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* OUR STORY OF FLAVOR */}
      <section id="our-story" style={{ position: "relative", padding: "120px 48px", overflow: "hidden" }}>
        {/* Background image with overlay */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "url(/product-2.jpg)",
          backgroundSize: "cover", backgroundPosition: "center",
          filter: "brightness(0.6)"
        }} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(255,255,255,0.82)" }} />
        <div className="reveal" style={{ position: "relative", zIndex: 2, maxWidth: "800px", margin: "0 auto", textAlign: "center" }}>
          <span style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 600, fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.15em", color: "var(--muted)" }}>
            Who we are
          </span>
          <h2 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: "clamp(2.2rem, 4vw, 3.2rem)", letterSpacing: "-0.03em", lineHeight: 1.1, color: "#4A2C0A", marginTop: "12px" }}>
            Our Story of Flavor
          </h2>
          <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: "1.125rem", lineHeight: 1.7, color: "#333333", marginTop: "24px" }}>
            Indulge was born from a simple obsession: the perfect bite. We spent years perfecting our char-grill technique, sourcing the ripest tomatoes, hand-selecting our beef, and testing hundreds of cheese combinations until we found the one that melts just right.
          </p>
          <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: "1.125rem", lineHeight: 1.7, color: "#333333", marginTop: "16px" }}>
            Every item on our menu is made fresh, cooked to order, and served with pride. We believe great food shouldn't come with compromise — whether that's on quality, flavour, or the smile you get with every order.
          </p>
          <button onClick={() => document.getElementById("our-story")?.scrollIntoView({ behavior: "smooth" })} style={{
            marginTop: "36px", padding: "14px 36px", background: "transparent",
            border: "2px solid var(--primary)", color: "var(--primary)",
            borderRadius: "10px", cursor: "pointer",
            fontFamily: "'Manrope', sans-serif", fontWeight: 700, fontSize: "1rem",
            transition: "background 200ms ease, color 200ms ease, transform 200ms ease"
          }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLButtonElement).style.background = "var(--primary)";
              (e.currentTarget as HTMLButtonElement).style.color = "#fff";
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLButtonElement).style.background = "transparent";
              (e.currentTarget as HTMLButtonElement).style.color = "var(--primary)";
            }}
          >
            Learn More
          </button>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section style={{ background: "#fff", padding: "96px 0" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px" }}>
          <div className="reveal" style={{ textAlign: "center", marginBottom: "64px" }}>
            <span style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 600, fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.15em", color: "var(--muted)" }}>
              The Indulge difference
            </span>
            <h2 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.02em", color: "var(--text)", marginTop: "8px" }}>
              Why Choose Us?
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "40px" }}>
            {[
              {
                icon: (
                  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="var(--primary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 36a12 12 0 1 1 24 0" /><line x1="24" y1="12" x2="24" y2="8" />
                    <line x1="16" y1="14" x2="14" y2="11" /><line x1="32" y1="14" x2="34" y2="11" />
                    <line x1="24" y1="36" x2="24" y2="42" /><line x1="18" y1="42" x2="30" y2="42" />
                  </svg>
                ),
                title: "Premium Ingredients", desc: "Hand-picked, farm-fresh ingredients. No fillers, no shortcuts — only what belongs."
              },
              {
                icon: (
                  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="var(--primary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M24 6L28.5 17H40L30.5 24L34 35L24 28L14 35L17.5 24L8 17H19.5L24 6Z" />
                  </svg>
                ),
                title: "Unforgettable Taste", desc: "Our flavour profiles are obsessively crafted. Once you taste it, nothing else compares."
              },
              {
                icon: (
                  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="var(--primary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="6" y="6" width="36" height="36" rx="4" />
                    <path d="M14 20h20M14 28h14" />
                    <circle cx="34" cy="28" r="4" />
                  </svg>
                ),
                title: "Crafted with Care", desc: "Each item is assembled to order by our trained crew. Because assembly is an art form."
              },
              {
                icon: (
                  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="var(--primary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 36V26a6 6 0 0 1 6-6h6l4-8 4 8h6a6 6 0 0 1 6 6v10" />
                    <rect x="8" y="36" width="32" height="6" rx="2" />
                    <circle cx="16" cy="36" r="3" fill="var(--primary)" stroke="none" />
                    <circle cx="32" cy="36" r="3" fill="var(--primary)" stroke="none" />
                  </svg>
                ),
                title: "Fast & Fresh Delivery", desc: "Hot to your door in under 30 minutes. Fresh isn't a promise — it's our standard."
              }
            ].map((item, i) => (
              <div key={i} className={`reveal stagger-${i + 1}`} style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "16px" }}>
                <div style={{ width: "64px", height: "64px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {item.icon}
                </div>
                <h3 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: "1.125rem", color: "#333" }}>{item.title}</h3>
                <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: "0.9375rem", lineHeight: 1.65, color: "#555" }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA STRIP — Ready for Indulgence */}
      <section onClick={() => router.push("/shop")} style={{
        background: "var(--primary)", padding: "80px 48px",
        textAlign: "center", cursor: "pointer",
        transition: "filter 200ms ease"
      }}
        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.filter = "brightness(0.93)"; }}
        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.filter = "brightness(1)"; }}
      >
        <h2 className="reveal" style={{
          fontFamily: "'Outfit', sans-serif", fontWeight: 700,
          fontSize: "clamp(2.2rem, 5vw, 3.5rem)", letterSpacing: "-0.03em",
          color: "#fff", lineHeight: 1.1
        }}>
          Ready for Indulgence?<br />
          <span style={{ color: "var(--accent)" }}>Order Now →</span>
        </h2>
      </section>

      {/* FOOTER */}
      <footer id="footer" style={{ background: "#222222", padding: "64px 0 0" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "48px", paddingBottom: "48px" }}>
          {/* Col 1 */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: "1.5rem", color: "#fff", letterSpacing: "-0.02em" }}>Indulge</span>
            <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: "0.875rem", color: "#BBBBBB", lineHeight: 1.6 }}>Indulgence, Simplified.</p>
            <div style={{ display: "flex", gap: "16px", marginTop: "8px" }}>
              {/* Instagram */}
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={{ color: "#fff", transition: "color 200ms ease" }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = "var(--accent)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = "#fff"; }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              {/* Facebook */}
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" style={{ color: "#fff", transition: "color 200ms ease" }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = "var(--accent)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = "#fff"; }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              {/* TikTok */}
              <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" style={{ color: "#fff", transition: "color 200ms ease" }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = "var(--accent)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = "#fff"; }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Col 2 */}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <h4 style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 600, fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "#AAAAAA", marginBottom: "4px" }}>Shop</h4>
            {["Burgers", "Pizza", "Fries", "Chicken", "Gift Cards"].map(l => (
              <button key={l} onClick={() => router.push("/shop")} style={{ background: "none", border: "none", cursor: "pointer", textAlign: "left", fontFamily: "'Manrope', sans-serif", fontSize: "0.875rem", color: "#BBBBBB", padding: 0, transition: "color 200ms ease" }}
                onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = "var(--accent)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = "#BBBBBB"; }}>
                {l}
              </button>
            ))}
          </div>

          {/* Col 3 */}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <h4 style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 600, fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "#AAAAAA", marginBottom: "4px" }}>Learn</h4>
            {["Our Story", "Ingredients", "FAQ", "Contact Us"].map(l => (
              <button key={l} onClick={() => document.getElementById("our-story")?.scrollIntoView({ behavior: "smooth" })} style={{ background: "none", border: "none", cursor: "pointer", textAlign: "left", fontFamily: "'Manrope', sans-serif", fontSize: "0.875rem", color: "#BBBBBB", padding: 0, transition: "color 200ms ease" }}
                onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = "var(--accent)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = "#BBBBBB"; }}>
                {l}
              </button>
            ))}
          </div>

          {/* Col 4 — Newsletter */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <h4 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: "1.125rem", color: "#fff" }}>Stay in the loop</h4>
            {!subscribed ? (
              <form onSubmit={(e) => { e.preventDefault(); if (email) { setSubscribed(true); setEmail(""); } }} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  style={{
                    height: "48px", padding: "0 16px", background: "#333333",
                    border: "1px solid #666666", borderRadius: "4px",
                    color: "#fff", fontFamily: "'Manrope', sans-serif", fontSize: "0.875rem",
                    outline: "none"
                  }}
                />
                <button type="submit" style={{
                  height: "48px", background: "var(--primary)", color: "#fff",
                  border: "none", borderRadius: "4px", cursor: "pointer",
                  fontFamily: "'Manrope', sans-serif", fontWeight: 600, fontSize: "0.9375rem",
                  transition: "transform 200ms ease"
                }}
                  onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.02)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)"; }}
                >
                  Subscribe
                </button>
              </form>
            ) : (
              <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: "0.9375rem", color: "var(--accent)", fontWeight: 600 }}>
                Thanks for subscribing! 🎉
              </p>
            )}
            <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: "0.8125rem", color: "#888888" }}>No spam. Only the good stuff — new drops, exclusive deals, and craveable content.</p>
          </div>
        </div>

        {/* Bottom strip */}
        <div style={{ borderTop: "1px solid #444444", padding: "24px 48px", maxWidth: "1280px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
          <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: "0.75rem", color: "#888888" }}>
            © 2025 Indulge. &nbsp;
            <button onClick={() => {}} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'Manrope', sans-serif", fontSize: "0.75rem", color: "#888888", textDecoration: "underline" }}>Privacy Policy</button>
            &nbsp;·&nbsp;
            <button onClick={() => {}} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'Manrope', sans-serif", fontSize: "0.75rem", color: "#888888", textDecoration: "underline" }}>Terms of Service</button>
          </p>
          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            {["VISA", "MC", "AMEX", "PAY"].map(p => (
              <span key={p} style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 700, fontSize: "0.625rem", color: "#888888", background: "#333", padding: "4px 8px", borderRadius: "4px", letterSpacing: "0.05em" }}>{p}</span>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}