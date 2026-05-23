"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useCart } from "./CartContext";

const NAV_LINKS = [
  { label: "Shop", route: "/shop" },
  { label: "Our Story", route: null, anchor: "about" },
  { label: "About Us", route: null, anchor: "about" },
  { label: "Contact", route: null, anchor: "contact", isContact: true },
];

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { totalItems } = useCart();

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [badgePulse, setBadgePulse] = useState(false);
  const prevTotalRef = useRef(totalItems);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (totalItems !== prevTotalRef.current && totalItems > 0) {
      setBadgePulse(true);
      const t = setTimeout(() => setBadgePulse(false), 500);
      prevTotalRef.current = totalItems;
      return () => clearTimeout(t);
    }
    prevTotalRef.current = totalItems;
  }, [totalItems]);

  const handleNav = (link: (typeof NAV_LINKS)[0]) => {
    setMenuOpen(false);
    if (link.route) {
      router.push(link.route);
    } else if (link.anchor) {
      const el = document.getElementById(link.anchor);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const isActive = (link: (typeof NAV_LINKS)[0]) => {
    if (link.route) return pathname === link.route;
    return false;
  };

  return (
    <>
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          backgroundColor: "#FFFFFF",
          transition: "box-shadow 0.3s cubic-bezier(0.4,0,0.2,1)",
          boxShadow: scrolled
            ? "0 2px 16px 0 rgba(196,134,10,0.13)"
            : "none",
          borderBottom: scrolled ? "none" : "1px solid rgba(232,196,112,0.25)",
        }}
      >
        <nav
          aria-label="Main navigation"
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "0 24px",
            height: 68,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
          }}
        >
          {/* Logo */}
          <button
            onClick={() => router.push("/")}
            aria-label="Indulge — go to homepage"
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 0,
              display: "flex",
              alignItems: "center",
              flexShrink: 0,
            }}
          >
            <svg
              width="120"
              height="32"
              viewBox="0 0 120 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <text
                x="0"
                y="26"
                fontFamily="'Outfit', sans-serif"
                fontWeight="700"
                fontSize="28"
                fill="#4A2C0A"
                letterSpacing="-0.5"
              >
                Indulge
              </text>
            </svg>
          </button>

          {/* Desktop Nav Links */}
          <div
            role="list"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 40,
              flex: 1,
              justifyContent: "center",
            }}
            className="hidden md:flex"
          >
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.label}
                link={link}
                active={isActive(link)}
                onClick={() => handleNav(link)}
              />
            ))}
          </div>

          {/* Right: Cart + Hamburger */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              flexShrink: 0,
            }}
          >
            {/* Cart Button */}
            <button
              onClick={() => router.push("/checkout")}
              aria-label={`Open cart — ${totalItems} item${totalItems !== 1 ? "s" : ""}`}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                position: "relative",
                padding: 4,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 8,
                transition:
                  "transform 0.25s cubic-bezier(0.4,0,0.2,1), opacity 0.25s cubic-bezier(0.4,0,0.2,1)",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "scale(1.08)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
              onMouseDown={(e) =>
                (e.currentTarget.style.transform = "scale(0.95)")
              }
              onMouseUp={(e) =>
                (e.currentTarget.style.transform = "scale(1.08)")
              }
              onFocus={(e) =>
                (e.currentTarget.style.outline = "2px solid #FDD100")
              }
              onBlur={(e) => (e.currentTarget.style.outline = "none")}
            >
              {/* Cart SVG */}
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"
                  stroke="#1A1A1A"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <line
                  x1="3"
                  y1="6"
                  x2="21"
                  y2="6"
                  stroke="#1A1A1A"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M16 10a4 4 0 01-8 0"
                  stroke="#1A1A1A"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              {/* Badge */}
              {totalItems > 0 && (
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    top: -2,
                    right: -2,
                    backgroundColor: "#FDD100",
                    color: "#1A1A1A",
                    fontSize: 10,
                    fontFamily: "'Outfit', sans-serif",
                    fontWeight: 700,
                    width: 16,
                    height: 16,
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    lineHeight: 1,
                    border: "1.5px solid #fff",
                    transition:
                      "transform 0.25s cubic-bezier(0.4,0,0.2,1), opacity 0.25s cubic-bezier(0.4,0,0.2,1)",
                    transform: badgePulse ? "scale(1.35)" : "scale(1)",
                  }}
                >
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              )}
            </button>

            {/* Mobile Hamburger */}
            <button
              className="md:hidden"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: 4,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                gap: 5,
                width: 32,
                height: 32,
                borderRadius: 6,
              }}
              onFocus={(e) =>
                (e.currentTarget.style.outline = "2px solid #FDD100")
              }
              onBlur={(e) => (e.currentTarget.style.outline = "none")}
            >
              <span
                style={{
                  display: "block",
                  width: 22,
                  height: 2,
                  backgroundColor: "#1A1A1A",
                  borderRadius: 2,
                  transition:
                    "transform 0.25s cubic-bezier(0.4,0,0.2,1), opacity 0.25s cubic-bezier(0.4,0,0.2,1)",
                  transform: menuOpen
                    ? "translateY(7px) rotate(45deg)"
                    : "none",
                }}
              />
              <span
                style={{
                  display: "block",
                  width: 22,
                  height: 2,
                  backgroundColor: "#1A1A1A",
                  borderRadius: 2,
                  transition:
                    "transform 0.25s cubic-bezier(0.4,0,0.2,1), opacity 0.25s cubic-bezier(0.4,0,0.2,1)",
                  opacity: menuOpen ? 0 : 1,
                  transform: menuOpen ? "scaleX(0)" : "none",
                }}
              />
              <span
                style={{
                  display: "block",
                  width: 22,
                  height: 2,
                  backgroundColor: "#1A1A1A",
                  borderRadius: 2,
                  transition:
                    "transform 0.25s cubic-bezier(0.4,0,0.2,1), opacity 0.25s cubic-bezier(0.4,0,0.2,1)",
                  transform: menuOpen
                    ? "translateY(-7px) rotate(-45deg)"
                    : "none",
                }}
              />
            </button>
          </div>
        </nav>

        {/* Mobile Menu Overlay */}
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          style={{
            position: "fixed",
            top: 68,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "#FFFFFF",
            zIndex: 99,
            display: "flex",
            flexDirection: "column",
            padding: "40px 32px",
            gap: 8,
            transition:
              "opacity 0.25s cubic-bezier(0.4,0,0.2,1), transform 0.25s cubic-bezier(0.4,0,0.2,1)",
            opacity: menuOpen ? 1 : 0,
            transform: menuOpen ? "translateY(0)" : "translateY(-16px)",
            pointerEvents: menuOpen ? "auto" : "none",
          }}
          className="md:hidden"
        >
          {NAV_LINKS.map((link) => (
            <MobileNavLink
              key={link.label}
              link={link}
              active={isActive(link)}
              onClick={() => handleNav(link)}
            />
          ))}

          <div
            style={{
              marginTop: 32,
              paddingTop: 32,
              borderTop: "1px solid rgba(232,196,112,0.4)",
            }}
          >
            <button
              onClick={() => {
                setMenuOpen(false);
                router.push("/checkout");
              }}
              style={{
                width: "100%",
                padding: "14px 24px",
                backgroundColor: "#FDD100",
                color: "#1A1A1A",
                border: "none",
                borderRadius: 12,
                fontFamily: "'Outfit', sans-serif",
                fontWeight: 700,
                fontSize: 16,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                transition:
                  "transform 0.25s cubic-bezier(0.4,0,0.2,1), opacity 0.25s cubic-bezier(0.4,0,0.2,1)",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "scale(1.02)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
              onMouseDown={(e) =>
                (e.currentTarget.style.transform = "scale(0.98)")
              }
              onMouseUp={(e) =>
                (e.currentTarget.style.transform = "scale(1.02)")
              }
              onFocus={(e) =>
                (e.currentTarget.style.outline = "2px solid #C4860A")
              }
              onBlur={(e) => (e.currentTarget.style.outline = "none")}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"
                  stroke="#1A1A1A"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <line
                  x1="3"
                  y1="6"
                  x2="21"
                  y2="6"
                  stroke="#1A1A1A"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M16 10a4 4 0 01-8 0"
                  stroke="#1A1A1A"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              View Cart
              {totalItems > 0 && (
                <span
                  style={{
                    backgroundColor: "#C4860A",
                    color: "#fff",
                    borderRadius: "9999px",
                    fontSize: 12,
                    fontWeight: 700,
                    padding: "2px 8px",
                  }}
                >
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}

function NavLink({
  link,
  active,
  onClick,
}: {
  link: (typeof NAV_LINKS)[0];
  active: boolean;
  onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const showUnderline = active || hovered;

  return (
    <button
      role="listitem"
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={(e) => {
        setHovered(true);
        e.currentTarget.style.outline = "2px solid #FDD100";
        e.currentTarget.style.outlineOffset = "2px";
      }}
      onBlur={(e) => {
        setHovered(false);
        e.currentTarget.style.outline = "none";
      }}
      style={{
        background: "none",
        border: "none",
        cursor: "pointer",
        padding: "4px 0",
        fontFamily: "'Outfit', sans-serif",
        fontWeight: 600,
        fontSize: 16,
        color: "#333333",
        position: "relative",
        letterSpacing: "0.01em",
        transition:
          "color 0.25s cubic-bezier(0.4,0,0.2,1), opacity 0.25s cubic-bezier(0.4,0,0.2,1)",
      }}
    >
      {link.label}
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 2,
          backgroundColor: "#FDD100",
          borderRadius: 2,
          transition:
            "transform 0.25s cubic-bezier(0.4,0,0.2,1), opacity 0.25s cubic-bezier(0.4,0,0.2,1)",
          transform: showUnderline ? "scaleX(1)" : "scaleX(0)",
          opacity: showUnderline ? 1 : 0,
          transformOrigin: "left center",
        }}
      />
    </button>
  );
}

function MobileNavLink({
  link,
  active,
  onClick,
}: {
  link: (typeof NAV_LINKS)[0];
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      style={{
        background: active ? "rgba(253,209,0,0.13)" : "none",
        border: "none",
        cursor: "pointer",
        padding: "16px 20px",
        borderRadius: 12,
        fontFamily: "'Outfit', sans-serif",
        fontWeight: 600,
        fontSize: 20,
        color: active ? "#C4860A" : "#1A1A1A",
        textAlign: "left",
        width: "100%",
        display: "flex",
        alignItems: "center",
        gap: 12,
        transition:
          "background 0.25s cubic-bezier(0.4,0,0.2,1), color 0.25s cubic-bezier(0.4,0,0.2,1)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = "rgba(253,209,0,0.10)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = active
          ? "rgba(253,209,0,0.13)"
          : "transparent";
      }}
      onFocus={(e) => (e.currentTarget.style.outline = "2px solid #FDD100")}
      onBlur={(e) => (e.currentTarget.style.outline = "none")}
    >
      {active && (
        <span
          aria-hidden="true"
          style={{
            display: "block",
            width: 4,
            height: 20,
            backgroundColor: "#FDD100",
            borderRadius: 2,
            flexShrink: 0,
          }}
        />
      )}
      {link.label}
    </button>
  );
}