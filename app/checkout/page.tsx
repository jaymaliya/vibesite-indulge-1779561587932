"use client";
export const dynamic = 'force-dynamic';

import { useState, useEffect, useRef } from "react";
import { useCart } from "../../components/CartContext";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const { items = [], clearCart } = useCart() ?? {};
  const router = useRouter();

  const [scrolled, setScrolled] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pin: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [placing, setPlacing] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).style.opacity = "1";
            (entry.target as HTMLElement).style.transform = "translateY(0)";
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => {
      (el as HTMLElement).style.opacity = "0";
      (el as HTMLElement).style.transform = "translateY(24px)";
      (el as HTMLElement).style.transition = "opacity 0.6s ease, transform 0.6s ease";
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal === 0 ? 0 : subtotal > 500 ? 0 : 99;
  const total = subtotal + shipping;

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.name.trim()) newErrors.name = "Full name is required.";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "A valid email is required.";
    if (!form.phone.trim() || !/^\d{10}$/.test(form.phone))
      newErrors.phone = "Enter a valid 10-digit phone number.";
    if (!form.address.trim()) newErrors.address = "Delivery address is required.";
    if (!form.city.trim()) newErrors.city = "City is required.";
    if (!form.state.trim()) newErrors.state = "State is required.";
    if (!form.pin.trim() || !/^\d{6}$/.test(form.pin))
      newErrors.pin = "Enter a valid 6-digit PIN code.";
    return newErrors;
  };

  const handlePlaceOrder = async () => {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setPlacing(true);

    try {
      const res = await fetch("/api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: total }),
      });
      const order = await res.json();

      if (typeof window !== "undefined" && (window as any).Razorpay) {
        const rzp = new (window as any).Razorpay({
          key: "rzp_test_",
          amount: order.amount,
          currency: "INR",
          name: "Indulge",
          description: "Char-grilled cravings, studio-clean",
          handler: () => {
            clearCart?.();
            setOrderPlaced(true);
            setTimeout(() => router.push("/"), 2500);
          },
          prefill: {
            name: form.name,
            email: form.email,
            contact: form.phone,
          },
          theme: { color: "#C4860A" },
        });
        rzp.open();
      } else {
        clearCart?.();
        setOrderPlaced(true);
        setTimeout(() => router.push("/"), 2500);
      }
    } catch {
      clearCart?.();
      setOrderPlaced(true);
      setTimeout(() => router.push("/"), 2500);
    } finally {
      setPlacing(false);
    }
  };

  const inputStyle = (field: string) => ({
    width: "100%",
    height: "52px",
    padding: "0 16px",
    border: errors[field] ? "1.5px solid #E53E3E" : "1.5px solid #D4C4A8",
    borderRadius: "12px",
    fontFamily: "'Manrope', sans-serif",
    fontSize: "15px",
    color: "#1A1A1A",
    backgroundColor: "#FFFFFF",
    outline: "none",
    transition: "border-color 200ms ease, box-shadow 200ms ease",
    boxSizing: "border-box" as const,
  });

  const labelStyle = {
    display: "block",
    fontFamily: "'Manrope', sans-serif",
    fontSize: "13px",
    fontWeight: 600,
    color: "#1A1A1A",
    marginBottom: "6px",
    letterSpacing: "0.04em",
    textTransform: "uppercase" as const,
  };

  const errorStyle = {
    fontSize: "12px",
    color: "#E53E3E",
    marginTop: "4px",
    fontFamily: "'Manrope', sans-serif",
  };

  if (orderPlaced) {
    return (
      <div
        style={{
          minHeight: "100vh",
          backgroundColor: "var(--bg, #FAF7F2)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "24px",
          fontFamily: "'Manrope', sans-serif",
          padding: "40px 24px",
        }}
      >
        <div
          style={{
            width: "80px",
            height: "80px",
            borderRadius: "50%",
            backgroundColor: "#C4860A",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 12px 40px rgba(196,134,10,0.35)",
          }}
        >
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h1
          style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: "clamp(2rem, 4vw, 3rem)",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            color: "#1A1A1A",
            textAlign: "center",
            margin: 0,
          }}
        >
          Order Confirmed!
        </h1>
        <p style={{ fontSize: "16px", color: "#D4A574", textAlign: "center", maxWidth: "400px", lineHeight: 1.7, margin: 0 }}>
          Your cravings are on their way. Redirecting you home shortly...
        </p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div
        style={{
          minHeight: "100vh",
          backgroundColor: "var(--bg, #FAF7F2)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "32px",
          fontFamily: "'Manrope', sans-serif",
          padding: "40px 24px",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div style={{ marginBottom: "24px" }}>
            <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#D4A574" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
          </div>
          <h2
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: "#1A1A1A",
              marginBottom: "12px",
            }}
          >
            Your cart is empty
          </h2>
          <p style={{ fontSize: "16px", color: "#D4A574", lineHeight: 1.7, marginBottom: "32px" }}>
            Looks like you haven't added any cravings yet.
          </p>
          <button
            onClick={() => router.push("/shop")}
            style={{
              padding: "16px 48px",
              backgroundColor: "#C4860A",
              color: "#fff",
              fontFamily: "'Manrope', sans-serif",
              fontSize: "16px",
              fontWeight: 700,
              border: "none",
              borderRadius: "12px",
              cursor: "pointer",
              boxShadow: "0 10px 30px rgba(196,134,10,0.35)",
              transition: "transform 200ms ease, box-shadow 200ms ease",
              letterSpacing: "0.02em",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.02)";
              e.currentTarget.style.boxShadow = "0 14px 40px rgba(196,134,10,0.45)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "0 10px 30px rgba(196,134,10,0.35)";
            }}
            onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
            onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
          >
            Start Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#FAF7F2",
        fontFamily: "'Manrope', sans-serif",
      }}
    >
      {/* Google Fonts */}
      <link
        href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&family=Manrope:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />

      {/* NAV */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          backgroundColor: scrolled ? "#FFFFFF" : "#FAF7F2",
          borderBottom: scrolled ? "1px solid #EDE8DE" : "1px solid transparent",
          transition: "background-color 250ms ease, border-color 250ms ease",
          boxShadow: scrolled ? "0 2px 20px rgba(196,134,10,0.08)" : "none",
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "0 32px",
            height: "72px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Logo */}
          <button
            onClick={() => router.push("/")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 0,
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <div
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                backgroundColor: "#C4860A",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 11l9-9 9 9M5 9v11a1 1 0 001 1h4v-5h4v5h4a1 1 0 001-1V9" />
              </svg>
            </div>
            <span
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: "22px",
                fontWeight: 700,
                color: "#4A2C0A",
                letterSpacing: "-0.02em",
              }}
            >
              Indulge
            </span>
          </button>

          {/* Desktop Nav */}
          <nav
            style={{
              display: "flex",
              alignItems: "center",
              gap: "40px",
            }}
            className="desktop-nav"
          >
            {[
              { label: "Shop", action: () => router.push("/shop") },
              { label: "Our Story", action: () => router.push("/") },
              { label: "About Us", action: () => router.push("/") },
              { label: "Contact", action: () => router.push("/") },
            ].map((link) => (
              <button
                key={link.label}
                onClick={link.action}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "'Manrope', sans-serif",
                  fontSize: "15px",
                  fontWeight: 600,
                  color: "#1A1A1A",
                  padding: "4px 0",
                  position: "relative",
                  letterSpacing: "0.01em",
                }}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Cart */}
          <button
            onClick={() => router.push("/checkout")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              position: "relative",
              padding: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            {items.length > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: "2px",
                  right: "2px",
                  width: "18px",
                  height: "18px",
                  borderRadius: "50%",
                  backgroundColor: "#C4860A",
                  color: "#fff",
                  fontSize: "10px",
                  fontWeight: 700,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "'Manrope', sans-serif",
                }}
              >
                {items.reduce((a, i) => a + i.quantity, 0)}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Mobile Nav Overlay */}
      {mobileNavOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(255,255,255,0.98)",
            zIndex: 200,
            display: "flex",
            flexDirection: "column",
            padding: "32px",
          }}
        >
          <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "40px" }}>
            <button
              onClick={() => setMobileNavOpen(false)}
              style={{ background: "none", border: "none", cursor: "pointer", padding: "8px" }}
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
          {[
            { label: "Shop", action: () => router.push("/shop") },
            { label: "Our Story", action: () => router.push("/") },
            { label: "About Us", action: () => router.push("/") },
            { label: "Contact", action: () => router.push("/") },
          ].map((link) => (
            <button
              key={link.label}
              onClick={() => { link.action(); setMobileNavOpen(false); }}
              style={{
                background: "none",
                border: "none",
                borderBottom: "1px solid #EDE8DE",
                cursor: "pointer",
                fontFamily: "'Outfit', sans-serif",
                fontSize: "24px",
                fontWeight: 700,
                color: "#1A1A1A",
                padding: "20px 0",
                textAlign: "left",
                letterSpacing: "-0.01em",
              }}
            >
              {link.label}
            </button>
          ))}
        </div>
      )}

      {/* Breadcrumb */}
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "24px 32px 0",
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <button
          onClick={() => router.push("/")}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            fontFamily: "'Manrope', sans-serif",
            fontSize: "13px",
            color: "#D4A574",
            padding: 0,
            letterSpacing: "0.04em",
          }}
        >
          Home
        </button>
        <span style={{ color: "#D4A574", fontSize: "13px" }}>/</span>
        <button
          onClick={() => router.push("/shop")}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            fontFamily: "'Manrope', sans-serif",
            fontSize: "13px",
            color: "#D4A574",
            padding: 0,
          }}
        >
          Shop
        </button>
        <span style={{ color: "#D4A574", fontSize: "13px" }}>/</span>
        <span
          style={{
            fontFamily: "'Manrope', sans-serif",
            fontSize: "13px",
            color: "#1A1A1A",
            fontWeight: 600,
          }}
        >
          Checkout
        </span>
      </div>

      {/* Page Title */}
      <div
        className="reveal"
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "40px 32px 16px",
        }}
      >
        <p
          style={{
            fontFamily: "'Manrope', sans-serif",
            fontSize: "12px",
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "0.15em",
            color: "#D4A574",
            marginBottom: "12px",
          }}
        >
          Almost there
        </p>
        <h1
          style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: "clamp(2.2rem, 4vw, 3.5rem)",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            lineHeight: 1.05,
            color: "#1A1A1A",
            margin: 0,
          }}
        >
          Complete Your Order
        </h1>
      </div>

      {/* Trust Bar */}
      <div
        className="reveal"
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 32px 40px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "24px",
            alignItems: "center",
          }}
        >
          {[
            { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C4860A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>, text: "100% Secure Payment" },
            { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C4860A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13" /><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></svg>, text: "Free delivery above ₹500" },
            { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C4860A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>, text: "18,000+ happy orders" },
            { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C4860A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>, text: "Quick, fresh delivery" },
          ].map((item, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              {item.icon}
              <span
                style={{
                  fontFamily: "'Manrope', sans-serif",
                  fontSize: "13px",
                  color: "#1A1A1A",
                  fontWeight: 500,
                }}
              >
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Checkout Grid */}
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 32px 96px",
          display: "grid",
          gridTemplateColumns: "1fr",
          gap: "48px",
        }}
        className="checkout-grid"
      >
        <style>{`
          @media (min-width: 900px) {
            .checkout-grid { grid-template-columns: 1.1fr 0.9fr !important; }
          }
          @media (max-width: 600px) {
            .checkout-grid { padding: 0 16px 64px !important; }
            .desktop-nav { display: none !important; }
          }
          input:focus, textarea:focus, select:focus {
            border-color: #C4860A !important;
            box-shadow: 0 0 0 3px rgba(196,134,10,0.15) !important;
          }
          input::placeholder, textarea::placeholder { color: #B8A99A; }
          .order-item:hover { background-color: #FEFCF8; }
        `}</style>

        {/* LEFT: Delivery Form */}
        <div className="reveal">
          {/* Delivery Info */}
          <div
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: "20px",
              padding: "40px",
              boxShadow: "0 4px 24px rgba(196,134,10,0.08)",
              border: "1px solid #EDE8DE",
              marginBottom: "32px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "32px" }}>
              <div
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  backgroundColor: "#C4860A",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <h2
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontSize: "22px",
                  fontWeight: 700,
                  color: "#1A1A1A",
                  margin: 0,
                  letterSpacing: "-0.01em",
                }}
              >
                Delivery Information
              </h2>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
              {/* Full Name */}
              <div style={{ gridColumn: "1 / -1" }}>
                <label style={labelStyle}>Full Name</label>
                <input
                  type="text"
                  placeholder="e.g. Riya Sharma"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  style={inputStyle("name")}
                />
                {errors.name && <p style={errorStyle}>{errors.name}</p>}
              </div>

              {/* Email */}
              <div>
                <label style={labelStyle}>Email</label>
                <input
                  type="email"
                  placeholder="riya@email.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  style={inputStyle("email")}
                />
                {errors.email && <p style={errorStyle}>{errors.email}</p>}
              </div>

              {/* Phone */}
              <div>
                <label style={labelStyle}>Phone</label>
                <input
                  type="tel"
                  placeholder="10-digit mobile"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  style={inputStyle("phone")}
                  maxLength={10}
                />
                {errors.phone && <p style={errorStyle}>{errors.phone}</p>}
              </div>

              {/* Address */}
              <div style={{ gridColumn: "1 / -1" }}>
                <label style={labelStyle}>Delivery Address</label>
                <input
                  type="text"
                  placeholder="House / Flat / Street"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  style={inputStyle("address")}
                />
                {errors.address && <p style={errorStyle}>{errors.address}</p>}
              </div>

              {/* City */}
              <div>
                <label style={labelStyle}>City</label>
                <input
                  type="text"
                  placeholder="Mumbai"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  style={inputStyle("city")}
                />
                {errors.city && <p style={errorStyle}>{errors.city}</p>}
              </div>

              {/* State */}
              <div>
                <label style={labelStyle}>State</label>
                <input
                  type="text"
                  placeholder="Maharashtra"
                  value={form.state}
                  onChange={(e) => setForm({ ...form, state: e.target.value })}
                  style={inputStyle("state")}
                />
                {errors.state && <p style={errorStyle}>{errors.state}</p>}
              </div>

              {/* PIN */}
              <div>
                <label style={labelStyle}>PIN Code</label>
                <input
                  type="text"
                  placeholder="400001"
                  value={form.pin}
                  onChange={(e) => setForm({ ...form, pin: e.target.value })}
                  style={inputStyle("pin")}
                  maxLength={6}
                />
                {errors.pin && <p style={errorStyle}>{errors.pin}</p>}
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: "20px",
              padding: "40px",
              boxShadow: "0 4px 24px rgba(196,134,10,0.08)",
              border: "1px solid #EDE8DE",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "28px" }}>
              <div
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  backgroundColor: "#E8C470",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4A2C0A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                  <line x1="1" y1="10" x2="23" y2="10" />
                </svg>
              </div>
              <h2
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontSize: "22px",
                  fontWeight: 700,
                  color: "#1A1A1A",
                  margin: 0,
                  letterSpacing: "-0.01em",
                }}
              >
                Payment Method
              </h2>
            </div>

            <div
              style={{
                padding: "20px 24px",
                borderRadius: "12px",
                border: "2px solid #C4860A",
                backgroundColor: "#FFFBF0",
                display: "flex",
                alignItems: "center",
                gap: "16px",
              }}
            >
              <div
                style={{
                  width: "20px",
                  height: "20px",
                  borderRadius: "50%",
                  border: "2px solid #C4860A",
                  backgroundColor: "#C4860A",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <div style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: "#fff" }} />
              </div>
              <div style={{ flex: 1 }}>
                <p
                  style={{
                    fontFamily: "'Manrope', sans-serif",
                    fontSize: "15px",
                    fontWeight: 700,
                    color: "#1A1A1A",
                    margin: "0 0 2px",
                  }}
                >
                  Pay via Razorpay
                </p>
                <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: "13px", color: "#D4A574", margin: 0 }}>
                  UPI, Cards, Net Banking, Wallets
                </p>
              </div>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                {["UPI", "Card", "NB"].map((method) => (
                  <span
                    key={method}
                    style={{
                      padding: "4px 10px",
                      borderRadius: "6px",
                      backgroundColor: "#E8C470",
                      fontFamily: "'Manrope', sans-serif",
                      fontSize: "11px",
                      fontWeight: 700,
                      color: "#4A2C0A",
                      letterSpacing: "0.04em",
                    }}
                  >
                    {method}
                  </span>
                ))}
              </div>
            </div>

            <div
              style={{
                marginTop: "20px",
                padding: "16px 20px",
                borderRadius: "10px",
                backgroundColor: "#FAF7F2",
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C4860A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: "13px", color: "#1A1A1A", margin: 0, lineHeight: 1.5 }}>
                Your payment is secured with 256-bit SSL encryption. We never store your card details.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT: Order Summary */}
        <div className="reveal">
          <div
            style={{
              position: "sticky",
              top: "88px",
            }}
          >
            <div
              style={{
                backgroundColor: "#FFFFFF",
                borderRadius: "20px",
                padding: "40px",
                boxShadow: "0 8px 40px rgba(196,134,10,0.12)",
                border: "1px solid #EDE8DE",
              }}
            >
              {/* Header */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "28px",
                  paddingBottom: "20px",
                  borderBottom: "1px solid #EDE8DE",
                }}
              >
                <h2
                  style={{
                    fontFamily: "'Outfit', sans-serif",
                    fontSize: "20px",
                    fontWeight: 700,
                    color: "#1A1A1A",
                    margin: 0,
                  }}
                >
                  Order Summary
                </h2>
                <span
                  style={{
                    fontFamily: "'Manrope', sans-serif",
                    fontSize: "13px",
                    color: "#D4A574",
                    fontWeight: 500,
                  }}
                >
                  {items.reduce((a, i) => a + i.quantity, 0)} item{items.reduce((a, i) => a + i.quantity, 0) !== 1 ? "s" : ""}
                </span>
              </div>

              {/* Items */}
              <div style={{ display: "flex", flexDirection: "column", gap: "0px", marginBottom: "28px" }}>
                {items.map((item, idx) => (
                  <div
                    key={item.id + idx}
                    className="order-item"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "16px",
                      padding: "14px 0",
                      borderBottom: idx < items.length - 1 ? "1px solid #F0EDE8" : "none",
                      transition: "background-color 200ms ease",
                    }}
                  >
                    {/* Image */}
                    <div
                      style={{
                        width: "72px",
                        height: "72px",
                        borderRadius: "12px",
                        overflow: "hidden",
                        flexShrink: 0,
                        backgroundColor: "#FAF7F2",
                        border: "1px solid #EDE8DE",
                      }}
                    >
                      <img
                        src={item.image || "/product-1.jpg"}
                        alt={item.name}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          transition: "transform 0.4s ease",
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                      />
                    </div>

                    {/* Info */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p
                        style={{
                          fontFamily: "'Outfit', sans-serif",
                          fontSize: "15px",
                          fontWeight: 600,
                          color: "#1A1A1A",
                          margin: "0 0 4px",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {item.name}
                      </p>
                      <p
                        style={{
                          fontFamily: "'Manrope', sans-serif",
                          fontSize: "13px",
                          color: "#D4A574",
                          margin: 0,
                        }}
                      >
                        Qty: {item.quantity}
                      </p>
                    </div>

                    {/* Price */}
                    <p
                      style={{
                        fontFamily: "'Outfit', sans-serif",
                        fontSize: "16px",
                        fontWeight: 700,
                        color: "#C4860A",
                        margin: 0,
                        flexShrink: 0,
                      }}
                    >
                      ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                    </p>
                  </div>
                ))}
              </div>

              {/* Promo Code */}
              <div
                style={{
                  display: "flex",
                  gap: "8px",
                  marginBottom: "28px",
                }}
              >
                <input
                  type="text"
                  placeholder="Promo code"
                  style={{
                    flex: 1,
                    height: "44px",
                    padding: "0 14px",
                    border: "1.5px solid #D4C4A8",
                    borderRadius: "10px",
                    fontFamily: "'Manrope', sans-serif",
                    fontSize: "14px",
                    color: "#1A1A1A",
                    backgroundColor: "#FAFAF8",
                    outline: "none",
                    boxSizing: "border-box",
                  }}
                />
                <button
                  style={{
                    height: "44px",
                    padding: "0 18px",
                    backgroundColor: "#FAF7F2",
                    border: "1.5px solid #D4C4A8",
                    borderRadius: "10px",
                    fontFamily: "'Manrope', sans-serif",
                    fontSize: "13px",
                    fontWeight: 700,
                    color: "#C4860A",
                    cursor: "pointer",
                    letterSpacing: "0.04em",
                    transition: "background-color 200ms ease",
                    flexShrink: 0,
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#E8C47030")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#FAF7F2")}
                >
                  Apply
                </button>
              </div>

              {/* Totals */}
              <div
                style={{
                  backgroundColor: "#FAF7F2",
                  borderRadius: "14px",
                  padding: "24px",
                  marginBottom: "28px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "12px",
                  }}
                >
                  <span style={{ fontFamily: "'Manrope', sans-serif", fontSize: "14px", color: "#1A1A1A" }}>
                    Subtotal
                  </span>
                  <span style={{ fontFamily: "'Manrope', sans-serif", fontSize: "15px", fontWeight: 600, color: "#1A1A1A" }}>
                    ₹{subtotal.toLocaleString("en-IN")}
                  </span>
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "16px",
                  }}
                >
                  <span style={{ fontFamily: "'Manrope', sans-serif", fontSize: "14px", color: "#1A1A1A" }}>
                    Delivery
                  </span>
                  {shipping === 0 ? (
                    <span
                      style={{
                        fontFamily: "'Manrope', sans-serif",
                        fontSize: "14px",
                        fontWeight: 700,
                        color: "#6A9E4A",
                        display: "flex",
                        alignItems: "center",
                        gap: "4px",
                      }}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6A9E4A" strokeWidth="2.5" strokeLinecap="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      FREE
                    </span>
                  ) : (
                    <span style={{ fontFamily: "'Manrope', sans-serif", fontSize: "15px", fontWeight: 600, color: "#1A1A1A" }}>
                      ₹{shipping}
                    </span>
                  )}
                </div>

                {shipping > 0 && (
                  <div
                    style={{
                      padding: "10px 14px",
                      backgroundColor: "#FFF8E8",
                      borderRadius: "8px",
                      marginBottom: "16px",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C4860A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="12" />
                      <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                    <span style={{ fontFamily: "'Manrope', sans-serif", fontSize: "12px", color: "#C4860A", fontWeight: 500 }}>
                      Add ₹{(500 - subtotal).toLocaleString("en-IN")} more for FREE delivery!
                    </span>
                  </div>
                )}

                <div
                  style={{
                    borderTop: "1.5px dashed #D4C4A8",
                    paddingTop: "16px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'Outfit', sans-serif",
                      fontSize: "17px",
                      fontWeight: 700,
                      color: "#1A1A1A",
                    }}
                  >
                    Total
                  </span>
                  <span
                    style={{
                      fontFamily: "'Outfit', sans-serif",
                      fontSize: "22px",
                      fontWeight: 700,
                      color: "#C4860A",
                    }}
                  >
                    ₹{total.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              {/* Place Order Button */}
              <button
                onClick={handlePlaceOrder}
                disabled={placing}
                style={{
                  width: "100%",
                  height: "60px",
                  backgroundColor: placing ? "#D4A574" : "#C4860A",
                  color: "#fff",
                  fontFamily: "'Outfit', sans-serif",
                  fontSize: "18px",
                  fontWeight: 700,
                  border: "none",
                  borderRadius: "14px",
                  cursor: placing ? "not-allowed" : "pointer",
                  letterSpacing: "-0.01em",
                  boxShadow: placing ? "none" : "0 10px 36px rgba(196,134,10,0.40)",
                  transition: "transform 200ms ease, box-shadow 200ms ease, background-color 200ms ease",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "10px",
                  marginBottom: "16px",
                }}
                onMouseEnter={(e) => {
                  if (!placing) {
                    e.currentTarget.style.transform = "scale(1.02)";
                    e.currentTarget.style.boxShadow = "0 14px 48px rgba(196,134,10,0.50)";
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow = placing ? "none" : "0 10px 36px rgba(196,134,10,0.40)";
                }}
                onMouseDown={(e) => { if (!placing) e.currentTarget.style.transform = "scale(0.98)"; }}
                onMouseUp={(e) => { if (!placing) e.currentTarget.style.transform = "scale(1.02)"; }}
              >
                {placing ? (
                  <>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round">
                      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                    </svg>
                    Processing…
                  </>
                ) : (
                  <>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                    Place Order — ₹{total.toLocaleString("en-IN")}
                  </>
                )}
              </button>

              {/* Back to cart */}
              <button
                onClick={() => router.push("/shop")}
                style={{
                  width: "100%",
                  height: "48px",
                  backgroundColor: "transparent",
                  color: "#D4A574",
                  fontFamily: "'Manrope', sans-serif",
                  fontSize: "14px",
                  fontWeight: 600,
                  border: "1.5px solid #D4C4A8",
                  borderRadius: "12px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  transition: "border-color 200ms ease, color 200ms ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#C4860A";
                  e.currentTarget.style.color = "#C4860A";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "#D4C4A8";
                  e.currentTarget.style.color = "#D4A574";
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
                Continue Shopping
              </button>

              {/* Payment icons */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "12px",
                  marginTop: "24px",
                  paddingTop: "20px",
                  borderTop: "1px solid #EDE8DE",
                  flexWrap: "wrap",
                }}
              >
                <span style={{ fontFamily: "'Manrope', sans-serif", fontSize: "11px", color: "#D4A574", letterSpacing: "0.06em", textTransform: "uppercase" }}>Secured by</span>
                {["Visa", "MC", "UPI", "GPay"].map((p) => (
                  <div
                    key={p}
                    style={{
                      padding: "4px 10px",
                      borderRadius: "6px",
                      border: "1px solid #EDE8DE",
                      backgroundColor: "#FAFAF8",
                      fontFamily: "'Manrope', sans-serif",
                      fontSize: "11px",
                      fontWeight: 700,
                      color: "#8A7A6A",
                      letterSpacing: "0.04em",
                    }}
                  >
                    {p}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer
        style={{
          backgroundColor: "#222222",
          padding: "40px 32px",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "16px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div
            style={{
              width: "28px",
              height: "28px",
              borderRadius: "50%",
              backgroundColor: "#C4860A",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 11l9-9 9 9M5 9v11a1 1 0 001 1h4v-5h4v5h4a1 1 0 001-1V9" />
            </svg>
          </div>
          <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "18px", fontWeight: 700, color: "#FFFFFF", letterSpacing: "-0.01em" }}>
            Indulge
          </span>
          <span style={{ fontFamily: "'Manrope', sans-serif", fontSize: "13px", color: "#AAAAAA", marginLeft: "8px" }}>
            Indulgence, Simplified.
          </span>
        </div>
        <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: "12px", color: "#888888", margin: 0 }}>
          © 2025 Indulge. All rights reserved. · Secure Checkout
        </p>
      </footer>
    </div>
  );
}