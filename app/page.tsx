"use client";
export const dynamic = "force-dynamic";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "../components/CartContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const products = [
  { id: 1, img: "/product-1.jpg", name: "Classic Red Velvet Layer Cake", description: "Multi-layered Red Velvet cake with creamy off-white frosting and vibrant red crumbs.", price: 499, badge: "NEW" },
  { id: 2, img: "/product-2.jpg", name: "Triple Chocolate Fudge Layer Cake", description: "Indulge in our decadent single-tier chocolate fudge cake, adorned with elegant frosting", price: 199, badge: "" },
  { id: 3, img: "/product-3.jpg", name: "Blueberry Cheesecake", description: "Decadent blueberry cheesecake with a creamy interior and rich, glistening fruit topping.", price: 299, badge: "" },
  { id: 4, img: "/product-4.jpg", name: "Salted Caramel Drip Cake", description: "Indulge in our exquisite caramel layer cake, artfully decorated with glossy drips and", price: 399, badge: "" }
];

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

export default function HomePage() {
  const router = useRouter();
  const { addItem } = useCart();
  const [addedIds, setAddedIds] = useState<Record<number, boolean>>({});
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [subscribing, setSubscribing] = useState(false);

  useEffect(() => {
    // Inject keyframes for marquee animation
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
      .marquee-track:hover {
        animation-play-state: paused;
      }
      .reveal { }
      .will-reveal { opacity: 0; transform: translateY(28px); transition: opacity 0.65s cubic-bezier(0.2,0.8,0.2,1), transform 0.65s cubic-bezier(0.2,0.8,0.2,1); }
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
    addItem({ id: String(p.id), name: p.name, price: p.price, quantity: 1, image: p.img });
    setAddedIds(prev => ({ ...prev, [p.id]: true }));
    setTimeout(() => setAddedIds(prev => ({ ...prev, [p.id]: false })), 1500);
  }

  async function handleSubscribe() {
    if (!email) return;
    setSubscribing(true);
    try {
      await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setSubscribed(true);
      setEmail("");
    } catch {
      setSubscribed(true);
    }
    setSubscribing(false);
  }

  const tickerFull = [...tickerItems, ...tickerItems];

  return (
    <div style={{ background: "var(--bg)", color: "var(--text)", fontFamily: "var(--font-body)", overflowX: "hidden" }}>
      <Navbar />

      {/* ── HERO: Asymmetric split ── */}
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
          minHeight: "92vh",
          background: "var(--surface)",
        }}
      >
        {/* Left: cake macro */}
        <div
          style={{
            position: "relative",
            minHeight: "60vw",
            maxHeight: "100vh",
            overflow: "hidden",
            background: "var(--surface)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <img
            src="/product-1.jpg"
            alt="Classic Red Velvet Layer Cake — four ruby layers with cream cheese frosting, slice removed"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center",
              display: "block",
              minHeight: "420px",
              maxHeight: "100vh",
            }}
          />
          {/* Subtle warm scrim at bottom for text legibility if needed */}
          <div
            style={{
              position: "absolute",
              bottom: 0, left: 0, right: 0,
              height: "30%",
              background: "linear-gradient(to top, rgba(243,239,233,0.45) 0%, transparent 100%)",
              pointerEvents: "none",
            }}
          />
          {/* Trust strip — bottom of image col */}
          <div
            style={{
              position: "absolute",
              bottom: "24px",
              left: "24px",
              display: "flex",
              gap: "20px",
              flexWrap: "wrap",
              alignItems: "center",
            }}
          >
            <span style={{
              background: "var(--surface)",
              borderRadius: "var(--radius-pill)",
              padding: "6px 14px",
              fontSize: "0.78rem",
              fontWeight: 600,
              color: "var(--primary)",
              border: "1px solid rgba(132,28,28,0.15)",
              whiteSpace: "nowrap",
            }}>
              ★★★★★ &nbsp;4.9 · 1,200+ orders
            </span>
            <span style={{
              background: "var(--surface)",
              borderRadius: "var(--radius-pill)",
              padding: "6px 14px",
              fontSize: "0.78rem",
              fontWeight: 600,
              color: "var(--muted)",
              border: "1px solid rgba(132,28,28,0.10)",
              whiteSpace: "nowrap",
            }}>
              Free delivery above ₹699
            </span>
          </div>
        </div>

        {/* Right: maroon brand rail */}
        <div
          style={{
            background: "var(--primary)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "clamp(40px, 6vw, 80px) clamp(28px, 4vw, 60px)",
            minHeight: "380px",
          }}
        >
          <p style={{
            fontSize: "0.72rem",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            fontWeight: 700,
            color: "var(--accent)",
            marginBottom: "20px",
            fontFamily: "var(--font-body)",
          }}>
            Handcrafted in India
          </p>
          <h1
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(2.6rem, 5.5vw, 5rem)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              lineHeight: 1.08,
              color: "var(--surface)",
              marginBottom: "20px",
            }}
          >
            Indulgence,<br />Layer by<br />Layer.
          </h1>
          <p style={{
            fontSize: "1rem",
            lineHeight: 1.7,
            color: "rgba(253,250,245,0.72)",
            marginBottom: "32px",
            maxWidth: "340px",
            fontFamily: "var(--font-body)",
          }}>
            Every cake tells a story of craft and care — baked fresh each morning, delivered to your celebration.
          </p>

          {/* Price + CTA */}
          <p style={{
            fontFamily: "var(--font-body)",
            fontSize: "1rem",
            color: "rgba(253,250,245,0.6)",
            marginBottom: "6px",
          }}>
            Starting from
          </p>
          <p style={{
            fontFamily: "var(--font-heading)",
            fontSize: "2rem",
            fontWeight: 700,
            color: "var(--accent)",
            marginBottom: "28px",
            letterSpacing: "-0.01em",
          }}>
            ₹{(199).toLocaleString("en-IN")}
          </p>

          <button
            onClick={() => router.push("/shop")}
            onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.02)")}
            onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
            onMouseDown={e => (e.currentTarget.style.transform = "scale(0.98)")}
            onMouseUp={e => (e.currentTarget.style.transform = "scale(1.02)")}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              height: "56px",
              padding: "0 40px",
              background: "var(--accent)",
              color: "var(--text)",
              fontFamily: "var(--font-body)",
              fontSize: "1rem",
              fontWeight: 700,
              letterSpacing: "0.04em",
              borderRadius: "var(--radius-md)",
              border: "none",
              cursor: "pointer",
              transition: "transform 0.15s ease",
              alignSelf: "flex-start",
              whiteSpace: "nowrap",
              boxShadow: "var(--shadow-sm)",
            }}
          >
            Shop Now
          </button>
          <p style={{
            marginTop: "14px",
            fontSize: "0.8rem",
            color: "rgba(253,250,245,0.5)",
            fontFamily: "var(--font-body)",
          }}>
            Handcrafted with passion, delivered fresh daily
          </p>
        </div>
      </section>

      {/* ── MARQUEE TICKER ── */}
      <div
        style={{
          background: "var(--primary)",
          borderTop: "1px solid rgba(255,255,255,0.08)",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          overflow: "hidden",
          padding: "14px 0",
        }}
      >
        <div className="marquee-track">
          {tickerFull.map((item, i) => (
            <span
              key={i}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0",
                fontFamily: "var(--font-body)",
                fontSize: "0.8rem",
                fontWeight: 600,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "var(--accent)",
                paddingRight: "0",
              }}
            >
              {item}
              <span style={{ margin: "0 28px", color: "rgba(217,182,93,0.4)", fontSize: "1.1rem" }}>✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── OUR STORY ASYMMETRIC SPLIT ── */}
      <section
        id="story"
        className="reveal"
        style={{
          padding: "var(--space-section) clamp(20px, 4vw, 80px)",
          background: "var(--surface)",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
            gap: "clamp(32px, 5vw, 72px)",
            alignItems: "center",
          }}
        >
          <div style={{ overflow: "hidden", borderRadius: "var(--radius-lg)" }}>
            <img
              src="/product-1.jpg"
              alt="Baker's artistry — close-up of Red Velvet layers and cream cheese frosting"
              style={{
                width: "100%",
                aspectRatio: "4/3",
                objectFit: "cover",
                display: "block",
                transition: "transform 0.7s ease",
              }}
              onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.04)")}
              onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
            />
          </div>
          <div>
            <p style={{
              fontSize: "0.72rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              fontWeight: 600,
              color: "var(--accent)",
              marginBottom: "16px",
              fontFamily: "var(--font-body)",
            }}>
              Our Story, Our Craft
            </p>
            <h2 style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              lineHeight: 1.15,
              color: "var(--text)",
              marginBottom: "20px",
            }}>
              Born from a love of celebrated moments
            </h2>
            <p style={{
              fontSize: "1rem",
              lineHeight: 1.75,
              color: "var(--muted)",
              marginBottom: "16px",
              fontFamily: "var(--font-body)",
            }}>
              Zeppoli Bakers began in a small Mumbai kitchen, where every occasion deserved a cake that tasted as beautiful as it looked. We source the finest ingredients — real butter, free-range eggs, hand-sifted flour — and bake in small batches so nothing ever sits in a display case for days.
            </p>
            <p style={{
              fontSize: "1rem",
              lineHeight: 1.75,
              color: "var(--muted)",
              fontFamily: "var(--font-body)",
            }}>
              Our pastry chefs have spent years perfecting each recipe: the ruby crumb of our Red Velvet, the silky ganache of our Chocolate Fudge, the bright burst of our Blueberry Cheesecake. Every slice is a celebration in itself.
            </p>
          </div>
        </div>
      </section>

      {/* ── BENTO FLAVOUR GRID ── */}
      <section
        className="reveal"
        style={{
          padding: "var(--space-section) clamp(20px, 4vw, 80px)",
          background: "var(--bg)",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <p style={{
            fontSize: "0.72rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            fontWeight: 600,
            color: "var(--accent)",
            marginBottom: "12px",
            fontFamily: "var(--font-body)",
            textAlign: "center",
          }}>
            A Taste of Perfection
          </p>
          <h2 style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(1.8rem, 3.5vw, 3rem)",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            lineHeight: 1.15,
            color: "var(--text)",
            textAlign: "center",
            marginBottom: "48px",
          }}>
            Our Signature Creations
          </h2>

          {/* Bento grid: 3 tall + 1 wide */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
              gap: "20px",
            }}
          >
            {/* Wide story card — spans full width on mobile, 2 cols on desktop via inline */}
            <div
              style={{
                background: "var(--primary)",
                borderRadius: "var(--radius-lg)",
                padding: "clamp(28px, 3vw, 48px)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
                minHeight: "340px",
                position: "relative",
                overflow: "hidden",
                gridColumn: "span 1",
              }}
            >
              <div style={{
                position: "absolute",
                top: 0, left: 0, right: 0, bottom: 0,
                background: "var(--primary)",
                opacity: 0.97,
                pointerEvents: "none",
              }} />
              <div style={{ position: "relative", zIndex: 1 }}>
                <p style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.7rem",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  fontWeight: 600,
                  color: "var(--accent)",
                  marginBottom: "12px",
                }}>
                  Our Signature
                </p>
                <h3 style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "clamp(1.5rem, 2.8vw, 2.2rem)",
                  fontWeight: 700,
                  color: "var(--surface)",
                  lineHeight: 1.2,
                  marginBottom: "14px",
                }}>
                  Red Velvet,<br />Perfected.
                </h3>
                <p style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.9rem",
                  lineHeight: 1.7,
                  color: "rgba(253,250,245,0.65)",
                  marginBottom: "20px",
                }}>
                  Four distinct layers of moist ruby sponge, separated by clouds of cream cheese buttercream, finished with a coat of vibrant red crumbs. The cake that started it all.
                </p>
                <button
                  onClick={() => router.push(`/product?name=${encodeURIComponent(products[0].name)}&price=${products[0].price}&img=${encodeURIComponent(products[0].img)}`)}
                  onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.02)")}
                  onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "10px 24px",
                    background: "var(--accent)",
                    color: "var(--text)",
                    borderRadius: "var(--radius-md)",
                    border: "none",
                    cursor: "pointer",
                    fontFamily: "var(--font-body)",
                    fontWeight: 700,
                    fontSize: "0.875rem",
                    transition: "transform 0.15s ease",
                    whiteSpace: "nowrap",
                  }}
                >
                  View Details
                </button>
              </div>
            </div>

            {/* Product cards */}
            {products.map((p) => (
              <article
                key={p.id}
                onClick={() => router.push(`/product?name=${encodeURIComponent(p.name)}&price=${p.price}&img=${encodeURIComponent(p.img)}`)}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = "var(--shadow-lg)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "var(--shadow-sm)";
                }}
                style={{
                  background: "var(--surface)",
                  borderRadius: "var(--radius-lg)",
                  overflow: "hidden",
                  cursor: "pointer",
                  boxShadow: "var(--shadow-sm)",
                  transition: "transform 0.3s cubic-bezier(0.4,0,0.2,1), box-shadow 0.3s cubic-bezier(0.4,0,0.2,1)",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div style={{ overflow: "hidden", aspectRatio: "1/1" }}>
                  <img
                    src={p.img}
                    alt={p.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                      transition: "transform 0.6s ease",
                    }}
                    onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.05)")}
                    onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
                  />
                </div>
                <div style={{ padding: "20px 20px 24px" }}>
                  <h3 style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.95rem",
                    fontWeight: 600,
                    letterSpacing: "0.04em",
                    textTransform: "uppercase",
                    color: "var(--text)",
                    marginBottom: "4px",
                    lineHeight: 1.3,
                  }}>
                    {p.name}
                  </h3>
                  <p style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.82rem",
                    color: "var(--muted)",
                    lineHeight: 1.5,
                    marginBottom: "12px",
                  }}>
                    {p.description}
                  </p>
                  <p style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "1rem",
                    fontWeight: 700,
                    color: "var(--accent)",
                  }}>
                    ₹{p.price.toLocaleString("en-IN")}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── EDITORIAL OFFSET "LAYERS OF LOVE" ── */}
      <section
        className="reveal"
        style={{
          padding: "var(--space-section) clamp(20px, 4vw, 80px)",
          background: "var(--surface)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Giant background numeral */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: "50%",
            left: "-2%",
            transform: "translateY(-50%)",
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(14rem, 28vw, 26rem)",
            fontWeight: 700,
            color: "var(--primary)",
            opacity: 0.055,
            lineHeight: 1,
            pointerEvents: "none",
            userSelect: "none",
            letterSpacing: "-0.04em",
          }}
        >
          4
        </div>

        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
            gap: "clamp(32px, 5vw, 80px)",
            alignItems: "center",
            position: "relative",
            zIndex: 1,
          }}
        >
          {/* Image side */}
          <div style={{ overflow: "hidden", borderRadius: "var(--radius-lg)" }}>
            <img
              src="/product-1.jpg"
              alt="Cross-section of the Classic Red Velvet cake revealing four distinct layers"
              style={{
                width: "100%",
                aspectRatio: "3/4",
                objectFit: "cover",
                objectPosition: "center 30%",
                display: "block",
                transition: "transform 0.7s ease",
              }}
              onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.04)")}
              onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
            />
          </div>

          {/* Text side */}
          <div>
            <p style={{
              fontSize: "0.72rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              fontWeight: 600,
              color: "var(--accent)",
              marginBottom: "12px",
              fontFamily: "var(--font-body)",
            }}>
              Layers of Love
            </p>
            <h2 style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(2rem, 3.8vw, 3rem)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              lineHeight: 1.15,
              color: "var(--text)",
              marginBottom: "40px",
            }}>
              What makes every slice extraordinary
            </h2>
            {[
              { num: "01", label: "Ruby Red Sponge", desc: "Soft, moist cake tinted with natural red, baked in precise rounds for a perfect crumb." },
              { num: "02", label: "Cream Cheese Cloud", desc: "Whipped cream cheese buttercream — tangy, silky, generous between each layer." },
              { num: "03", label: "Ruby Red Sponge", desc: "A second and third layer of that unmistakable velvet texture, stacked with care." },
              { num: "04", label: "Red Velvet Crumb Coat", desc: "The signature finish: vibrant ruby crumbs pressed into a smooth outer frosting wall." },
            ].map((layer) => (
              <div
                key={layer.num}
                style={{
                  display: "flex",
                  gap: "20px",
                  alignItems: "flex-start",
                  marginBottom: "28px",
                  paddingBottom: "28px",
                  borderBottom: "1px solid rgba(132,28,28,0.10)",
                }}
              >
                <span style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "1.4rem",
                  fontWeight: 700,
                  color: "var(--primary)",
                  opacity: 0.35,
                  minWidth: "36px",
                  lineHeight: 1.2,
                }}>
                  {layer.num}
                </span>
                <div>
                  <p style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.95rem",
                    fontWeight: 700,
                    color: "var(--text)",
                    marginBottom: "4px",
                  }}>
                    {layer.label}
                  </p>
                  <p style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.875rem",
                    lineHeight: 1.65,
                    color: "var(--muted)",
                  }}>
                    {layer.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BESTSELLERS HORIZONTAL SCROLL ── */}
      <section
        className="reveal"
        style={{
          padding: "var(--space-section) 0",
          background: "var(--primary)",
          overflow: "hidden",
        }}
      >
        <div style={{ padding: "0 clamp(20px, 4vw, 80px)", marginBottom: "40px" }}>
          <p style={{
            fontSize: "0.72rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            fontWeight: 600,
            color: "var(--accent)",
            marginBottom: "12px",
            fontFamily: "var(--font-body)",
          }}>
            Our Beloved Bestsellers
          </p>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "16px", flexWrap: "wrap" }}>
            <h2 style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(1.8rem, 3.5vw, 3rem)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              lineHeight: 1.15,
              color: "var(--surface)",
            }}>
              Crowd Favourites
            </h2>
            <button
              onClick={() => router.push("/shop")}
              onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.02)")}
              onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
              style={{
                padding: "10px 24px",
                background: "transparent",
                border: "1px solid var(--accent)",
                color: "var(--accent)",
                borderRadius: "var(--radius-md)",
                cursor: "pointer",
                fontFamily: "var(--font-body)",
                fontWeight: 600,
                fontSize: "0.875rem",
                transition: "transform 0.15s ease",
                whiteSpace: "nowrap",
              }}
            >
              View All
            </button>
          </div>
        </div>

        {/* Horizontal rail */}
        <div
          style={{
            display: "flex",
            gap: "24px",
            overflowX: "auto",
            scrollSnapType: "x mandatory",
            paddingLeft: "clamp(20px, 4vw, 80px)",
            paddingRight: "clamp(20px, 4vw, 80px)",
            paddingBottom: "8px",
            msOverflowStyle: "none",
            scrollbarWidth: "none",
          }}
        >
          {products.map((p) => (
            <div
              key={p.id}
              style={{
                flex: "0 0 auto",
                width: "clamp(240px, 28vw, 300px)",
                scrollSnapAlign: "start",
                background: "rgba(253,250,245,0.07)",
                border: "1px solid rgba(253,250,245,0.14)",
                borderRadius: "var(--radius-lg)",
                overflow: "hidden",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
                cursor: "pointer",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = "var(--shadow-lg)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
              onClick={() => router.push(`/product?name=${encodeURIComponent(p.name)}&price=${p.price}&img=${encodeURIComponent(p.img)}`)}
            >
              <div style={{ overflow: "hidden", aspectRatio: "1/1" }}>
                <img
                  src={p.img}
                  alt={p.name}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    transition: "transform 0.6s ease",
                  }}
                  onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.05)")}
                  onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
                />
              </div>
              <div style={{ padding: "20px" }}>
                <h3 style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.875rem",
                  fontWeight: 600,
                  color: "var(--surface)",
                  marginBottom: "4px",
                  lineHeight: 1.35,
                }}>
                  {p.name}
                </h3>
                <p style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.8rem",
                  color: "rgba(253,250,245,0.55)",
                  marginBottom: "16px",
                  lineHeight: 1.5,
                }}>
                  {p.description.split(",")[0]}
                </p>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", flexWrap: "wrap" }}>
                  <span style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "1.1rem",
                    fontWeight: 700,
                    color: "var(--accent)",
                  }}>
                    ₹{p.price.toLocaleString("en-IN")}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAddToCart(p);
                    }}
                    onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.02)")}
                    onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
                    style={{
                      padding: "9px 18px",
                      background: "var(--accent)",
                      color: "var(--text)",
                      border: "none",
                      borderRadius: "var(--radius-md)",
                      cursor: "pointer",
                      fontFamily: "var(--font-body)",
                      fontWeight: 700,
                      fontSize: "0.8rem",
                      transition: "transform 0.15s ease",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {addedIds[p.id] ? "✓ Added" : "Order Now"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── TESTIMONIALS — ASYMMETRIC ── */}
      <section
        className="reveal"
        style={{
          padding: "var(--space-section) clamp(20px, 4vw, 80px)",
          background: "var(--bg)",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <p style={{
            fontSize: "0.72rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            fontWeight: 600,
            color: "var(--accent)",
            marginBottom: "12px",
            fontFamily: "var(--font-body)",
            textAlign: "center",
          }}>
            Voices of Celebration
          </p>
          <h2 style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            color: "var(--text)",
            textAlign: "center",
            marginBottom: "56px",
            lineHeight: 1.15,
          }}>
            What our customers are saying
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
              gap: "28px",
              alignItems: "start",
            }}
          >
            {/* Review card 1 — slightly rotated for handwritten feel */}
            <div
              style={{
                background: "var(--surface)",
                borderRadius: "var(--radius-lg)",
                padding: "32px 28px",
                boxShadow: "var(--shadow-sm)",
                transform: "rotate(-1.2deg)",
                borderLeft: "4px solid var(--primary)",
              }}
            >
              <div style={{ display: "flex", gap: "4px", marginBottom: "16px" }}>
                {[1,2,3,4,5].map(i => (
                  <span key={i} style={{ color: "var(--accent)", fontSize: "1rem" }}>★</span>
                ))}
              </div>
              <p style={{
                fontFamily: "var(--font-heading)",
                fontSize: "1.05rem",
                fontStyle: "italic",
                color: "var(--text)",
                lineHeight: 1.65,
                marginBottom: "20px",
              }}>
                "The Red Velvet was the centrepiece of my daughter's birthday. That first cut — the ruby layers, the cream cheese clouds — the whole room went quiet."
              </p>
              <div>
                <p style={{ fontFamily: "var(--font-body)", fontWeight: 700, fontSize: "0.875rem", color: "var(--text)" }}>Deepika Nambiar</p>
                <p style={{ fontFamily: "var(--font-body)", fontSize: "0.8rem", color: "var(--muted)" }}>Kochi · Verified Order</p>
              </div>
            </div>

            {/* Review card 2 — rotated other way */}
            <div
              style={{
                background: "var(--surface)",
                borderRadius: "var(--radius-lg)",
                padding: "32px 28px",
                boxShadow: "var(--shadow-sm)",
                transform: "rotate(0.8deg)",
                borderLeft: "4px solid var(--accent)",
                marginTop: "24px",
              }}
            >
              <div style={{ display: "flex", gap: "4px", marginBottom: "16px" }}>
                {[1,2,3,4].map(i => (
                  <span key={i} style={{ color: "var(--accent)", fontSize: "1rem" }}>★</span>
                ))}
                <span style={{ color: "rgba(217,182,93,0.3)", fontSize: "1rem" }}>★</span>
              </div>
              <p style={{
                fontFamily: "var(--font-heading)",
                fontSize: "1.05rem",
                fontStyle: "italic",
                color: "var(--text)",
                lineHeight: 1.65,
                marginBottom: "20px",
              }}>
                "Ordered the Salted Caramel Drip for an anniversary dinner. The caramel drip was perfect — glossy, not too sweet, and the crunch from the nuts made every bite an event."
              </p>
              <div>
                <p style={{ fontFamily: "var(--font-body)", fontWeight: 700, fontSize: "0.875rem", color: "var(--text)" }}>Raghav Srinivasan</p>
                <p style={{ fontFamily: "var(--font-body)", fontSize: "0.8rem", color: "var(--muted)" }}>Bengaluru · Verified Order</p>
              </div>
            </div>

            {/* Product celebration image */}
            <div
              style={{
                borderRadius: "50%",
                overflow: "hidden",
                aspectRatio: "1/1",
                boxShadow: "var(--shadow-md)",
                maxWidth: "320px",
                margin: "0 auto",
                width: "100%",
              }}
            >
              <img
                src="/product-3.jpg"
                alt="Blueberry Cheesecake — a celebration moment"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                  transition: "transform 0.7s ease",
                }}
                onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.06)")}
                onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER ── */}
      <section
        id="contact"
        className="reveal"
        style={{
          padding: "var(--space-section) clamp(20px, 4vw, 80px)",
          background: "var(--surface)",
        }}
      >
        <div style={{ maxWidth: "640px", margin: "0 auto", textAlign: "center" }}>
          <p style={{
            fontSize: "0.72rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            fontWeight: 600,
            color: "var(--accent)",
            marginBottom: "12px",
            fontFamily: "var(--font-body)",
          }}>
            Join Our Sweet Circle
          </p>
          <h2 style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            color: "var(--text)",
            lineHeight: 1.2,
            marginBottom: "14px",
          }}>
            Stay up-to-date with our latest creations
          </h2>
          <p style={{
            fontFamily: "var(--font-body)",
            fontSize: "1rem",
            color: "var(--muted)",
            lineHeight: 1.65,
            marginBottom: "36px",
          }}>
            Receive exclusive offers and news directly in your inbox.
          </p>
          {subscribed ? (
            <div style={{
              background: "var(--bg)",
              border: "1px solid rgba(132,28,28,0.2)",
              borderRadius: "var(--radius-md)",
              padding: "20px 32px",
              fontFamily: "var(--font-body)",
              fontWeight: 600,
              color: "var(--primary)",
              fontSize: "1rem",
            }}>
              Welcome to the Sweet Circle! ✦ We'll be in touch.
            </div>
          ) : (
            <div style={{
              display: "flex",
              gap: "12px",
              flexWrap: "wrap",
              justifyContent: "center",
              alignItems: "center",
            }}>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Your email address"
                style={{
                  height: "52px",
                  width: "clamp(200px, 40vw, 320px)",
                  border: "1px solid rgba(132,28,28,0.2)",
                  borderRadius: "var(--radius-md)",
                  padding: "0 18px",
                  fontFamily: "var(--font-body)",
                  fontSize: "0.95rem",
                  color: "var(--text)",
                  background: "var(--bg)",
                  outline: "none",
                  boxSizing: "border-box",
                }}
                onFocus={e => (e.currentTarget.style.borderColor = "var(--accent)")}
                onBlur={e => (e.currentTarget.style.borderColor = "rgba(132,28,28,0.2)")}
              />
              <button
                onClick={handleSubscribe}
                disabled={subscribing}
                onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.02)")}
                onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
                style={{
                  height: "52px",
                  padding: "0 32px",
                  background: "var(--primary)",
                  color: "var(--surface)",
                  border: "none",
                  borderRadius: "var(--radius-md)",
                  cursor: subscribing ? "not-allowed" : "pointer",
                  fontFamily: "var(--font-body)",
                  fontWeight: 700,
                  fontSize: "0.95rem",
                  transition: "transform 0.15s ease",
                  whiteSpace: "nowrap",
                  opacity: subscribing ? 0.7 : 1,
                }}
              >
                {subscribing ? "Subscribing..." : "Subscribe"}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ── BRAND MANIFESTO — CLOSING CTA ── */}
      <section
        id="brand-manifesto"
        className="reveal"
        style={{
          padding: "var(--space-section) clamp(20px, 4vw, 80px)",
          background: "var(--primary)",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: "760px", margin: "0 auto" }}>
          {/* Decorative line */}
          <div style={{
            width: "60px",
            height: "2px",
            background: "var(--accent)",
            margin: "0 auto 32px",
          }} />
          <p style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(1.4rem, 2.8vw, 2rem)",
            fontStyle: "italic",
            fontWeight: 400,
            color: "var(--surface)",
            lineHeight: 1.65,
            marginBottom: "32px",
          }}>
            "Crafted with the finest ingredients, baked with passion, delivered with love. Every slice is a celebration."
          </p>
          <div style={{
            width: "60px",
            height: "2px",
            background: "var(--accent)",
            margin: "0 auto 48px",
          }} />
          <h2 style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(2rem, 4vw, 3.2rem)",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            color: "var(--surface)",
            lineHeight: 1.1,
            marginBottom: "40px",
          }}>
            Your Celebration Deserves This
          </h2>
          <button
            onClick={() => router.push("/shop")}
            onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.02)")}
            onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
            onMouseDown={e => (e.currentTarget.style.transform = "scale(0.98)")}
            onMouseUp={e => (e.currentTarget.style.transform = "scale(1.02)")}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              height: "60px",
              padding: "0 56px",
              background: "var(--accent)",
              color: "var(--text)",
              fontFamily: "var(--font-body)",
              fontSize: "1.05rem",
              fontWeight: 700,
              letterSpacing: "0.04em",
              borderRadius: "var(--radius-md)",
              border: "none",
              cursor: "pointer",
              transition: "transform 0.15s ease",
              whiteSpace: "nowrap",
              boxShadow: "var(--shadow-sm)",
            }}
          >
            Shop Now
          </button>
          <p style={{
            marginTop: "16px",
            fontFamily: "var(--font-body)",
            fontSize: "0.875rem",
            color: "rgba(253,250,245,0.45)",
          }}>
            Baked fresh · No preservatives · Free delivery above ₹699
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}