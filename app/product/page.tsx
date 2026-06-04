"use client";
export const dynamic = 'force-dynamic';

import { useState, useEffect, Suspense } from "react";
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";
import { useCart } from "../../components/CartContext";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const allProducts = [
  {
    id: 1,
    img: "/product-1.jpg",
    name: "Classic Red Velvet Layer Cake",
    description: "Multi-layered Red Velvet cake with creamy off-white frosting and vibrant red crumbs.",
    price: 499,
    specs: [
      { label: "Layers", value: "3-layer" },
      { label: "Frosting", value: "Cream cheese buttercream" },
      { label: "Serves", value: "10–12 portions" },
      { label: "Size", value: "9-inch round" },
      { label: "Storage", value: "Refrigerate, consume within 3 days" },
    ],
  },
  {
    id: 2,
    img: "/product-2.jpg",
    name: "Triple Chocolate Fudge Layer Cake",
    description: "Indulge in our decadent single-tier chocolate fudge cake, adorned with elegant frosting swirls.",
    price: 199,
    specs: [
      { label: "Layers", value: "3-layer" },
      { label: "Frosting", value: "Chocolate ganache buttercream" },
      { label: "Topping", value: "Chocolate shavings & rosette piping" },
      { label: "Serves", value: "10–12 portions" },
      { label: "Storage", value: "Refrigerate, consume within 3 days" },
    ],
  },
  {
    id: 3,
    img: "/product-3.jpg",
    name: "Blueberry Cheesecake",
    description: "Decadent blueberry cheesecake with a creamy interior and rich, glistening fruit topping.",
    price: 299,
    specs: [
      { label: "Base", value: "Digestive biscuit crust" },
      { label: "Filling", value: "Cream cheese" },
      { label: "Topping", value: "Blueberry compote & fresh blueberries" },
      { label: "Serves", value: "8–10 portions" },
      { label: "Storage", value: "Refrigerate, consume within 2 days" },
    ],
  },
  {
    id: 4,
    img: "/product-4.jpg",
    name: "Salted Caramel Drip Cake",
    description: "Indulge in our exquisite caramel layer cake, artfully decorated with glossy drips and crunchy nuts.",
    price: 399,
    specs: [
      { label: "Layers", value: "3-layer" },
      { label: "Frosting", value: "Caramel Swiss meringue buttercream" },
      { label: "Topping", value: "Caramel drip, fudge pieces & crushed nuts" },
      { label: "Serves", value: "10–12 portions" },
      { label: "Storage", value: "Refrigerate, consume within 3 days" },
    ],
  },
];

const sizeVariants = [
  { label: "6-inch", multiplier: 0.8 },
  { label: "8-inch", multiplier: 1.0 },
  { label: "10-inch", multiplier: 1.3 },
];

const reviews = [
  {
    name: "Nandini Venkataraman",
    city: "Chennai",
    stars: 5,
    date: "12 Jan 2025",
    text: "The red velvet is absolutely stunning — moist layers, generous cream cheese frosting, and those ruby crumbs on the outside make it look like it came straight from a patisserie. Ordered for my daughter's birthday and she was speechless.",
  },
  {
    name: "Raunak Bose",
    city: "Kolkata",
    stars: 4,
    date: "3 Feb 2025",
    text: "Arrived perfectly chilled and the packaging was beautiful. The frosting is rich but not overwhelmingly sweet. Slightly wish the slice was a little larger for the price, but the quality is undeniable.",
  },
  {
    name: "Meghna Iyer",
    city: "Bengaluru",
    stars: 5,
    date: "19 Feb 2025",
    text: "I've tried red velvet from at least six different bakeries in the city — this one wins. Four distinct layers, cream cheese that's genuinely tangy, and the crumb coat is perfection. Will order again.",
  },
  {
    name: "Tariq Ansari",
    city: "Hyderabad",
    stars: 4,
    date: "28 Mar 2025",
    text: "Gifted this to a colleague and the entire office was impressed. Rich colour, great texture. Delivery was on time and the box kept the cake intact. Four stars only because I'd love a slightly bigger size option.",
  },
];

