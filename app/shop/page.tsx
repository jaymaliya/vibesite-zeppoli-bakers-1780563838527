"use client";
export const dynamic = 'force-dynamic';

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "../../components/CartContext";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const products = [
  { id: 1, img: "/product-1.jpg", name: "Classic Red Velvet Layer Cake", description: "Multi-layered Red Velvet cake with creamy off-white frosting and vibrant red crumbs.", price: 499, badge: "NEW" },
  { id: 2, img: "/product-2.jpg", name: "Triple Chocolate Fudge Layer Cake", description: "Indulge in our decadent single-tier chocolate fudge cake, adorned with elegant frosting", price: 199, badge: "" },
  { id: 3, img: "/product-3.jpg", name: "Blueberry Cheesecake", description: "Decadent blueberry cheesecake with a creamy interior and rich, glistening fruit topping.", price: 299, badge: "" },
  { id: 4, img: "/product-4.jpg", name: "Salted Caramel Drip Cake", description: "Indulge in our exquisite caramel layer cake, artfully decorated with glossy drips and", price: 399, badge: "" }
];

const filters = ["All Cakes", "Red Velvets", "Chocolate", "Cheesecakes", "Caramel"];

const tickerItems = [
  "Baked Fresh Daily",
  "No Preservatives",
  "4-Layer Perfection",
  "Order by 6PM",
  "Swad Apno Ka",
  "Made with Love",
  "Delivered to Your Door",
  "Celebration Worthy",
];

