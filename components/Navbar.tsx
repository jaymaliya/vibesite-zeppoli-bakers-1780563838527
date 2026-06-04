"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useCart } from "./CartContext";

export default function Navbar() {
  const router = useRouter();
  const { totalItems } = useCart();
  const [scrolled, setScrolled] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [badgePop, setBadgePop] = React.useState(false);
  const prevTotalRef = React.useRef(totalItems);

  // Shadow on scroll
  React.useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 4);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Badge pop animation when cart count changes
  React.useEffect(() => {
    if (totalItems !== prevTotalRef.current) {
      prevTotalRef.current = totalItems;
      setBadgePop(true);
      const t = setTimeout(() => setBadgePop(false), 400);
      return () => clearTimeout(t);
    }
  }, [totalItems]);

  // Lock body scroll when mobile menu is open
  React.useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  function handleNavToShop() {
    setMenuOpen(false);
    router.push("/shop");
  }

  function handleScrollToAbout() {
    setMenuOpen(false);
    const el = document.getElementById("about");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push("/");
      setTimeout(() => {
        document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
      }, 400);
    }
  }

  function handleScrollToSeasonal() {
    setMenuOpen(false);
    const el = document.getElementById("seasonal");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push("/");
      setTimeout(() => {
        document.getElementById("seasonal")?.scrollIntoView({ behavior: "smooth" });
      }, 400);
    }
  }

  function handleScrollToGifts() {
    setMenuOpen(false);
    const el = document.getElementById("gifts");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push("/");
      setTimeout(() => {
        document.getElementById("gifts")?.scrollIntoView({ behavior: "smooth" });
      }, 400);
    }
  }

  function handleCartClick() {
    router.push("/checkout");
  }

  const navLinkStyle: React.CSSProperties = {
    fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
    fontSize: "16px",
    fontWeight: 400,
    color: "var(--text)",
    letterSpacing: "0.02em",
    padding: "0 20px",
    background: "none",
    border: "none",
    cursor: "pointer",
    lineHeight: "1",
    transition: "color 0.2s cubic-bezier(0.4,0,0.2,1)",
    whiteSpace: "nowrap",
  };

  return (
    <>
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          backgroundColor: "var(--surface)",
          boxShadow: scrolled
            ? "0 1px 8px rgba(0,0,0,0.08)"
            : "0 1px 0 rgba(0,0,0,0.06)",
          transition: "box-shadow 0.3s cubic-bezier(0.4,0,0.2,1)",
        }}
      >
        <nav
          aria-label="Main navigation"
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "0 24px",
            height: "68px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          {/* LEFT — Desktop nav links */}
          <div
            className="desktop-nav-links"
            style={{
              display: "flex",
              alignItems: "center",
              flex: "1",
            }}
          >
            <button
              style={navLinkStyle}
              onClick={handleNavToShop}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.color = "var(--primary)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.color = "var(--text)";
              }}
              aria-label="Go to Shop"
            >
              Shop
            </button>
            <button
              style={navLinkStyle}
              onClick={handleScrollToAbout}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.color = "var(--primary)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.color = "var(--text)";
              }}
              aria-label="Our Story"
            >
              Our Story
            </button>
            <button
              style={navLinkStyle}
              onClick={handleScrollToSeasonal}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.color = "var(--primary)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.color = "var(--text)";
              }}
              aria-label="Seasonal"
            >
              Seasonal
            </button>
            <button
              style={navLinkStyle}
              onClick={handleScrollToGifts}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.color = "var(--primary)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.color = "var(--text)";
              }}
              aria-label="Gifts"
            >
              Gifts
            </button>
          </div>

          {/* CENTER — Logo */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              transform: "translateX(-50%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <img
              src="/logo.png"
              alt="zeppoli bakers logo"
              style={{
                height: "40px",
                objectFit: "contain",
                cursor: "pointer",
                display: "block",
              }}
              onClick={() => router.push("/")}
            />
          </div>

          {/* RIGHT — Cart + Mobile hamburger */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
              flex: "1",
              gap: "8px",
            }}
          >
            {/* Cart button */}
            <button
              onClick={handleCartClick}
              aria-label={`Shopping cart, ${totalItems} item${totalItems !== 1 ? "s" : ""}`}
              style={{
                position: "relative",
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "8px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "8px",
                transition: "background-color 0.2s cubic-bezier(0.4,0,0.2,1)",
                outline: "none",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                  "rgba(132,28,28,0.06)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                  "transparent";
              }}
              onFocus={(e) => {
                (e.currentTarget as HTMLButtonElement).style.outline =
                  "2px solid #841C1C";
                (e.currentTarget as HTMLButtonElement).style.outlineOffset =
                  "2px";
              }}
              onBlur={(e) => {
                (e.currentTarget as HTMLButtonElement).style.outline = "none";
              }}
            >
              {/* Cart SVG icon */}
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--text)"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>

              {/* Badge */}
              {totalItems > 0 && (
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    top: "2px",
                    right: "2px",
                    minWidth: "18px",
                    height: "18px",
                    borderRadius: "9px",
                    backgroundColor: "#A87D56",
                    color: "var(--surface)",
                    fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
                    fontSize: "11px",
                    fontWeight: 600,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "0 4px",
                    lineHeight: "1",
                    transform: badgePop ? "scale(1.3)" : "scale(1)",
                    transition:
                      "transform 0.2s cubic-bezier(0.4,0,0.2,1), background-color 0.2s cubic-bezier(0.4,0,0.2,1)",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
                  }}
                >
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              )}
            </button>

            {/* Mobile hamburger */}
            <button
              className="mobile-hamburger"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "8px",
                display: "none",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "8px",
                outline: "none",
                transition: "background-color 0.2s cubic-bezier(0.4,0,0.2,1)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                  "rgba(132,28,28,0.06)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                  "transparent";
              }}
              onFocus={(e) => {
                (e.currentTarget as HTMLButtonElement).style.outline =
                  "2px solid #841C1C";
                (e.currentTarget as HTMLButtonElement).style.outlineOffset =
                  "2px";
              }}
              onBlur={(e) => {
                (e.currentTarget as HTMLButtonElement).style.outline = "none";
              }}
            >
              {menuOpen ? (
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--text)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--text)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile overlay menu */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          style={{
            position: "fixed",
            inset: 0,
            top: "68px",
            zIndex: 49,
            backgroundColor: "var(--surface)",
            display: "flex",
            flexDirection: "column",
            padding: "32px 24px",
            gap: "0",
            overflowY: "auto",
          }}
          className="mobile-menu-overlay"
        >
          <nav aria-label="Mobile navigation">
            {[
              { label: "Shop", action: handleNavToShop },
              { label: "Our Story", action: handleScrollToAbout },
              { label: "Seasonal", action: handleScrollToSeasonal },
              { label: "Gifts", action: handleScrollToGifts },
            ].map((item) => (
              <button
                key={item.label}
                onClick={item.action}
                style={{
                  display: "block",
                  width: "100%",
                  textAlign: "left",
                  background: "none",
                  border: "none",
                  borderBottom: "1px solid rgba(42,26,14,0.08)",
                  padding: "20px 0",
                  fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
                  fontSize: "18px",
                  fontWeight: 400,
                  color: "var(--text)",
                  letterSpacing: "0.02em",
                  cursor: "pointer",
                  outline: "none",
                  transition: "color 0.2s cubic-bezier(0.4,0,0.2,1)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.color = "var(--primary)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.color = "var(--text)";
                }}
                onFocus={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.outline =
                    "2px solid #841C1C";
                  (e.currentTarget as HTMLButtonElement).style.outlineOffset =
                    "2px";
                }}
                onBlur={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.outline = "none";
                }}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Mobile CTA */}
          <div style={{ marginTop: "32px" }}>
            <button
              onClick={handleCartClick}
              style={{
                width: "100%",
                padding: "16px 24px",
                backgroundColor: "var(--primary)",
                color: "var(--surface)",
                fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
                fontSize: "16px",
                fontWeight: 600,
                letterSpacing: "0.02em",
                border: "none",
                borderRadius: "var(--radius-md, 12px)",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "10px",
                outline: "none",
                transition: "transform 0.25s cubic-bezier(0.4,0,0.2,1), opacity 0.25s cubic-bezier(0.4,0,0.2,1)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.transform =
                  "scale(1.02)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.transform =
                  "scale(1)";
              }}
              onMouseDown={(e) => {
                (e.currentTarget as HTMLButtonElement).style.transform =
                  "scale(0.98)";
              }}
              onMouseUp={(e) => {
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
                (e.currentTarget as HTMLButtonElement).style.outline = "none";
              }}
              aria-label={`View cart — ${totalItems} item${totalItems !== 1 ? "s" : ""}`}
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
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
              View Cart
              {totalItems > 0 && (
                <span
                  style={{
                    backgroundColor: "var(--accent)",
                    color: "var(--text)",
                    fontWeight: 700,
                    fontSize: "12px",
                    borderRadius: "9px",
                    minWidth: "20px",
                    height: "20px",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "0 5px",
                  }}
                >
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Responsive overrides — scoped Tailwind-free approach using className + globals */}
      <style
        // NOTE: This is acceptable in a layout/non-hydrated component context for
        // responsive display rules that cannot be expressed via inline styles alone.
        // We use a unique class prefix to avoid collisions.
        dangerouslySetInnerHTML={{
          __html: `
            @media (max-width: 767px) {
              .desktop-nav-links { display: none !important; }
              .mobile-hamburger { display: flex !important; }
            }
            @media (min-width: 768px) {
              .mobile-menu-overlay { display: none !important; }
            }
          `,
        }}
      />
    </>
  );
}