"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function Footer() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [emailError, setEmailError] = useState("");

  const handleSubscribe = () => {
    if (!email.trim()) {
      setEmailError("Please enter your email address.");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setEmailError("Please enter a valid email address.");
      return;
    }
    setEmailError("");
    setSubscribed(true);
    setEmail("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSubscribe();
  };

  return (
    <footer
      style={{
        backgroundColor: "#FAF7F2",
        borderTop: "1px solid rgba(196,134,10,0.18)",
        paddingTop: 80,
        paddingBottom: 40,
        fontFamily: "'Manrope', sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 24px",
        }}
      >
        {/* Top Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 48,
            marginBottom: 64,
          }}
        >
          {/* Brand Column */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {/* Logo */}
            <button
              onClick={() => router.push("/")}
              aria-label="Indulge — go to homepage"
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: 0,
                alignSelf: "flex-start",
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

            <p
              style={{
                fontFamily: "'Manrope', sans-serif",
                fontSize: 14,
                lineHeight: 1.7,
                color: "#D4A574",
                fontWeight: 400,
                maxWidth: 240,
                margin: 0,
              }}
            >
              Char-grilled cravings, studio-clean. Crafted with honest
              ingredients and an obsession for flavour.
            </p>

            {/* Social Icons */}
            <div
              style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 8 }}
              aria-label="Social media links"
            >
              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Indulge on Instagram"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 40,
                  height: 40,
                  borderRadius: "9999px",
                  backgroundColor: "rgba(196,134,10,0.10)",
                  border: "1px solid rgba(196,134,10,0.18)",
                  color: "#C4860A",
                  transition:
                    "transform 0.25s cubic-bezier(0.4,0,0.2,1), background-color 0.25s cubic-bezier(0.4,0,0.2,1)",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.backgroundColor =
                    "rgba(196,134,10,0.20)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.backgroundColor =
                    "rgba(196,134,10,0.10)";
                }}
                onFocus={(e) =>
                  (e.currentTarget.style.outline = "2px solid #FDD100")
                }
                onBlur={(e) => (e.currentTarget.style.outline = "none")}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <rect
                    x="2"
                    y="2"
                    width="20"
                    height="20"
                    rx="5"
                    ry="5"
                    stroke="#C4860A"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle
                    cx="12"
                    cy="12"
                    r="4"
                    stroke="#C4860A"
                    strokeWidth="2"
                  />
                  <circle cx="17.5" cy="6.5" r="1" fill="#C4860A" />
                </svg>
              </a>

              {/* Twitter / X */}
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Indulge on Twitter"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 40,
                  height: 40,
                  borderRadius: "9999px",
                  backgroundColor: "rgba(196,134,10,0.10)",
                  border: "1px solid rgba(196,134,10,0.18)",
                  color: "#C4860A",
                  transition:
                    "transform 0.25s cubic-bezier(0.4,0,0.2,1), background-color 0.25s cubic-bezier(0.4,0,0.2,1)",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.backgroundColor =
                    "rgba(196,134,10,0.20)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.backgroundColor =
                    "rgba(196,134,10,0.10)";
                }}
                onFocus={(e) =>
                  (e.currentTarget.style.outline = "2px solid #FDD100")
                }
                onBlur={(e) => (e.currentTarget.style.outline = "none")}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M4 4l16 16M4 20L20 4"
                    stroke="none"
                  />
                  <path
                    d="M2.05 4h4.5l11.9 16H13.9L2.05 4z"
                    stroke="#C4860A"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                    fill="none"
                  />
                  <path
                    d="M14.5 4l-5 7M9.5 13l-5 7"
                    stroke="none"
                  />
                  <line
                    x1="3"
                    y1="4"
                    x2="10"
                    y2="13"
                    stroke="#C4860A"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <line
                    x1="14"
                    y1="11"
                    x2="21"
                    y2="4"
                    stroke="#C4860A"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <line
                    x1="10"
                    y1="13"
                    x2="3"
                    y2="20"
                    stroke="#C4860A"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <line
                    x1="21"
                    y1="20"
                    x2="14"
                    y2="11"
                    stroke="#C4860A"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Indulge on WhatsApp"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 40,
                  height: 40,
                  borderRadius: "9999px",
                  backgroundColor: "rgba(196,134,10,0.10)",
                  border: "1px solid rgba(196,134,10,0.18)",
                  color: "#C4860A",
                  transition:
                    "transform 0.25s cubic-bezier(0.4,0,0.2,1), background-color 0.25s cubic-bezier(0.4,0,0.2,1)",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.backgroundColor =
                    "rgba(196,134,10,0.20)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.backgroundColor =
                    "rgba(196,134,10,0.10)";
                }}
                onFocus={(e) =>
                  (e.currentTarget.style.outline = "2px solid #FDD100")
                }
                onBlur={(e) => (e.currentTarget.style.outline = "none")}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"
                    stroke="#C4860A"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <h3
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontWeight: 700,
                fontSize: 16,
                color: "#1A1A1A",
                margin: 0,
                letterSpacing: "-0.01em",
              }}
            >
              Quick Links
            </h3>
            <nav aria-label="Footer navigation">
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                }}
              >
                {[
                  { label: "Home", route: "/" },
                  { label: "Shop", route: "/shop" },
                ].map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => router.push(link.route)}
                      style={{
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        padding: 0,
                        fontFamily: "'Manrope', sans-serif",
                        fontWeight: 500,
                        fontSize: 15,
                        color: "#D4A574",
                        textAlign: "left",
                        transition:
                          "color 0.25s cubic-bezier(0.4,0,0.2,1), transform 0.25s cubic-bezier(0.4,0,0.2,1)",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = "#C4860A";
                        e.currentTarget.style.transform = "translateX(4px)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = "#D4A574";
                        e.currentTarget.style.transform = "translateX(0)";
                      }}
                      onFocus={(e) =>
                        (e.currentTarget.style.outline = "2px solid #FDD100")
                      }
                      onBlur={(e) => (e.currentTarget.style.outline = "none")}
                    >
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 12 12"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                      >
                        <path
                          d="M2 6h8M6 2l4 4-4 4"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Contact */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <h3
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontWeight: 700,
                fontSize: 16,
                color: "#1A1A1A",
                margin: 0,
                letterSpacing: "-0.01em",
              }}
            >
              Get In Touch
            </h3>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              <p
                style={{
                  fontFamily: "'Manrope', sans-serif",
                  fontSize: 14,
                  color: "#D4A574",
                  lineHeight: 1.6,
                  margin: 0,
                }}
              >
                Have a question or a craving?
                <br />
                We'd love to hear from you.
              </p>
              <a
                href="mailto:maliyajay77@gmail.com"
                style={{
                  fontFamily: "'Manrope', sans-serif",
                  fontWeight: 600,
                  fontSize: 15,
                  color: "#C4860A",
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  transition:
                    "color 0.25s cubic-bezier(0.4,0,0.2,1), transform 0.25s cubic-bezier(0.4,0,0.2,1)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "#1A1A1A";
                  e.currentTarget.style.transform = "translateX(2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "#C4860A";
                  e.currentTarget.style.transform = "translateX(0)";
                }}
                onFocus={(e) =>
                  (e.currentTarget.style.outline = "2px solid #FDD100")
                }
                onBlur={(e) => (e.currentTarget.style.outline = "none")}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <polyline
                    points="22,6 12,13 2,6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                maliyajay77@gmail.com
              </a>
            </div>
          </div>

          {/* Newsletter */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <h3
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontWeight: 700,
                fontSize: 16,
                color: "#1A1A1A",
                margin: 0,
                letterSpacing: "-0.01em",
              }}
            >
              Stay in the Loop
            </h3>
            <p
              style={{
                fontFamily: "'Manrope', sans-serif",
                fontSize: 14,
                color: "#D4A574",
                lineHeight: 1.6,
                margin: 0,
              }}
            >
              New drops, exclusive deals, and crispy-fresh updates. No spam —
              just the good stuff.
            </p>

            {subscribed ? (
              <div
                role="status"
                aria-live="polite"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  backgroundColor: "rgba(196,134,10,0.10)",
                  border: "1px solid rgba(196,134,10,0.25)",
                  borderRadius: 12,
                  padding: "12px 16px",
                }}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M20 6L9 17l-5-5"
                    stroke="#C4860A"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span
                  style={{
                    fontFamily: "'Manrope', sans-serif",
                    fontSize: 14,
                    fontWeight: 600,
                    color: "#C4860A",
                  }}
                >
                  You're subscribed!
                </span>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <div
                  style={{
                    display: "flex",
                    gap: 8,
                    flexWrap: "wrap",
                  }}
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError("");
                    }}
                    onKeyDown={handleKeyDown}
                    placeholder="your@email.com"
                    aria-label="Email address for newsletter"
                    aria-describedby={emailError ? "newsletter-error" : undefined}
                    style={{
                      flex: 1,
                      minWidth: 140,
                      padding: "12px 16px",
                      borderRadius: 12,
                      border: emailError
                        ? "1.5px solid #8b3a2f"
                        : "1.5px solid rgba(196,134,10,0.30)",
                      backgroundColor: "#fff",
                      fontFamily: "'Manrope', sans-serif",
                      fontSize: 14,
                      color: "#1A1A1A",
                      outline: "none",
                      transition:
                        "border-color 0.25s cubic-bezier(0.4,0,0.2,1), box-shadow 0.25s cubic-bezier(0.4,0,0.2,1)",
                    }}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = "#C4860A";
                      e.currentTarget.style.boxShadow =
                        "0 0 0 3px rgba(196,134,10,0.15)";
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = emailError
                        ? "#8b3a2f"
                        : "rgba(196,134,10,0.30)";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  />
                  <button
                    onClick={handleSubscribe}
                    style={{
                      padding: "12px 20px",
                      borderRadius: 12,
                      border: "none",
                      backgroundColor: "#FDD100",
                      color: "#1A1A1A",
                      fontFamily: "'Outfit', sans-serif",
                      fontWeight: 700,
                      fontSize: 14,
                      cursor: "pointer",
                      whiteSpace: "nowrap",
                      transition:
                        "transform 0.25s cubic-bezier(0.4,0,0.2,1), box-shadow 0.25s cubic-bezier(0.4,0,0.2,1)",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "scale(1.02)";
                      e.currentTarget.style.boxShadow =
                        "0 4px 12px rgba(253,209,0,0.40)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "scale(1)";
                      e.currentTarget.style.boxShadow = "none";
                    }}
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
                    Subscribe
                  </button>
                </div>
                {emailError && (
                  <p
                    id="newsletter-error"
                    role="alert"
                    style={{
                      fontFamily: "'Manrope', sans-serif",
                      fontSize: 12,
                      color: "#8b3a2f",
                      margin: 0,
                      display: "flex",
                      alignItems: "center",
                      gap: 4,
                    }}
                  >
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <circle
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="#8b3a2f"
                        strokeWidth="2"
                      />
                      <line
                        x1="12"
                        y1="8"
                        x2="12"
                        y2="12"
                        stroke="#8b3a2f"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                      <line
                        x1="12"
                        y1="16"
                        x2="12.01"
                        y2="16"
                        stroke="#8b3a2f"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                    {emailError}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Divider */}
        <div
          aria-hidden="true"
          style={{
            height: 1,
            backgroundColor: "rgba(196,134,10,0.15)",
            marginBottom: 32,
          }}
        />

        {/* Bottom Bar */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
          }}
        >
          <p
            style={{
              fontFamily: "'Manrope', sans-serif",
              fontSize: 13,
              color: "#D4A574",
              margin: 0,
              fontWeight: 400,
            }}
          >
            &copy; {new Date().getFullYear()} Indulge. Made in India with love
            and char.
          </p>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            {/* India Flag micro-badge */}
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                backgroundColor: "rgba(196,134,10,0.10)",
                border: "1px solid rgba(196,134,10,0.20)",
                borderRadius: "9999px",
                padding: "4px 12px",
                fontFamily: "'Manrope', sans-serif",
                fontSize: 12,
                fontWeight: 600,
                color: "#C4860A",
              }}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M12 2a10 10 0 100 20A10 10 0 0012 2z"
                  stroke="#C4860A"
                  strokeWidth="1.5"
                />
                <path
                  d="M2 12h20"
                  stroke="#C4860A"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M12 2c-2.8 3-4.5 6.4-4.5 10s1.7 7 4.5 10"
                  stroke="#C4860A"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M12 2c2.8 3 4.5 6.4 4.5 10s-1.7 7-4.5 10"
                  stroke="#C4860A"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              Made in India
            </span>

            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                backgroundColor: "rgba(196,134,10,0.10)",
                border: "1px solid rgba(196,134,10,0.20)",
                borderRadius: "9999px",
                padding: "4px 12px",
                fontFamily: "'Manrope', sans-serif",
                fontSize: 12,
                fontWeight: 600,
                color: "#C4860A",
              }}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
                  stroke="#C4860A"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M9 12l2 2 4-4"
                  stroke="#C4860A"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Razorpay Secured
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}