export default function ShopPage() {
  const router = useRouter();
  const { addItem } = useCart() ?? { addItem: () => {} };
  const [activeFilter, setActiveFilter] = useState("All Cakes");
  const [addedIds, setAddedIds] = useState<Record<number, boolean>>({});
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [subscribing, setSubscribing] = useState(false);

  const filteredProducts = activeFilter === "All Cakes"
    ? products
    : products.filter(p => p.category === activeFilter);

  useEffect(() => {
    const styleEl = document.createElement("style");
    styleEl.textContent = `
      @keyframes marquee {
        0% { transform: translateX(0); }
        100% { transform: translateX(-50%); }
      }
      .marquee-track {
        animation: marquee 22s linear infinite;
        display: flex;
        width: max-content;
      }
      .marquee-track:hover { animation-play-state: paused; }
      .will-reveal {
        opacity: 0;
        transform: translateY(28px);
        transition: opacity 0.65s cubic-bezier(0.2,0.8,0.2,1), transform 0.65s cubic-bezier(0.2,0.8,0.2,1);
      }
      .will-reveal.visible { opacity: 1; transform: translateY(0); }
      .visible { opacity: 1; transform: translateY(0); }
    `;
    document.head.appendChild(styleEl);
    return () => { document.head.removeChild(styleEl); };
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const vp = window.innerHeight;
    els.forEach(el => {
      if (el.getBoundingClientRect().top > vp) {
        el.classList.add("will-reveal");
      } else {
        el.classList.add("visible");
      }
    });
    const io = new IntersectionObserver((entries) => entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.remove("will-reveal");
        e.target.classList.add("visible");
        io.unobserve(e.target);
      }
    }), { threshold: 0.08 });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  function handleAddToCart(p: typeof products[0]) {
    addItem({ id: crypto.randomUUID(), name: p.name, price: p.price, quantity: 1, image: p.img });
    setAddedIds(prev => ({ ...prev, [p.id]: true }));
    setTimeout(() => setAddedIds(prev => ({ ...prev, [p.id]: false })), 1500);
  }

  async function handleSubscribe() {
    if (!email || subscribing) return;
    setSubscribing(true);
    try {
      await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      });
      setSubscribed(true);
      setEmail("");
    } catch {
      setSubscribed(true);
    }
    setSubscribing(false);
  }

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh", fontFamily: "var(--font-body, 'DM Sans', sans-serif)" }}>
      <Navbar />

      {/* ── PAGE HEADER — Asymmetric split: ruby left rail + parchment hero ── */}
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
          minHeight: "340px",
          overflow: "hidden"
        }}
        className="reveal"
      >
        {/* Left: ruby brand rail */}
        <div
          style={{
            background: "var(--primary)",
            padding: "clamp(40px, 6vw, 80px) clamp(24px, 5vw, 64px)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: "16px"
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
              fontSize: "0.7rem",
              fontWeight: 600,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "var(--accent)",
              margin: 0
            }}
          >
            Our Creations
          </p>
          <h1
            style={{
              fontFamily: "var(--font-heading, 'Playfair Display', serif)",
              fontSize: "clamp(2.4rem, 5vw, 4rem)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              lineHeight: 1.05,
              color: "var(--surface)",
              margin: 0
            }}
          >
            Every Slice,<br />A Celebration
          </h1>
          <p
            style={{
              fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
              fontSize: "1rem",
              lineHeight: 1.7,
              color: "rgba(253,250,245,0.75)",
              maxWidth: "360px",
              margin: 0
            }}
          >
            Handcrafted layer cakes baked fresh daily — order by 6 PM for next-day delivery across the city.
          </p>
          {/* Trust row */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "16px",
              marginTop: "8px"
            }}
          >
            {[
              { icon: "★", text: "4.9 · 1,200+ orders" },
              { icon: "🌿", text: "No Preservatives" },
              { icon: "🚚", text: "Free delivery above ₹599" }
            ].map((t, i) => (
              <span
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  fontSize: "0.78rem",
                  color: "rgba(253,250,245,0.7)",
                  fontFamily: "var(--font-body, 'DM Sans', sans-serif)"
                }}
              >
                <span style={{ fontSize: "0.85rem" }}>{t.icon}</span>
                {t.text}
              </span>
            ))}
          </div>
        </div>

        {/* Right: hero product image */}
        <div style={{ overflow: "hidden", minHeight: "280px", position: "relative", background: "var(--surface)" }}>
          <img
            src="/product-1.jpg"
            alt="Classic Red Velvet Layer Cake — our signature creation"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center",
              display: "block",
              transition: "transform 0.7s ease"
            }}
            onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.04)")}
            onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(to right, rgba(0,0,0,0.08), transparent)"
            }}
          />
        </div>
      </section>

      {/* ── MARQUEE TICKER SEPARATOR ── */}
      <div
        style={{
          background: "var(--primary)",
          borderTop: "1px solid rgba(255,255,255,0.08)",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          overflow: "hidden",
          padding: "14px 0"
        }}
      >
        <div className="marquee-track">
          {[...tickerItems, ...tickerItems].map((item, i) => (
            <span
              key={i}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "28px",
                paddingRight: "28px",
                fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
                fontSize: "0.72rem",
                fontWeight: 600,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--accent)",
                whiteSpace: "nowrap"
              }}
            >
              {item}
              <span
                style={{
                  width: "4px",
                  height: "4px",
                  borderRadius: "50%",
                  background: "var(--accent)",
                  flexShrink: 0,
                  opacity: 0.6
                }}
              />
            </span>
          ))}
        </div>
      </div>

      {/* ── FILTER PILLS + PRODUCT GRID ── */}
      <section
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "clamp(40px, 6vw, 80px) clamp(20px, 4vw, 48px)"
        }}
        className="reveal"
      >
        {/* Section eyebrow */}
        <div style={{ marginBottom: "40px" }}>
          <p
            style={{
              fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
              fontSize: "0.7rem",
              fontWeight: 600,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "var(--accent)",
              margin: "0 0 10px 0"
            }}
          >
            Browse the Bakery
          </p>
          <h2
            style={{
              fontFamily: "var(--font-heading, 'Playfair Display', serif)",
              fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
              color: "var(--text)",
              margin: "0 0 28px 0"
            }}
          >
            Our Full Collection
          </h2>

          {/* Filter pills */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "10px"
            }}
          >
            {filters.map(f => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                style={{
                  height: "36px",
                  padding: "0 18px",
                  borderRadius: "var(--radius-pill, 9999px)",
                  border: activeFilter === f ? "none" : "1px solid rgba(42,26,14,0.2)",
                  background: activeFilter === f ? "var(--primary)" : "transparent",
                  color: activeFilter === f ? "var(--surface)" : "var(--text)",
                  fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
                  fontSize: "0.85rem",
                  fontWeight: activeFilter === f ? 600 : 400,
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  transition: "all 0.2s ease"
                }}
                onMouseEnter={e => {
                  if (activeFilter !== f) {
                    e.currentTarget.style.background = "rgba(132,28,28,0.08)";
                  }
                }}
                onMouseLeave={e => {
                  if (activeFilter !== f) {
                    e.currentTarget.style.background = "transparent";
                  }
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
            gap: "32px"
          }}
        >
          {filteredProducts.map(p => (
            <article
              key={p.id}
              style={{
                background: "var(--surface)",
                borderRadius: "var(--radius-md, 8px)",
                overflow: "hidden",
                cursor: "pointer",
                border: "1px solid transparent",
                boxShadow: "var(--shadow-sm)",
                transition: "transform 0.3s cubic-bezier(0.4,0,0.2,1), box-shadow 0.3s ease, border-color 0.2s ease"
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = "0 8px 24px rgba(132,28,28,0.12)";
                e.currentTarget.style.borderColor = "rgba(42,26,14,0.1)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "var(--shadow-sm)";
                e.currentTarget.style.borderColor = "transparent";
              }}
              onClick={() => router.push(`/product?name=${encodeURIComponent(p.name)}&price=${p.price}&img=${encodeURIComponent(p.img)}`)}
            >
              {/* Image wrapper */}
              <div
                style={{
                  overflow: "hidden",
                  position: "relative",
                  aspectRatio: "4/5",
                  background: "#fff"
                }}
              >
                <img
                  src={p.img}
                  alt={p.name}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transition: "transform 0.4s ease",
                    display: "block"
                  }}
                  onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.04)")}
                  onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
                />
                {p.badge ? (
                  <div
                    style={{
                      position: "absolute",
                      top: "12px",
                      left: "12px",
                      background: "var(--primary)",
                      color: "var(--surface)",
                      fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
                      fontSize: "0.65rem",
                      fontWeight: 700,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      padding: "4px 10px",
                      borderRadius: "var(--radius-sm, 4px)"
                    }}
                  >
                    {p.badge}
                  </div>
                ) : null}
              </div>

              {/* Card body */}
              <div style={{ padding: "16px 20px 20px 20px" }}>
                <h3
                  style={{
                    fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
                    fontSize: "0.95rem",
                    fontWeight: 600,
                    letterSpacing: "0.04em",
                    textTransform: "uppercase",
                    color: "var(--text)",
                    margin: "0 0 6px 0",
                    lineHeight: 1.3
                  }}
                >
                  {p.name}
                </h3>
                <p
                  style={{
                    fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
                    fontSize: "0.8rem",
                    color: "var(--muted)",
                    lineHeight: 1.55,
                    margin: "0 0 12px 0",
                    overflow: "hidden",
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical" as const
                  }}
                >
                  {p.description}
                </p>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "8px",
                    marginBottom: "14px"
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
                      fontSize: "1.05rem",
                      fontWeight: 700,
                      color: "var(--accent)"
                    }}
                  >
                    ₹{p.price.toLocaleString("en-IN")}
                  </span>
                  {/* Serve count mini-spec */}
                  <span
                    style={{
                      fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
                      fontSize: "0.72rem",
                      color: "var(--muted)",
                      whiteSpace: "nowrap"
                    }}
                  >
                    {p.specs.find(s => s.label === "Serves")?.value || ""}
                  </span>
                </div>

                {/* Buttons */}
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <button
                    onClick={e => {
                      e.stopPropagation();
                      router.push(`/product?name=${encodeURIComponent(p.name)}&price=${p.price}&img=${encodeURIComponent(p.img)}`);
                    }}
                    style={{
                      width: "100%",
                      height: "44px",
                      background: "var(--bg)",
                      color: "var(--text)",
                      border: "none",
                      borderRadius: "var(--radius-sm, 4px)",
                      fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
                      fontSize: "0.85rem",
                      fontWeight: 600,
                      cursor: "pointer",
                      whiteSpace: "nowrap",
                      transition: "background 0.15s ease, transform 0.15s ease"
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.background = "#E0DED7";
                      e.currentTarget.style.transform = "scale(1.01)";
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.background = "var(--bg)";
                      e.currentTarget.style.transform = "scale(1)";
                    }}
                    onMouseDown={e => (e.currentTarget.style.transform = "scale(0.98)")}
                    onMouseUp={e => (e.currentTarget.style.transform = "scale(1.01)")}
                  >
                    View Details
                  </button>
                  <button
                    onClick={e => {
                      e.stopPropagation();
                      handleAddToCart(p);
                    }}
                    style={{
                      width: "100%",
                      height: "44px",
                      background: addedIds[p.id] ? "#5e1515" : "var(--primary)",
                      color: "var(--surface)",
                      border: "none",
                      borderRadius: "var(--radius-sm, 4px)",
                      fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
                      fontSize: "0.85rem",
                      fontWeight: 600,
                      cursor: "pointer",
                      whiteSpace: "nowrap",
                      transition: "background 0.15s ease, transform 0.15s ease"
                    }}
                    onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.01)")}
                    onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
                    onMouseDown={e => (e.currentTarget.style.transform = "scale(0.98)")}
                    onMouseUp={e => (e.currentTarget.style.transform = "scale(1.01)")}
                  >
                    {addedIds[p.id] ? "✓ Added to Bag" : "Add to Cart"}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* No results */}
        {filteredProducts.length === 0 && (
          <div
            style={{
              textAlign: "center",
              padding: "64px 24px",
              color: "var(--muted)",
              fontFamily: "var(--font-body, 'DM Sans', sans-serif)"
            }}
          >
            <p style={{ fontSize: "1.1rem" }}>No cakes found in this category yet.</p>
          </div>
        )}
      </section>

      {/* ── BENTO MOSAIC — Texture & Craft showcase ── */}
      <section
        className="reveal"
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 clamp(20px, 4vw, 48px) clamp(40px, 6vw, 80px)"
        }}
      >
        <div style={{ marginBottom: "32px" }}>
          <p
            style={{
              fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
              fontSize: "0.7rem",
              fontWeight: 600,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "var(--accent)",
              margin: "0 0 10px 0"
            }}
          >
            A Taste of Perfection
          </p>
          <h2
            style={{
              fontFamily: "var(--font-heading, 'Playfair Display', serif)",
              fontSize: "clamp(1.6rem, 3vw, 2.4rem)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
              color: "var(--text)",
              margin: 0
            }}
          >
            Crafted in Every Layer
          </h2>
        </div>

        {/* Bento grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
            gridAutoRows: "220px",
            gap: "16px"
          }}
        >
          {/* Tile 1 — large image spans 2 cols on wider screens */}
          <div
            style={{
              gridColumn: "span 1",
              overflow: "hidden",
              borderRadius: "var(--radius-md, 8px)",
              position: "relative"
            }}
            className="bento-hero"
          >
            <img
              src="/product-1.jpg"
              alt="Ruby red cake layers with cream cheese frosting — close crop"
              style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.6s ease" }}
              onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.05)")}
              onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
            />
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                padding: "16px",
                background: "linear-gradient(to top, rgba(42,26,14,0.7) 0%, transparent 100%)"
              }}
            >
              <p style={{ color: "var(--surface)", fontFamily: "var(--font-body, 'DM Sans', sans-serif)", fontSize: "0.78rem", fontWeight: 600, margin: 0, textTransform: "uppercase", letterSpacing: "0.1em" }}>Ruby Crumb Exterior</p>
            </div>
          </div>

          {/* Tile 2 — text block */}
          <div
            style={{
              background: "var(--primary)",
              borderRadius: "var(--radius-md, 8px)",
              padding: "28px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center"
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
                fontSize: "0.65rem",
                fontWeight: 600,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "var(--accent)",
                margin: "0 0 10px 0"
              }}
            >
              Our Promise
            </p>
            <h3
              style={{
                fontFamily: "var(--font-heading, 'Playfair Display', serif)",
                fontSize: "1.4rem",
                fontWeight: 700,
                lineHeight: 1.25,
                color: "var(--surface)",
                margin: "0 0 10px 0"
              }}
            >
              Baked fresh every morning
            </h3>
            <p
              style={{
                fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
                fontSize: "0.82rem",
                lineHeight: 1.65,
                color: "rgba(253,250,245,0.7)",
                margin: 0
              }}
            >
              No frozen bases. No artificial colours. Only real butter, real eggs, real cream — made for real moments.
            </p>
          </div>

          {/* Tile 3 — product image */}
          <div style={{ overflow: "hidden", borderRadius: "var(--radius-md, 8px)", position: "relative" }}>
            <img
              src="/product-2.jpg"
              alt="Triple Chocolate Fudge Layer Cake with ganache"
              style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.6s ease" }}
              onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.05)")}
              onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
            />
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                padding: "16px",
                background: "linear-gradient(to top, rgba(42,26,14,0.7) 0%, transparent 100%)"
              }}
            >
              <p style={{ color: "var(--surface)", fontFamily: "var(--font-body, 'DM Sans', sans-serif)", fontSize: "0.78rem", fontWeight: 600, margin: 0, textTransform: "uppercase", letterSpacing: "0.1em" }}>Ganache Perfection</p>
            </div>
          </div>

          {/* Tile 4 — stat tile */}
          <div
            style={{
              background: "var(--accent)",
              borderRadius: "var(--radius-md, 8px)",
              padding: "28px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center"
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-heading, 'Playfair Display', serif)",
                fontSize: "clamp(2.8rem, 5vw, 4rem)",
                fontWeight: 700,
                lineHeight: 1,
                color: "var(--text)",
                marginBottom: "8px"
              }}
            >
              4
            </div>
            <p
              style={{
                fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
                fontSize: "0.85rem",
                fontWeight: 600,
                color: "var(--text)",
                margin: "0 0 6px 0",
                textTransform: "uppercase",
                letterSpacing: "0.08em"
              }}
            >
              Signature Layers
            </p>
            <p
              style={{
                fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
                fontSize: "0.78rem",
                lineHeight: 1.55,
                color: "rgba(42,26,14,0.65)",
                margin: 0
              }}
            >
              Each layer hand-assembled with triple the filling you'd expect
            </p>
          </div>

          {/* Tile 5 — product image */}
          <div style={{ overflow: "hidden", borderRadius: "var(--radius-md, 8px)", position: "relative" }}>
            <img
              src="/product-3.jpg"
              alt="Blueberry Cheesecake with fresh fruit topping"
              style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.6s ease" }}
              onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.05)")}
              onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
            />
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                padding: "16px",
                background: "linear-gradient(to top, rgba(42,26,14,0.7) 0%, transparent 100%)"
              }}
            >
              <p style={{ color: "var(--surface)", fontFamily: "var(--font-body, 'DM Sans', sans-serif)", fontSize: "0.78rem", fontWeight: 600, margin: 0, textTransform: "uppercase", letterSpacing: "0.1em" }}>Fresh Berry Topping</p>
            </div>
          </div>

          {/* Tile 6 — product image (last) */}
          <div style={{ overflow: "hidden", borderRadius: "var(--radius-md, 8px)", position: "relative" }}>
            <img
              src="/product-4.jpg"
              alt="Salted Caramel Drip Cake with glossy drips"
              style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.6s ease" }}
              onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.05)")}
              onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
            />
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                padding: "16px",
                background: "linear-gradient(to top, rgba(42,26,14,0.7) 0%, transparent 100%)"
              }}
            >
              <p style={{ color: "var(--surface)", fontFamily: "var(--font-body, 'DM Sans', sans-serif)", fontSize: "0.78rem", fontWeight: 600, margin: 0, textTransform: "uppercase", letterSpacing: "0.1em" }}>Caramel Drip Artistry</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── ASYMMETRIC SPLIT — Craft Story ── */}
      <section
        className="reveal"
        id="our-story"
        style={{
          background: "var(--surface)",
          padding: "clamp(48px, 6vw, 80px) 0"
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "0 clamp(20px, 4vw, 48px)",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
            gap: "clamp(32px, 5vw, 64px)",
            alignItems: "center"
          }}
        >
          {/* Image side */}
          <div
            style={{
              overflow: "hidden",
              borderRadius: "var(--radius-lg, 12px)",
              aspectRatio: "4/3"
            }}
          >
            <img
              src="/product-1.jpg"
              alt="Baker's craft — close up of Red Velvet cake layers"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transition: "transform 0.7s ease"
              }}
              onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.04)")}
              onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
            />
          </div>

          {/* Text side */}
          <div>
            <p
              style={{
                fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
                fontSize: "0.7rem",
                fontWeight: 600,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "var(--accent)",
                margin: "0 0 12px 0"
              }}
            >
              Our Story, Our Craft
            </p>
            <h2
              style={{
                fontFamily: "var(--font-heading, 'Playfair Display', serif)",
                fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                lineHeight: 1.15,
                color: "var(--text)",
                margin: "0 0 20px 0"
              }}
            >
              Made with Hands,<br />Meant for the Heart
            </h2>
            <p
              style={{
                fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
                fontSize: "1rem",
                lineHeight: 1.75,
                color: "var(--muted)",
                margin: "0 0 16px 0",
                maxWidth: "480px"
              }}
            >
              Zeppoli Bakers was born in a home kitchen in Mumbai — a passion project turned celebration staple. Every cake is assembled by hand, frosted with care, and boxed with pride.
            </p>
            <p
              style={{
                fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
                fontSize: "1rem",
                lineHeight: 1.75,
                color: "var(--muted)",
                margin: "0 0 28px 0",
                maxWidth: "480px"
              }}
            >
              We use no artificial colours, no frozen bases, and absolutely no shortcuts. What you receive is the same cake we'd bake for our own family celebration.
            </p>
            {/* Promise chips */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              {["No Preservatives", "FSSAI Certified", "Made in India", "Free Delivery ₹599+"].map(badge => (
                <span
                  key={badge}
                  style={{
                    padding: "6px 14px",
                    borderRadius: "var(--radius-pill, 9999px)",
                    border: "1px solid rgba(132,28,28,0.3)",
                    background: "rgba(132,28,28,0.06)",
                    color: "var(--primary)",
                    fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    letterSpacing: "0.04em",
                    whiteSpace: "nowrap"
                  }}
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER BAND ── */}
      <section
        className="reveal"
        id="contact"
        style={{
          background: "var(--bg)",
          padding: "clamp(48px, 6vw, 80px) clamp(20px, 4vw, 48px)"
        }}
      >
        <div
          style={{
            maxWidth: "640px",
            margin: "0 auto",
            textAlign: "center"
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
              fontSize: "0.7rem",
              fontWeight: 600,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "var(--accent)",
              margin: "0 0 12px 0"
            }}
          >
            Join Our Sweet Circle
          </p>
          <h2
            style={{
              fontFamily: "var(--font-heading, 'Playfair Display', serif)",
              fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              lineHeight: 1.15,
              color: "var(--text)",
              margin: "0 0 12px 0"
            }}
          >
            Sweet news, first
          </h2>
          <p
            style={{
              fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
              fontSize: "1rem",
              lineHeight: 1.7,
              color: "var(--muted)",
              margin: "0 0 28px 0"
            }}
          >
            New flavours, seasonal specials, and exclusive offers — delivered straight to your inbox.
          </p>
          {subscribed ? (
            <div
              style={{
                padding: "16px 24px",
                background: "rgba(132,28,28,0.08)",
                borderRadius: "var(--radius-md, 8px)",
                border: "1px solid rgba(132,28,28,0.2)",
                color: "var(--primary)",
                fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
                fontSize: "1rem",
                fontWeight: 600
              }}
            >
              You're in the circle! 🎂 Thank you for joining us.
            </div>
          ) : (
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
                justifyContent: "center"
              }}
            >
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="your@email.com"
                style={{
                  height: "52px",
                  flex: "1 1 220px",
                  minWidth: "0",
                  border: "1px solid rgba(42,26,14,0.2)",
                  borderRadius: "var(--radius-sm, 4px)",
                  padding: "0 16px",
                  fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
                  fontSize: "1rem",
                  color: "var(--text)",
                  background: "var(--surface)",
                  outline: "none"
                }}
                onKeyDown={e => e.key === "Enter" && handleSubscribe()}
              />
              <button
                onClick={handleSubscribe}
                disabled={subscribing}
                style={{
                  height: "52px",
                  padding: "0 28px",
                  background: "var(--primary)",
                  color: "var(--surface)",
                  border: "none",
                  borderRadius: "var(--radius-sm, 4px)",
                  fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
                  fontSize: "0.95rem",
                  fontWeight: 600,
                  cursor: subscribing ? "wait" : "pointer",
                  whiteSpace: "nowrap",
                  transition: "transform 0.15s ease, background 0.15s ease"
                }}
                onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.02)")}
                onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
                onMouseDown={e => (e.currentTarget.style.transform = "scale(0.98)")}
                onMouseUp={e => (e.currentTarget.style.transform = "scale(1.02)")}
              >
                {subscribing ? "Joining..." : "Subscribe"}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ── CLOSING CTA BAND ── */}
      <section
        className="reveal"
        style={{
          background: "var(--primary)",
          padding: "clamp(48px, 6vw, 80px) clamp(20px, 4vw, 48px)",
          textAlign: "center"
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
            fontSize: "0.7rem",
            fontWeight: 600,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "var(--accent)",
            margin: "0 0 16px 0"
          }}
        >
          Your Celebration Deserves This
        </p>
        <h2
          style={{
            fontFamily: "var(--font-heading, 'Playfair Display', serif)",
            fontSize: "clamp(2rem, 4vw, 3.2rem)",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
            color: "var(--surface)",
            margin: "0 auto 12px",
            maxWidth: "640px"
          }}
        >
          Order before 6 PM for tomorrow's joy
        </h2>
        <p
          style={{
            fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
            fontSize: "1rem",
            lineHeight: 1.7,
            color: "rgba(253,250,245,0.65)",
            margin: "0 auto 32px",
            maxWidth: "480px"
          }}
        >
          Free delivery across the city. Every cake arrives boxed with care and baked that same morning.
        </p>
        <button
          onClick={() => document.getElementById("product-grid-top")?.scrollIntoView({ behavior: "smooth" })}
          style={{
            height: "56px",
            padding: "0 44px",
            background: "var(--accent)",
            color: "var(--text)",
            border: "none",
            borderRadius: "var(--radius-sm, 4px)",
            fontFamily: "var(--font-body, 'DM Sans', sans-serif)",
            fontSize: "1rem",
            fontWeight: 700,
            cursor: "pointer",
            transition: "transform 0.15s ease"
          }}
          onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.03)")}
          onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
          onMouseDown={e => (e.currentTarget.style.transform = "scale(0.97)")}
          onMouseUp={e => (e.currentTarget.style.transform = "scale(1.03)")}
        >
          Shop Now
        </button>
      </section>

      <Footer />
    </div>
  );
}