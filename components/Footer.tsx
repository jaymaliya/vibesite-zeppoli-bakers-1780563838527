"use client";

import React from "react";
import { useRouter } from "next/navigation";

export default function Footer() {
  const router = useRouter();
  const [email, setEmail] = React.useState("");
  const [status, setStatus] = React.useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    try {
      await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
    }
  }

  const linkButtonStyle: React.CSSProperties = {
    background: "none",
    border: "none",
    cursor: "pointer",
    fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
    fontSize: "15px",
    fontWeight: 400,
    color: "var(--muted)",
    letterSpacing: "0.01em",
    padding: "0",
    textAlign: "left",
    lineHeight: "1.6",
    outline: "none",
    transition: "color 0.2s cubic-bezier(0.4,0,0.2,1)",
  };

  return (
    <footer
      style={{
        backgroundColor: "var(--bg)",
        borderTop: "1px solid rgba(42,26,14,0.10)",
        paddingTop: "64px",
        paddingBottom: "40px",
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 24px",
        }}
      >
        {/* Top grid: 3 columns on desktop, stacked on mobile */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
            gap: "48px",
            marginBottom: "56px",
          }}
        >
          {/* Column 1 — Brand */}
          <div>
            <img
              src="/logo.png"
              alt="zeppoli bakers logo"
              style={{
                height: "32px",
                objectFit: "contain",
                opacity: 0.85,
                marginBottom: "16px",
                display: "block",
              }}
            />
            <p
              style={{
                fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
                fontSize: "14px",
                color: "var(--muted)",
                lineHeight: "1.7",
                maxWidth: "280px",
                margin: "0 0 20px 0",
              }}
            >
              We sell sweetness — handcrafted cakes baked fresh for every
              occasion, delivered across India.
            </p>

            {/* Social icons */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
              }}
            >
              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="zeppoli bakers on Instagram"
                style={{
                  color: "var(--muted)",
                  display: "flex",
                  alignItems: "center",
                  transition: "color 0.2s cubic-bezier(0.4,0,0.2,1)",
                  outline: "none",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color = "var(--primary)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color = "var(--muted)";
                }}
                onFocus={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.outline =
                    "2px solid #841C1C";
                  (e.currentTarget as HTMLAnchorElement).style.outlineOffset =
                    "3px";
                }}
                onBlur={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.outline = "none";
                }}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>

              {/* Twitter / X */}
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="zeppoli bakers on Twitter"
                style={{
                  color: "var(--muted)",
                  display: "flex",
                  alignItems: "center",
                  transition: "color 0.2s cubic-bezier(0.4,0,0.2,1)",
                  outline: "none",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color = "var(--primary)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color = "var(--muted)";
                }}
                onFocus={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.outline =
                    "2px solid #841C1C";
                  (e.currentTarget as HTMLAnchorElement).style.outlineOffset =
                    "3px";
                }}
                onBlur={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.outline = "none";
                }}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
                </svg>
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/917777777777"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with zeppoli bakers on WhatsApp"
                style={{
                  color: "var(--muted)",
                  display: "flex",
                  alignItems: "center",
                  transition: "color 0.2s cubic-bezier(0.4,0,0.2,1)",
                  outline: "none",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color = "var(--primary)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color = "var(--muted)";
                }}
                onFocus={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.outline =
                    "2px solid #841C1C";
                  (e.currentTarget as HTMLAnchorElement).style.outlineOffset =
                    "3px";
                }}
                onBlur={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.outline = "none";
                }}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2 — Quick Links */}
          <div>
            <h3
              style={{
                fontFamily:
                  "var(--font-heading, 'Playfair Display', Georgia, serif)",
                fontSize: "16px",
                fontWeight: 600,
                color: "var(--text)",
                marginBottom: "20px",
                letterSpacing: "0.01em",
              }}
            >
              Quick Links
            </h3>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <li>
                <button
                  style={linkButtonStyle}
                  onClick={() => router.push("/")}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.color =
                      "var(--primary)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.color =
                      "var(--muted)";
                  }}
                  onFocus={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.outline =
                      "2px solid #841C1C";
                    (e.currentTarget as HTMLButtonElement).style.outlineOffset =
                      "2px";
                  }}
                  onBlur={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.outline =
                      "none";
                  }}
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  style={linkButtonStyle}
                  onClick={() => router.push("/shop")}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.color =
                      "var(--primary)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.color =
                      "var(--muted)";
                  }}
                  onFocus={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.outline =
                      "2px solid #841C1C";
                    (e.currentTarget as HTMLButtonElement).style.outlineOffset =
                      "2px";
                  }}
                  onBlur={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.outline =
                      "none";
                  }}
                >
                  Shop
                </button>
              </li>
              <li>
                <button
                  style={linkButtonStyle}
                  onClick={() =>
                    document
                      .getElementById("about")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.color =
                      "var(--primary)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.color =
                      "var(--muted)";
                  }}
                  onFocus={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.outline =
                      "2px solid #841C1C";
                    (e.currentTarget as HTMLButtonElement).style.outlineOffset =
                      "2px";
                  }}
                  onBlur={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.outline =
                      "none";
                  }}
                >
                  Our Story
                </button>
              </li>
              <li>
                <button
                  style={linkButtonStyle}
                  onClick={() => router.push("/checkout")}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.color =
                      "var(--primary)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.color =
                      "var(--muted)";
                  }}
                  onFocus={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.outline =
                      "2px solid #841C1C";
                    (e.currentTarget as HTMLButtonElement).style.outlineOffset =
                      "2px";
                  }}
                  onBlur={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.outline =
                      "none";
                  }}
                >
                  Cart &amp; Checkout
                </button>
              </li>
              <li>
                <a
                  href="mailto:maliyajay77@gmail.com"
                  style={{
                    fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
                    fontSize: "15px",
                    fontWeight: 400,
                    color: "var(--muted)",
                    letterSpacing: "0.01em",
                    lineHeight: "1.6",
                    textDecoration: "none",
                    outline: "none",
                    transition: "color 0.2s cubic-bezier(0.4,0,0.2,1)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color =
                      "var(--primary)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color =
                      "var(--muted)";
                  }}
                  onFocus={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.outline =
                      "2px solid #841C1C";
                    (e.currentTarget as HTMLAnchorElement).style.outlineOffset =
                      "2px";
                  }}
                  onBlur={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.outline =
                      "none";
                  }}
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 — Newsletter */}
          <div>
            <h3
              style={{
                fontFamily:
                  "var(--font-heading, 'Playfair Display', Georgia, serif)",
                fontSize: "16px",
                fontWeight: 600,
                color: "var(--text)",
                marginBottom: "8px",
                letterSpacing: "0.01em",
              }}
            >
              Sweet Updates
            </h3>
            <p
              style={{
                fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
                fontSize: "14px",
                color: "var(--muted)",
                lineHeight: "1.6",
                margin: "0 0 20px 0",
              }}
            >
              New flavours, seasonal specials, and exclusive offers — right in
              your inbox.
            </p>

            {status === "success" ? (
              <div
                role="status"
                aria-live="polite"
                style={{
                  backgroundColor: "rgba(132,28,28,0.07)",
                  border: "1px solid rgba(132,28,28,0.2)",
                  borderRadius: "var(--radius-md, 12px)",
                  padding: "16px 20px",
                  fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
                  fontSize: "14px",
                  color: "var(--primary)",
                  fontWeight: 500,
                  lineHeight: "1.5",
                }}
              >
                Thanks! We&apos;ll be in touch.
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                noValidate
                style={{ display: "flex", flexDirection: "column", gap: "12px" }}
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  required
                  aria-label="Email address for newsletter"
                  disabled={status === "loading"}
                  style={{
                    fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
                    fontSize: "15px",
                    color: "var(--text)",
                    backgroundColor: "var(--surface)",
                    border: "1.5px solid rgba(42,26,14,0.18)",
                    borderRadius: "var(--radius-md, 12px)",
                    padding: "13px 16px",
                    outline: "none",
                    width: "100%",
                    boxSizing: "border-box",
                    transition:
                      "border-color 0.2s cubic-bezier(0.4,0,0.2,1), box-shadow 0.2s cubic-bezier(0.4,0,0.2,1)",
                  }}
                  onFocus={(e) => {
                    (e.currentTarget as HTMLInputElement).style.borderColor =
                      "var(--primary)";
                    (e.currentTarget as HTMLInputElement).style.boxShadow =
                      "0 0 0 3px rgba(132,28,28,0.10)";
                  }}
                  onBlur={(e) => {
                    (e.currentTarget as HTMLInputElement).style.borderColor =
                      "rgba(42,26,14,0.18)";
                    (e.currentTarget as HTMLInputElement).style.boxShadow =
                      "none";
                  }}
                />
                <button
                  type="submit"
                  disabled={status === "loading"}
                  aria-label="Subscribe to newsletter"
                  style={{
                    fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
                    fontSize: "15px",
                    fontWeight: 600,
                    letterSpacing: "0.02em",
                    color: "var(--surface)",
                    backgroundColor:
                      status === "loading" ? "#b55a5a" : "var(--primary)",
                    border: "none",
                    borderRadius: "var(--radius-md, 12px)",
                    padding: "13px 24px",
                    cursor: status === "loading" ? "wait" : "pointer",
                    width: "100%",
                    outline: "none",
                    transition:
                      "transform 0.25s cubic-bezier(0.4,0,0.2,1), opacity 0.25s cubic-bezier(0.4,0,0.2,1), background-color 0.2s cubic-bezier(0.4,0,0.2,1)",
                    opacity: status === "loading" ? 0.75 : 1,
                  }}
                  onMouseEnter={(e) => {
                    if (status !== "loading")
                      (e.currentTarget as HTMLButtonElement).style.transform =
                        "scale(1.02)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.transform =
                      "scale(1)";
                  }}
                  onMouseDown={(e) => {
                    if (status !== "loading")
                      (e.currentTarget as HTMLButtonElement).style.transform =
                        "scale(0.98)";
                  }}
                  onMouseUp={(e) => {
                    if (status !== "loading")
                      (e.currentTarget as HTMLButtonElement).style.transform =
                        "scale(1.02)";
                  }}
                  onFocus={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.outline =
                      "2px solid #D9B65D";
                    (e.currentTarget as HTMLButtonElement).style.outlineOffset =
                      "3px";
                  }}
                  onBlur={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.outline =
                      "none";
                  }}
                >
                  {status === "loading" ? "Subscribing…" : "Subscribe"}
                </button>
                {status === "error" && (
                  <p
                    role="alert"
                    style={{
                      fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
                      fontSize: "13px",
                      color: "var(--primary)",
                      margin: "0",
                      lineHeight: "1.5",
                    }}
                  >
                    Something went wrong. Please try again.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>

        {/* Divider */}
        <div
          style={{
            height: "1px",
            backgroundColor: "rgba(42,26,14,0.10)",
            marginBottom: "32px",
          }}
          role="separator"
          aria-hidden="true"
        />

        {/* Bottom bar */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "16px",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
              fontSize: "13px",
              color: "var(--muted)",
              margin: 0,
              lineHeight: "1.6",
            }}
          >
            &copy; {new Date().getFullYear()} zeppoli bakers. All rights
            reserved. Made in India{" "}
            <span aria-label="India" style={{ fontSize: "13px" }}>
              🇮🇳
            </span>
          </p>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "24px",
              flexWrap: "wrap",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
                fontSize: "13px",
                color: "var(--muted)",
                display: "flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              {/* Free shipping icon */}
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--primary)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="1" y="3" width="15" height="13" />
                <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                <circle cx="5.5" cy="18.5" r="2.5" />
                <circle cx="18.5" cy="18.5" r="2.5" />
              </svg>
              Free delivery above ₹599
            </span>

            <a
              href="mailto:maliyajay77@gmail.com"
              style={{
                fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
                fontSize: "13px",
                color: "var(--muted)",
                textDecoration: "none",
                transition: "color 0.2s cubic-bezier(0.4,0,0.2,1)",
                outline: "none",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color = "var(--primary)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color = "var(--muted)";
              }}
              onFocus={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.outline =
                  "2px solid #841C1C";
                (e.currentTarget as HTMLAnchorElement).style.outlineOffset =
                  "2px";
              }}
              onBlur={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.outline = "none";
              }}
            >
              maliyajay77@gmail.com
            </a>

            <span
              style={{
                fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
                fontSize: "13px",
                color: "var(--muted)",
                display: "flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              {/* UPI icon */}
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--primary)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="5" width="20" height="14" rx="2" />
                <line x1="2" y1="10" x2="22" y2="10" />
              </svg>
              UPI &amp; Cards accepted
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}