function StarRating({ count }: { count: number }) {
const products = [
  { id: 1, img: "/product-1.jpg", name: "Classic Red Velvet Layer Cake", description: "Multi-layered Red Velvet cake with creamy off-white frosting and vibrant red crumbs.", price: 499, badge: "NEW" },
  { id: 2, img: "/product-2.jpg", name: "Triple Chocolate Fudge Layer Cake", description: "Indulge in our decadent single-tier chocolate fudge cake, adorned with elegant frosting", price: 199, badge: "" },
  { id: 3, img: "/product-3.jpg", name: "Blueberry Cheesecake", description: "Decadent blueberry cheesecake with a creamy interior and rich, glistening fruit topping.", price: 299, badge: "" },
  { id: 4, img: "/product-4.jpg", name: "Salted Caramel Drip Cake", description: "Indulge in our exquisite caramel layer cake, artfully decorated with glossy drips and", price: 399, badge: "" }
];
  return (
    <span style={{ display: "inline-flex", gap: "2px", alignItems: "center" }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill={i <= count ? "var(--accent)" : "none"} stroke={i <= count ? "var(--accent)" : "var(--muted)"} strokeWidth="1.5">
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
        </svg>
      ))}
    </span>
  );
}

function ProductContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { addItem } = useCart() ?? { addItem: () => {} };

  const paramImg = searchParams.get("img") ? decodeURIComponent(searchParams.get("img")!) : null;
  const paramName = searchParams.get("name") ? decodeURIComponent(searchParams.get("name")!) : null;
  const paramPrice = searchParams.get("price") ? Number(searchParams.get("price")) : null;

  const displayImg = paramImg ?? "/product-1.jpg";
  const displayName = paramName ?? "Classic Red Velvet Layer Cake";
  const basePrice = paramPrice ?? 499;

  const matchedProduct = allProducts.find((p) => p.name === displayName) ?? allProducts[0];
  const relatedProducts = allProducts.filter((p) => p.name !== displayName);

  const [selectedSize, setSelectedSize] = useState(1);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const computedPrice = Math.round(basePrice * sizeVariants[selectedSize].multiplier);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    const styleEl = document.createElement("style");
    styleEl.textContent = `
      .reveal {}
      .will-reveal { opacity: 0; transform: translateY(28px); transition: opacity 0.65s cubic-bezier(0.2,0.8,0.2,1), transform 0.65s cubic-bezier(0.2,0.8,0.2,1); }
      .will-reveal.visible { opacity: 1; transform: translateY(0); }
      .visible { opacity: 1; transform: none; }
      .pdp-img:hover { cursor: zoom-in; }
      .spec-row:not(:last-child) { border-bottom: 1px solid rgba(42,26,14,0.08); }
      @keyframes fadeIn { from { opacity:0; transform:scale(0.97); } to { opacity:1; transform:scale(1); } }
      .lightbox-inner { animation: fadeIn 0.22s ease; }
      ::-webkit-scrollbar { display: none; }
    `;
    document.head.appendChild(styleEl);
    return () => { document.head.removeChild(styleEl); };
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const vp = window.innerHeight;
    els.forEach((el) => {
      if (el.getBoundingClientRect().top > vp) {
        el.classList.add("will-reveal");
      } else {
        el.classList.add("visible");
      }
    });
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.remove("will-reveal");
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  function handleAddToCart() {
    addItem({
      id: String(matchedProduct.id),
      name: displayName,
      price: computedPrice,
      quantity,
      image: displayImg,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  function handleBuyNow() {
    addItem({
      id: String(matchedProduct.id),
      name: displayName,
      price: computedPrice,
      quantity,
      image: displayImg,
    });
    router.push("/checkout");
  }

  const avgRating = (reviews.reduce((s, r) => s + r.stars, 0) / reviews.length).toFixed(1);

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh", fontFamily: "var(--font-body)" }}>
      <Navbar />

      {/* ── BREADCRUMB ── */}
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "16px 24px 0",
          display: "flex",
          alignItems: "center",
          gap: "8px",
          fontSize: "0.8rem",
          color: "var(--muted)",
          fontFamily: "var(--font-body)",
        }}
      >
        <button
          onClick={() => router.push("/")}
          style={{ background: "none", border: "none", cursor: "pointer", color: "var(--muted)", fontSize: "0.8rem", padding: 0 }}
        >
          Home
        </button>
        <span style={{ opacity: 0.5 }}>/</span>
        <button
          onClick={() => router.push("/shop")}
          style={{ background: "none", border: "none", cursor: "pointer", color: "var(--muted)", fontSize: "0.8rem", padding: 0 }}
        >
          Shop
        </button>
        <span style={{ opacity: 0.5 }}>/</span>
        <span
          style={{
            color: "var(--text)",
            fontWeight: 500,
            maxWidth: "200px",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {displayName}
        </span>
      </div>

      {/* ── MAIN TWO-COLUMN LAYOUT ── */}
      <main
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: isMobile ? "24px 16px 120px" : "40px 24px 80px",
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "55fr 45fr",
          gap: isMobile ? "32px" : "64px",
          alignItems: "start",
        }}
      >
        {/* LEFT — PRODUCT IMAGE */}
        <div style={{ position: isMobile ? "relative" : "sticky", top: isMobile ? "auto" : "96px" }}>
          {/* Main Image */}
          <div
            style={{
              overflow: "hidden",
              borderRadius: "var(--radius-lg)",
              background: "var(--surface)",
              boxShadow: "var(--shadow-md)",
              position: "relative",
            }}
          >
            <img
              src={displayImg}
              alt={displayName}
              className="pdp-img"
              onClick={() => setLightboxOpen(true)}
              style={{
                width: "100%",
                aspectRatio: "4/5",
                objectFit: "cover",
                display: "block",
                transition: "transform 0.6s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            />
            {/* Badge */}
            <div
              style={{
                position: "absolute",
                top: "16px",
                left: "16px",
                background: "var(--primary)",
                color: "#fff",
                fontSize: "0.7rem",
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                padding: "5px 12px",
                borderRadius: "var(--radius-pill)",
                fontFamily: "var(--font-body)",
              }}
            >
              Signature
            </div>
          </div>

          {/* Zoom hint */}
          <p
            style={{
              marginTop: "10px",
              fontSize: "0.75rem",
              color: "var(--muted)",
              textAlign: "center",
              fontFamily: "var(--font-body)",
              display: isMobile ? "none" : "block",
            }}
          >
            Click image to zoom
          </p>

          {/* Trust row below image */}
          <div
            style={{
              marginTop: "20px",
              display: "flex",
              flexWrap: "wrap",
              gap: "12px",
              justifyContent: "center",
            }}
          >
            {[
              { icon: "🍰", label: "Baked Fresh Daily" },
              { icon: "🌿", label: "No Preservatives" },
              { icon: "🚚", label: "Free delivery ₹499+" },
            ].map((t) => (
              <div
                key={t.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  background: "var(--surface)",
                  border: "1px solid rgba(42,26,14,0.1)",
                  borderRadius: "var(--radius-pill)",
                  padding: "6px 14px",
                  fontSize: "0.75rem",
                  color: "var(--muted)",
                  fontFamily: "var(--font-body)",
                  whiteSpace: "nowrap",
                }}
              >
                <span style={{ fontSize: "0.85rem" }}>{t.icon}</span>
                {t.label}
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — INFO PANEL */}
        <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
          {/* Category eyebrow */}
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.7rem",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.18em",
              color: "var(--accent)",
              margin: 0,
            }}
          >
            Signature Creation
          </p>

          {/* Product name */}
          <h1
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
              color: "var(--text)",
              margin: 0,
            }}
          >
            {displayName}
          </h1>

          {/* Rating + reviews */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <StarRating count={5} />
            <span style={{ fontSize: "0.85rem", color: "var(--muted)", fontFamily: "var(--font-body)" }}>
              {avgRating} · {reviews.length} reviews
            </span>
          </div>

          {/* Description */}
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "1rem",
              lineHeight: 1.7,
              color: "var(--muted)",
              margin: 0,
            }}
          >
            {matchedProduct.description}
          </p>

          {/* Price */}
          <div style={{ display: "flex", alignItems: "baseline", gap: "8px" }}>
            <span
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
                fontWeight: 700,
                color: "var(--primary)",
                letterSpacing: "-0.01em",
              }}
            >
              ₹{computedPrice.toLocaleString("en-IN")}
            </span>
            <span
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.85rem",
                color: "var(--muted)",
              }}
            >
              incl. all taxes
            </span>
          </div>

          {/* Size variants */}
          <div>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.8rem",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                color: "var(--text)",
                marginBottom: "12px",
              }}
            >
              Size
            </p>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              {sizeVariants.map((sv, i) => (
                <button
                  key={sv.label}
                  onClick={() => setSelectedSize(i)}
                  style={{
                    height: "40px",
                    minWidth: "72px",
                    padding: "0 16px",
                    borderRadius: "var(--radius-pill)",
                    border: selectedSize === i ? "1.5px solid var(--primary)" : "1px solid rgba(42,26,14,0.2)",
                    background: selectedSize === i ? "var(--primary)" : "var(--surface)",
                    color: selectedSize === i ? "#fff" : "var(--text)",
                    fontFamily: "var(--font-body)",
                    fontSize: "0.875rem",
                    fontWeight: 600,
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    whiteSpace: "nowrap",
                  }}
                >
                  {sv.label}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.8rem",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                color: "var(--text)",
                marginBottom: "12px",
              }}
            >
              Quantity
            </p>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                border: "1px solid rgba(42,26,14,0.2)",
                borderRadius: "var(--radius-md)",
                overflow: "hidden",
                background: "var(--surface)",
              }}
            >
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                style={{
                  width: "44px",
                  height: "48px",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "1.2rem",
                  fontWeight: 600,
                  color: "var(--text)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(42,26,14,0.06)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "none")}
              >
                −
              </button>
              <span
                style={{
                  width: "44px",
                  textAlign: "center",
                  fontFamily: "var(--font-body)",
                  fontSize: "1rem",
                  fontWeight: 600,
                  color: "var(--text)",
                  borderLeft: "1px solid rgba(42,26,14,0.1)",
                  borderRight: "1px solid rgba(42,26,14,0.1)",
                  lineHeight: "48px",
                }}
              >
                {quantity}
              </span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                style={{
                  width: "44px",
                  height: "48px",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "1.2rem",
                  fontWeight: 600,
                  color: "var(--text)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(42,26,14,0.06)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "none")}
              >
                +
              </button>
            </div>
          </div>

          {/* CTA buttons — hidden on mobile (sticky bar handles it) */}
          {!isMobile && (
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "360px" }}>
              <button
                onClick={handleAddToCart}
                style={{
                  height: "56px",
                  width: "100%",
                  background: added ? "var(--primary)" : "var(--accent)",
                  color: "#fff",
                  border: "none",
                  borderRadius: "var(--radius-md)",
                  fontFamily: "var(--font-body)",
                  fontSize: "1rem",
                  fontWeight: 700,
                  cursor: "pointer",
                  letterSpacing: "0.03em",
                  transition: "transform 0.15s ease, background 0.2s ease",
                  boxShadow: "var(--shadow-sm)",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
                onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
              >
                {added ? "✓ Added to Bag" : "Add to Cart"}
              </button>
              <button
                onClick={handleBuyNow}
                style={{
                  height: "56px",
                  width: "100%",
                  background: "var(--primary)",
                  color: "#fff",
                  border: "none",
                  borderRadius: "var(--radius-md)",
                  fontFamily: "var(--font-body)",
                  fontSize: "1rem",
                  fontWeight: 700,
                  cursor: "pointer",
                  letterSpacing: "0.03em",
                  transition: "transform 0.15s ease",
                  boxShadow: "var(--shadow-sm)",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
                onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
              >
                Buy Now
              </button>
            </div>
          )}

          {/* Divider */}
          <div style={{ height: "1px", background: "rgba(42,26,14,0.1)" }} />

          {/* Specs grid */}
          {matchedProduct.specs && matchedProduct.specs.length > 0 && (
            <div>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.12em",
                  color: "var(--text)",
                  marginBottom: "16px",
                }}
              >
                Product Details
              </p>
              <div style={{ display: "flex", flexDirection: "column" }}>
                {matchedProduct.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="spec-row"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1.2fr",
                      gap: "12px",
                      padding: "12px 0",
                      alignItems: "start",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "0.85rem",
                        color: "var(--muted)",
                        fontWeight: 500,
                      }}
                    >
                      {spec.label}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "0.85rem",
                        color: "var(--text)",
                        fontWeight: 600,
                      }}
                    >
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Divider */}
          <div style={{ height: "1px", background: "rgba(42,26,14,0.1)" }} />

          {/* Delivery info */}
          <div
            style={{
              background: "var(--surface)",
              border: "1px solid rgba(42,26,14,0.1)",
              borderRadius: "var(--radius-md)",
              padding: "20px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            {[
              {
                icon: (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                ),
                text: "Order by 6PM for same-day delivery",
              },
              {
                icon: (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                ),
                text: "Freshly baked & hygienically packed",
              },
              {
                icon: (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="1" y="3" width="15" height="13" rx="2" />
                    <path d="M16 8h4l3 5v3h-7V8z" />
                    <circle cx="5.5" cy="18.5" r="2.5" />
                    <circle cx="18.5" cy="18.5" r="2.5" />
                  </svg>
                ),
                text: "Free delivery on orders above ₹499",
              },
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                <span style={{ flexShrink: 0, marginTop: "1px" }}>{item.icon}</span>
                <span style={{ fontFamily: "var(--font-body)", fontSize: "0.875rem", color: "var(--muted)", lineHeight: 1.5 }}>
                  {item.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* ── LAYERS OF LOVE — EDITORIAL OFFSET SECTION ── */}
      <section
        className="reveal"
        style={{
          background: "var(--surface)",
          padding: "80px 24px",
          overflow: "hidden",
          position: "relative",
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
            gap: isMobile ? "40px" : "80px",
            alignItems: "center",
          }}
        >
          {/* Large faint numeral + heading */}
          <div style={{ position: "relative" }}>
            <span
              style={{
                position: "absolute",
                top: isMobile ? "-20px" : "-40px",
                left: "-16px",
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(8rem, 20vw, 14rem)",
                fontWeight: 900,
                color: "var(--primary)",
                opacity: 0.06,
                lineHeight: 1,
                pointerEvents: "none",
                userSelect: "none",
              }}
            >
              4
            </span>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.7rem",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.18em",
                color: "var(--accent)",
                marginBottom: "16px",
                position: "relative",
              }}
            >
              The Architecture
            </p>
            <h2
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(2rem, 4vw, 3rem)",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                lineHeight: 1.1,
                color: "var(--text)",
                marginBottom: "32px",
                position: "relative",
              }}
            >
              Layers of Love
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "0", position: "relative" }}>
              {[
                { num: "01", label: "Velvet Sponge", desc: "Moist, fine-crumb red velvet baked with premium Dutch cocoa" },
                { num: "02", label: "Cream Cheese Frosting", desc: "Tangy, velvety cream cheese buttercream — never too sweet" },
                { num: "03", label: "Velvet Sponge", desc: "A second layer of that signature ruby crumb, equally tender" },
                { num: "04", label: "Ruby Crumb Coat", desc: "Generous ruby crumbs pressed into every inch of the outer frosting" },
              ].map((layer, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    gap: "20px",
                    padding: "16px 0",
                    borderBottom: i < 3 ? "1px solid rgba(42,26,14,0.08)" : "none",
                    alignItems: "flex-start",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontSize: "0.7rem",
                      fontWeight: 700,
                      color: "var(--primary)",
                      letterSpacing: "0.05em",
                      flexShrink: 0,
                      paddingTop: "3px",
                    }}
                  >
                    {layer.num}
                  </span>
                  <div>
                    <p
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "0.9rem",
                        fontWeight: 700,
                        color: "var(--text)",
                        margin: "0 0 4px",
                      }}
                    >
                      {layer.label}
                    </p>
                    <p
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "0.83rem",
                        color: "var(--muted)",
                        margin: 0,
                        lineHeight: 1.55,
                      }}
                    >
                      {layer.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div
            style={{
              overflow: "hidden",
              borderRadius: "var(--radius-lg)",
              boxShadow: "var(--shadow-md)",
            }}
          >
            <img
              src={displayImg}
              alt={`${displayName} layers cross-section`}
              style={{
                width: "100%",
                aspectRatio: "3/4",
                objectFit: "cover",
                display: "block",
                transition: "transform 0.6s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            />
          </div>
        </div>
      </section>

      {/* ── REVIEWS ── */}
      <section
        className="reveal"
        style={{
          background: "var(--bg)",
          padding: "80px 24px",
        }}
      >
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ marginBottom: "48px", textAlign: "center" }}>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.7rem",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.18em",
                color: "var(--accent)",
                marginBottom: "12px",
              }}
            >
              Customer Reviews
            </p>
            <h2
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: "var(--text)",
                lineHeight: 1.1,
              }}
            >
              What Our Guests Say
            </h2>
            <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "10px", marginTop: "16px" }}>
              <StarRating count={5} />
              <span style={{ fontFamily: "var(--font-body)", fontSize: "0.9rem", color: "var(--muted)" }}>
                {avgRating} average · {reviews.length} reviews
              </span>
            </div>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "24px",
            }}
          >
            {reviews.map((r, i) => (
              <div
                key={i}
                style={{
                  background: "var(--surface)",
                  borderRadius: "var(--radius-md)",
                  padding: "24px",
                  boxShadow: "var(--shadow-sm)",
                  border: "1px solid rgba(42,26,14,0.07)",
                  transition: "transform 0.3s cubic-bezier(0.4,0,0.2,1), box-shadow 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = "var(--shadow-md)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "var(--shadow-sm)";
                }}
              >
                {/* Top row */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "14px" }}>
                  <div>
                    <p style={{ fontFamily: "var(--font-body)", fontSize: "0.9rem", fontWeight: 700, color: "var(--text)", margin: "0 0 2px" }}>
                      {r.name}
                    </p>
                    <p style={{ fontFamily: "var(--font-body)", fontSize: "0.75rem", color: "var(--muted)", margin: 0 }}>
                      {r.city} · {r.date}
                    </p>
                  </div>
                  <StarRating count={r.stars} />
                </div>
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.875rem",
                    lineHeight: 1.65,
                    color: "var(--muted)",
                    margin: 0,
                    fontStyle: "italic",
                  }}
                >
                  "{r.text}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── YOU MIGHT ALSO LIKE — HORIZONTAL RAIL ── */}
      <section
        className="reveal"
        style={{
          background: "var(--primary)",
          padding: "72px 0",
        }}
      >
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "36px", flexWrap: "wrap", gap: "16px" }}>
            <div>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.7rem",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.18em",
                  color: "var(--accent)",
                  marginBottom: "8px",
                }}
              >
                More from the Bakery
              </p>
              <h2
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "clamp(1.5rem, 3vw, 2.2rem)",
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                  color: "#fff",
                  lineHeight: 1.1,
                  margin: 0,
                }}
              >
                You Might Also Like
              </h2>
            </div>
            <button
              onClick={() => router.push("/shop")}
              style={{
                background: "transparent",
                border: "1.5px solid rgba(255,255,255,0.35)",
                color: "#fff",
                fontFamily: "var(--font-body)",
                fontSize: "0.85rem",
                fontWeight: 600,
                padding: "10px 22px",
                borderRadius: "var(--radius-pill)",
                cursor: "pointer",
                letterSpacing: "0.04em",
                transition: "transform 0.15s ease",
                whiteSpace: "nowrap",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              View All
            </button>
          </div>
        </div>

        {/* Rail */}
        <div
          style={{
            display: "flex",
            gap: "20px",
            overflowX: "auto",
            scrollSnapType: "x mandatory",
            paddingLeft: "24px",
            paddingRight: "24px",
            paddingBottom: "8px",
            msOverflowStyle: "none",
            scrollbarWidth: "none",
          }}
        >
          {relatedProducts.map((p) => (
            <article
              key={p.id}
              onClick={() =>
                router.push(
                  `/product?name=${encodeURIComponent(p.name)}&price=${p.price}&img=${encodeURIComponent(p.img)}`
                )
              }
              style={{
                flex: "0 0 auto",
                width: isMobile ? "calc(78vw - 20px)" : "280px",
                scrollSnapAlign: "start",
                background: "var(--surface)",
                borderRadius: "var(--radius-md)",
                overflow: "hidden",
                cursor: "pointer",
                boxShadow: "var(--shadow-sm)",
                transition: "transform 0.3s cubic-bezier(0.4,0,0.2,1), box-shadow 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = "var(--shadow-lg)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "var(--shadow-sm)";
              }}
            >
              <div style={{ overflow: "hidden", background: "#fff" }}>
                <img
                  src={p.img}
                  alt={p.name}
                  style={{
                    width: "100%",
                    aspectRatio: "1/1",
                    objectFit: "cover",
                    display: "block",
                    transition: "transform 0.5s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                />
              </div>
              <div style={{ padding: "16px" }}>
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.875rem",
                    fontWeight: 600,
                    color: "var(--text)",
                    margin: "0 0 4px",
                    lineHeight: 1.3,
                  }}
                >
                  {p.name}
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.85rem",
                    color: "var(--muted)",
                    margin: "0 0 12px",
                  }}
                >
                  ₹{p.price.toLocaleString("en-IN")}
                </p>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    router.push(`/product?name=${encodeURIComponent(p.name)}&price=${p.price}&img=${encodeURIComponent(p.img)}`);
                  }}
                  style={{
                    width: "100%",
                    height: "36px",
                    background: "var(--primary)",
                    color: "#fff",
                    border: "none",
                    borderRadius: "var(--radius-sm)",
                    fontFamily: "var(--font-body)",
                    fontSize: "0.78rem",
                    fontWeight: 700,
                    cursor: "pointer",
                    letterSpacing: "0.04em",
                    whiteSpace: "nowrap",
                    transition: "transform 0.15s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                >
                  View Details
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── CLOSING CTA BAND ── */}
      <section
        className="reveal"
        style={{
          background: "var(--surface)",
          padding: "80px 24px",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: "640px", margin: "0 auto" }}>
          <div
            style={{
              width: "48px",
              height: "2px",
              background: "var(--accent)",
              margin: "0 auto 28px",
            }}
          />
          <h2
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(1.6rem, 3.5vw, 2.6rem)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: "var(--text)",
              lineHeight: 1.15,
              marginBottom: "16px",
            }}
          >
            Your Celebration Deserves This
          </h2>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "1rem",
              color: "var(--muted)",
              lineHeight: 1.7,
              marginBottom: "36px",
            }}
          >
            Every slice tells a story. Make yours memorable with Zeppoli Bakers.
          </p>
          <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
            <button
              onClick={handleBuyNow}
              style={{
                height: "52px",
                padding: "0 36px",
                background: "var(--primary)",
                color: "#fff",
                border: "none",
                borderRadius: "var(--radius-md)",
                fontFamily: "var(--font-body)",
                fontSize: "0.95rem",
                fontWeight: 700,
                cursor: "pointer",
                letterSpacing: "0.03em",
                transition: "transform 0.15s ease",
                boxShadow: "var(--shadow-sm)",
                whiteSpace: "nowrap",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              Order Now
            </button>
            <button
              onClick={() => router.push("/shop")}
              style={{
                height: "52px",
                padding: "0 36px",
                background: "transparent",
                color: "var(--primary)",
                border: "1.5px solid var(--primary)",
                borderRadius: "var(--radius-md)",
                fontFamily: "var(--font-body)",
                fontSize: "0.95rem",
                fontWeight: 700,
                cursor: "pointer",
                letterSpacing: "0.03em",
                transition: "transform 0.15s ease",
                whiteSpace: "nowrap",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              Continue Shopping
            </button>
          </div>
          <div
            style={{
              width: "48px",
              height: "2px",
              background: "var(--accent)",
              margin: "28px auto 0",
            }}
          />
        </div>
      </section>

      <Footer />

      {/* ── STICKY MOBILE BOTTOM BAR ── */}
      {isMobile && (
        <div
          style={{
            position: "fixed",
            bottom: 0,
            left: 0,
            right: 0,
            background: "var(--surface)",
            borderTop: "1px solid rgba(42,26,14,0.12)",
            padding: "12px 16px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            zIndex: 50,
            gap: "12px",
          }}
        >
          <div>
            <p style={{ fontFamily: "var(--font-heading)", fontSize: "1.3rem", fontWeight: 700, color: "var(--primary)", margin: 0, letterSpacing: "-0.01em" }}>
              ₹{computedPrice.toLocaleString("en-IN")}
            </p>
            <p style={{ fontFamily: "var(--font-body)", fontSize: "0.7rem", color: "var(--muted)", margin: 0 }}>
              {sizeVariants[selectedSize].label} · Qty {quantity}
            </p>
          </div>
          <div style={{ display: "flex", gap: "10px", flex: 1, justifyContent: "flex-end" }}>
            <button
              onClick={handleAddToCart}
              style={{
                height: "48px",
                padding: "0 18px",
                background: added ? "var(--primary)" : "var(--accent)",
                color: "#fff",
                border: "none",
                borderRadius: "var(--radius-md)",
                fontFamily: "var(--font-body)",
                fontSize: "0.85rem",
                fontWeight: 700,
                cursor: "pointer",
                transition: "background 0.2s ease",
                whiteSpace: "nowrap",
              }}
            >
              {added ? "✓ Added" : "Add to Cart"}
            </button>
            <button
              onClick={handleBuyNow}
              style={{
                height: "48px",
                padding: "0 18px",
                background: "var(--primary)",
                color: "#fff",
                border: "none",
                borderRadius: "var(--radius-md)",
                fontFamily: "var(--font-body)",
                fontSize: "0.85rem",
                fontWeight: 700,
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              Buy Now
            </button>
          </div>
        </div>
      )}

      {/* ── LIGHTBOX ── */}
      {lightboxOpen && (
        <div
          onClick={() => setLightboxOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.85)",
            zIndex: 200,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px",
          }}
        >
          <div
            className="lightbox-inner"
            onClick={(e) => e.stopPropagation()}
            style={{
              position: "relative",
              maxWidth: "800px",
              width: "100%",
            }}
          >
            <button
              onClick={() => setLightboxOpen(false)}
              style={{
                position: "absolute",
                top: "-44px",
                right: "0",
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#fff",
                fontSize: "1.5rem",
                lineHeight: 1,
                padding: "8px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <img
              src={displayImg}
              alt={displayName}
              style={{
                width: "100%",
                maxHeight: "85vh",
                objectFit: "contain",
                borderRadius: "var(--radius-md)",
                display: "block",
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProductPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: "100vh", background: "var(--bg)" }} />}>
      <ProductContent />
    </Suspense>
  );
}