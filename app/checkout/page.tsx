"use client";
export const dynamic = 'force-dynamic';

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "../../components/CartContext";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function CheckoutPage() {
  const router = useRouter();
  const { items = [], removeItem, updateQuantity, clearCart, totalPrice = 0 } = useCart() ?? {};

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 500 ? 0 : 99;
  const total = subtotal + shipping;

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pin, setPin] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [paying, setPaying] = useState(false);
  const [payData, setPayData] = useState<any>(null);
  const [paid, setPaid] = useState(false);
  const [upiTxnId, setUpiTxnId] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [paymentLaunched, setPaymentLaunched] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(/Android|iPhone|iPad/i.test(navigator.userAgent));
    const styleEl = document.createElement("style");
    styleEl.textContent = `
      .reveal {}
      .will-reveal { opacity: 0; transform: translateY(24px); transition: opacity 0.65s cubic-bezier(0.2,0.8,0.2,1), transform 0.65s cubic-bezier(0.2,0.8,0.2,1); }
      .will-reveal.visible { opacity: 1; transform: translateY(0); }
      .visible { opacity: 1; transform: translateY(0); }
      input:focus, textarea:focus { outline: none; border-color: var(--primary) !important; box-shadow: 0 0 0 2px rgba(132,28,28,0.10); }
      .stepper-btn:hover { background: var(--primary) !important; color: #fff !important; }
    `;
    document.head.appendChild(styleEl);
    return () => { document.head.removeChild(styleEl); };
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const vp = window.innerHeight;
    els.forEach(el => {
      if (el.getBoundingClientRect().top > vp) el.classList.add("will-reveal");
      else el.classList.add("visible");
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

  function validate() {
    const errs: Record<string, string> = {};
    if (!fullName.trim()) errs.fullName = "Full name is required";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = "Valid email required";
    if (!phone.trim() || !/^\d{10}$/.test(phone)) errs.phone = "Enter a valid 10-digit phone number";
    if (!address.trim()) errs.address = "Address is required";
    if (!city.trim()) errs.city = "City is required";
    if (!state.trim()) errs.state = "State is required";
    if (!pin.trim() || !/^\d{6}$/.test(pin)) errs.pin = "Enter a valid 6-digit PIN code";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function payNow(pd: any) {
    if (typeof (window as any).PaymentRequest !== "undefined") {
      try {
        const req = new (window as any).PaymentRequest(
          [{ supportedMethods: "https://tez.google.com/pay", data: { pa: pd.upiId, tr: pd.orderId, am: String(pd.amount), cu: "INR" } }],
          { total: { label: "Total", amount: { currency: "INR", value: String(pd.amount) } } }
        );
        const canPay = await req.canMakePayment();
        if (canPay) {
          const response = await req.show();
          await response.complete("success");
          setPaymentLaunched(true);
          return;
        }
      } catch (_e) {}
    }
    window.location.href = `upi://pay?pa=${encodeURIComponent(pd.upiId)}&am=${pd.amount}&cu=INR`;
    setTimeout(() => setPaymentLaunched(true), 4000);
  }

  async function handlePayClick() {
    if (!validate()) return;
    if (items.length === 0) return;
    setPaying(true);
    try {
      const res = await fetch("/api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: total,
          customerName: fullName,
          customerPhone: phone,
          customerAddress: address + " " + city + " " + state + " " + pin,
          items: JSON.stringify(items.map(i => ({ name: i.name, qty: i.quantity, price: i.price })))
        })
      });
      const data = await res.json();
      setPayData(data);
    } catch {
      setPaying(false);
    }
  }

  async function handleConfirm() {
    if (!payData) return;
    setConfirming(true);
    try {
      await fetch("/api/upi-confirm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: payData.orderId,
          customerName: fullName,
          customerPhone: phone,
          customerAddress: address + " " + city + " " + state + " " + pin,
          items: JSON.stringify(items.map(i => ({ name: i.name, qty: i.quantity, price: i.price }))),
          brandName: "zeppoli bakers",
          amount: payData.amount,
          upiTxnId
        })
      });
      setPaid(true);
      clearCart?.();
    } catch {
      setConfirming(false);
    }
  }

  const inputBase: React.CSSProperties = {
    width: "100%",
    height: "52px",
    border: "1.5px solid #D8D1C7",
    borderRadius: "var(--radius-md)",
    padding: "0 16px",
    fontSize: "15px",
    fontFamily: "var(--font-body)",
    color: "var(--text)",
    background: "var(--surface)",
    boxSizing: "border-box",
    transition: "border-color 0.2s ease",
  };

  const labelBase: React.CSSProperties = {
    display: "block",
    fontSize: "12px",
    fontFamily: "var(--font-body)",
    fontWeight: 600,
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    color: "var(--muted)",
    marginBottom: "6px",
  };

  const fieldErrStyle: React.CSSProperties = {
    fontSize: "12px",
    color: "var(--primary)",
    marginTop: "4px",
    fontFamily: "var(--font-body)",
  };

  if (items.length === 0 && !paid) {
    return (
      <div style={{ minHeight: "100vh", background: "var(--bg)", fontFamily: "var(--font-body)" }}>
        <Navbar />
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "70vh", gap: "24px", padding: "40px 24px", textAlign: "center" }}>
          <div style={{ width: "72px", height: "72px", borderRadius: "50%", background: "var(--surface)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "var(--shadow-sm)" }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 01-8 0" />
            </svg>
          </div>
          <div>
            <h2 style={{ fontSize: "clamp(1.6rem, 4vw, 2.2rem)", fontFamily: "var(--font-heading)", color: "var(--text)", fontWeight: 700, marginBottom: "10px", letterSpacing: "-0.02em" }}>Your cart is empty</h2>
            <p style={{ color: "var(--muted)", fontSize: "15px", lineHeight: 1.6 }}>Add something sweet before you check out.</p>
          </div>
          <button
            onClick={() => router.push("/shop")}
            onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.02)")}
            onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
            onMouseDown={e => (e.currentTarget.style.transform = "scale(0.98)")}
            onMouseUp={e => (e.currentTarget.style.transform = "scale(1.02)")}
            style={{ padding: "14px 40px", background: "var(--primary)", color: "#fff", border: "none", borderRadius: "var(--radius-md)", fontSize: "15px", fontWeight: 600, fontFamily: "var(--font-body)", cursor: "pointer", transition: "transform 0.15s ease", letterSpacing: "0.04em" }}
          >
            Start Shopping
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", fontFamily: "var(--font-body)" }}>
      <Navbar />

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "clamp(40px, 8vw, 80px) clamp(16px, 5vw, 48px)" }}>
        {/* Page header */}
        <div className="reveal" style={{ marginBottom: "48px" }}>
          <p style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.18em", fontWeight: 600, color: "var(--accent)", fontFamily: "var(--font-body)", marginBottom: "10px" }}>Secure Checkout</p>
          <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 700, color: "var(--text)", letterSpacing: "-0.02em", lineHeight: 1.1, margin: 0 }}>Your Order</h1>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))", gap: "40px", alignItems: "start" }}>

          {/* ── LEFT: Delivery form ── */}
          <div className="reveal" style={{ background: "var(--surface)", borderRadius: "var(--radius-lg)", padding: "clamp(24px, 5vw, 40px)", boxShadow: "var(--shadow-sm)" }}>
            <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "1.35rem", fontWeight: 700, color: "var(--text)", marginBottom: "28px", letterSpacing: "-0.01em" }}>Delivery Details</h2>

            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              {/* Full Name */}
              <div>
                <label style={labelBase}>Full Name</label>
                <input
                  value={fullName}
                  onChange={e => { setFullName(e.target.value); setErrors(v => ({ ...v, fullName: "" })); }}
                  placeholder="e.g. Meera Nair"
                  style={{ ...inputBase, borderColor: errors.fullName ? "var(--primary)" : "#D8D1C7" }}
                />
                {errors.fullName && <p style={fieldErrStyle}>{errors.fullName}</p>}
              </div>

              {/* Email */}
              <div>
                <label style={labelBase}>Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={e => { setEmail(e.target.value); setErrors(v => ({ ...v, email: "" })); }}
                  placeholder="you@example.com"
                  style={{ ...inputBase, borderColor: errors.email ? "var(--primary)" : "#D8D1C7" }}
                />
                {errors.email && <p style={fieldErrStyle}>{errors.email}</p>}
              </div>

              {/* Phone */}
              <div>
                <label style={labelBase}>Phone Number</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={e => { setPhone(e.target.value.replace(/\D/g, "").slice(0, 10)); setErrors(v => ({ ...v, phone: "" })); }}
                  placeholder="10-digit mobile number"
                  style={{ ...inputBase, borderColor: errors.phone ? "var(--primary)" : "#D8D1C7" }}
                />
                {errors.phone && <p style={fieldErrStyle}>{errors.phone}</p>}
              </div>

              {/* Address */}
              <div>
                <label style={labelBase}>Street Address</label>
                <textarea
                  value={address}
                  onChange={e => { setAddress(e.target.value); setErrors(v => ({ ...v, address: "" })); }}
                  placeholder="Flat / House No., Street, Locality"
                  rows={3}
                  style={{ ...inputBase, height: "auto", padding: "14px 16px", resize: "none", lineHeight: 1.6, borderColor: errors.address ? "var(--primary)" : "#D8D1C7" }}
                />
                {errors.address && <p style={fieldErrStyle}>{errors.address}</p>}
              </div>

              {/* City + State */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))", gap: "16px" }}>
                <div>
                  <label style={labelBase}>City</label>
                  <input
                    value={city}
                    onChange={e => { setCity(e.target.value); setErrors(v => ({ ...v, city: "" })); }}
                    placeholder="e.g. Mumbai"
                    style={{ ...inputBase, borderColor: errors.city ? "var(--primary)" : "#D8D1C7" }}
                  />
                  {errors.city && <p style={fieldErrStyle}>{errors.city}</p>}
                </div>
                <div>
                  <label style={labelBase}>State</label>
                  <input
                    value={state}
                    onChange={e => { setState(e.target.value); setErrors(v => ({ ...v, state: "" })); }}
                    placeholder="e.g. Maharashtra"
                    style={{ ...inputBase, borderColor: errors.state ? "var(--primary)" : "#D8D1C7" }}
                  />
                  {errors.state && <p style={fieldErrStyle}>{errors.state}</p>}
                </div>
              </div>

              {/* PIN */}
              <div>
                <label style={labelBase}>PIN Code</label>
                <input
                  value={pin}
                  onChange={e => { setPin(e.target.value.replace(/\D/g, "").slice(0, 6)); setErrors(v => ({ ...v, pin: "" })); }}
                  placeholder="6-digit PIN"
                  style={{ ...inputBase, borderColor: errors.pin ? "var(--primary)" : "#D8D1C7" }}
                />
                {errors.pin && <p style={fieldErrStyle}>{errors.pin}</p>}
              </div>
            </div>

            {/* Trust strip */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", marginTop: "28px", paddingTop: "24px", borderTop: "1px solid rgba(0,0,0,0.06)" }}>
              {[
                { icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z", label: "Secure Checkout" },
                { icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4", label: "Fresh Baked Daily" },
                { icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z", label: "Support: 9am–6pm" },
              ].map(t => (
                <div key={t.label} style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "12px", color: "var(--muted)", fontWeight: 500 }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d={t.icon} />
                  </svg>
                  {t.label}
                </div>
              ))}
            </div>
          </div>

          {/* ── RIGHT: Order summary ── */}
          <div className="reveal" style={{ display: "flex", flexDirection: "column", gap: "24px" }}>

            {/* Cart items */}
            <div style={{ background: "var(--surface)", borderRadius: "var(--radius-lg)", padding: "clamp(20px, 4vw, 32px)", boxShadow: "var(--shadow-sm)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
                <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "1.2rem", fontWeight: 700, color: "var(--text)", letterSpacing: "-0.01em", margin: 0 }}>Order Summary</h2>
                <span style={{ fontSize: "12px", color: "var(--muted)", fontWeight: 500 }}>{items.reduce((s, i) => s + i.quantity, 0)} item{items.reduce((s, i) => s + i.quantity, 0) !== 1 ? "s" : ""}</span>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                {items.map(item => (
                  <div key={item.id} style={{ display: "flex", gap: "14px", alignItems: "flex-start", paddingBottom: "20px", borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
                    {/* Image */}
                    <div style={{ flexShrink: 0, width: "72px", height: "72px", borderRadius: "var(--radius-md)", overflow: "hidden", background: "var(--bg)" }}>
                      <img
                        src={item.image}
                        alt={item.name}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                    </div>

                    {/* Info */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontSize: "14px", fontWeight: 600, color: "var(--text)", lineHeight: 1.35, marginBottom: "6px", overflow: "hidden", textOverflow: "ellipsis", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" } as any}>{item.name}</p>

                      {/* Qty stepper + remove */}
                      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "8px", flexWrap: "wrap" }}>
                        <div style={{ display: "flex", alignItems: "center", border: "1.5px solid #D8D1C7", borderRadius: "var(--radius-md)", overflow: "hidden", height: "36px" }}>
                          <button
                            className="stepper-btn"
                            onClick={() => updateQuantity?.(item.id, Math.max(1, item.quantity - 1))}
                            style={{ width: "36px", height: "36px", border: "none", background: "var(--bg)", color: "var(--text)", fontSize: "16px", fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "background 0.15s ease, color 0.15s ease", flexShrink: 0 }}
                            aria-label="Decrease quantity"
                          >−</button>
                          <span style={{ width: "36px", textAlign: "center", fontSize: "14px", fontWeight: 600, color: "var(--text)", fontFamily: "var(--font-body)", userSelect: "none" }}>{item.quantity}</span>
                          <button
                            className="stepper-btn"
                            onClick={() => updateQuantity?.(item.id, item.quantity + 1)}
                            style={{ width: "36px", height: "36px", border: "none", background: "var(--bg)", color: "var(--text)", fontSize: "16px", fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "background 0.15s ease, color 0.15s ease", flexShrink: 0 }}
                            aria-label="Increase quantity"
                          >+</button>
                        </div>

                        <button
                          onClick={() => removeItem?.(item.id)}
                          style={{ background: "none", border: "none", cursor: "pointer", fontSize: "12px", color: "var(--muted)", fontFamily: "var(--font-body)", padding: "4px 0", textDecoration: "underline", textUnderlineOffset: "2px", whiteSpace: "nowrap" }}
                          onMouseEnter={e => (e.currentTarget.style.color = "var(--primary)")}
                          onMouseLeave={e => (e.currentTarget.style.color = "var(--muted)")}
                        >
                          Remove
                        </button>
                      </div>
                    </div>

                    {/* Price */}
                    <div style={{ flexShrink: 0, textAlign: "right" }}>
                      <p style={{ fontSize: "15px", fontWeight: 700, color: "var(--text)", whiteSpace: "nowrap" }}>₹{(item.price * item.quantity).toLocaleString("en-IN")}</p>
                      <p style={{ fontSize: "12px", color: "var(--muted)", marginTop: "2px", whiteSpace: "nowrap" }}>₹{item.price.toLocaleString("en-IN")} each</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Continue shopping */}
              <button
                onClick={() => router.push("/shop")}
                style={{ background: "none", border: "none", cursor: "pointer", fontSize: "13px", color: "var(--muted)", fontFamily: "var(--font-body)", marginTop: "16px", padding: 0, display: "flex", alignItems: "center", gap: "6px", textDecoration: "underline", textUnderlineOffset: "3px" }}
                onMouseEnter={e => (e.currentTarget.style.color = "var(--primary)")}
                onMouseLeave={e => (e.currentTarget.style.color = "var(--muted)")}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
                Continue Shopping
              </button>
            </div>

            {/* Price breakdown */}
            <div style={{ background: "var(--surface)", borderRadius: "var(--radius-lg)", padding: "clamp(20px, 4vw, 28px)", boxShadow: "var(--shadow-sm)" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "14px", color: "var(--muted)" }}>
                  <span>Subtotal</span>
                  <span style={{ fontWeight: 500, color: "var(--text)" }}>₹{subtotal.toLocaleString("en-IN")}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "14px", color: "var(--muted)" }}>
                  <span>Delivery</span>
                  {shipping === 0
                    ? <span style={{ fontWeight: 600, color: "#2a7c3e" }}>FREE</span>
                    : <span style={{ fontWeight: 500, color: "var(--text)" }}>₹{shipping}</span>
                  }
                </div>
                {shipping > 0 && (
                  <div style={{ fontSize: "12px", color: "var(--muted)", background: "rgba(132,28,28,0.06)", borderRadius: "var(--radius-sm)", padding: "8px 12px" }}>
                    Add ₹{(501 - subtotal).toLocaleString("en-IN")} more for FREE delivery
                  </div>
                )}
                <div style={{ height: "1px", background: "rgba(0,0,0,0.08)", margin: "4px 0" }} />
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "16px", fontWeight: 700, color: "var(--text)", fontFamily: "var(--font-heading)" }}>Total</span>
                  <span style={{ fontSize: "20px", fontWeight: 700, color: "var(--primary)", fontFamily: "var(--font-heading)" }}>₹{total.toLocaleString("en-IN")}</span>
                </div>
              </div>

              {/* Pay CTA */}
              <button
                onClick={handlePayClick}
                disabled={paying}
                onMouseEnter={e => { if (!paying) e.currentTarget.style.transform = "scale(1.02)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; }}
                onMouseDown={e => { e.currentTarget.style.transform = "scale(0.98)"; }}
                onMouseUp={e => { e.currentTarget.style.transform = "scale(1.02)"; }}
                style={{
                  width: "100%",
                  boxSizing: "border-box",
                  marginTop: "20px",
                  padding: "16px 24px",
                  background: paying ? "var(--muted)" : "var(--primary)",
                  color: "#fff",
                  border: "none",
                  borderRadius: "var(--radius-md)",
                  fontSize: "16px",
                  fontWeight: 700,
                  fontFamily: "var(--font-body)",
                  cursor: paying ? "not-allowed" : "pointer",
                  transition: "transform 0.15s ease, background 0.15s ease",
                  letterSpacing: "0.02em",
                  whiteSpace: "normal",
                  wordBreak: "break-word",
                  lineHeight: 1.4,
                  textAlign: "center",
                }}
              >
                {paying ? "Preparing Payment…" : `Proceed to Pay — ₹${total.toLocaleString("en-IN")}`}
              </button>

              {/* UPI badges */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "14px", justifyContent: "center", alignItems: "center" }}>
                {["Google Pay", "PhonePe", "Paytm", "UPI"].map(b => (
                  <span key={b} style={{ fontSize: "11px", fontWeight: 600, color: "var(--muted)", background: "var(--bg)", border: "1px solid rgba(0,0,0,0.1)", borderRadius: "var(--radius-sm)", padding: "3px 10px", letterSpacing: "0.04em" }}>{b}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── PAYMENT OVERLAY ── */}
      {payData && !paid && (
        <div
          style={{ position: "fixed", inset: 0, background: "rgba(42,26,14,0.65)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}
          onClick={e => { if (e.target === e.currentTarget) { setPayData(null); setPaying(false); } }}
        >
          <div style={{ background: "var(--surface)", borderRadius: "20px", padding: "28px", width: "100%", maxWidth: "400px", boxShadow: "var(--shadow-xl)", position: "relative" }}>
            {/* Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <span style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "1.05rem", color: "var(--text)" }}>zeppoli bakers</span>
              <button
                onClick={() => { setPayData(null); setPaying(false); setPaymentLaunched(false); }}
                style={{ background: "none", border: "none", cursor: "pointer", color: "var(--muted)", fontSize: "20px", lineHeight: 1, padding: "4px 8px", borderRadius: "var(--radius-sm)" }}
                aria-label="Close payment"
              >
                ×
              </button>
            </div>

            {/* Amount */}
            <div style={{ textAlign: "center", marginBottom: "24px" }}>
              <p style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--muted)", marginBottom: "6px" }}>Amount Due</p>
              <p style={{ fontFamily: "var(--font-heading)", fontSize: "2.5rem", fontWeight: 700, color: "var(--primary)", letterSpacing: "-0.02em" }}>₹{payData.amount?.toLocaleString?.("en-IN") ?? payData.amount}</p>
            </div>

            {/* Mobile: big UPI button */}
            {isMobile ? (
              <div style={{ marginBottom: "20px" }}>
                {!paymentLaunched ? (
                  <>
                    <button
                      onClick={() => payNow(payData)}
                      onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.02)")}
                      onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
                      onMouseDown={e => (e.currentTarget.style.transform = "scale(0.98)")}
                      onMouseUp={e => (e.currentTarget.style.transform = "scale(1.02)")}
                      style={{ width: "100%", padding: "16px", background: "var(--primary)", color: "#fff", border: "none", borderRadius: "var(--radius-md)", fontSize: "16px", fontWeight: 700, cursor: "pointer", transition: "transform 0.15s ease", fontFamily: "var(--font-body)" }}
                    >
                      Pay ₹{payData.amount?.toLocaleString?.("en-IN") ?? payData.amount} Now
                    </button>
                    <p style={{ textAlign: "center", fontSize: "12px", color: "var(--muted)", marginTop: "8px" }}>Opens Google Pay · PhonePe · Paytm</p>
                  </>
                ) : (
                  <div style={{ background: "rgba(42,124,62,0.08)", border: "1px solid rgba(42,124,62,0.25)", borderRadius: "var(--radius-md)", padding: "14px 16px", textAlign: "center" }}>
                    <p style={{ color: "#2a7c3e", fontWeight: 600, fontSize: "14px" }}>Payment app opened — confirm below</p>
                  </div>
                )}
              </div>
            ) : (
              /* Desktop: QR */
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: "20px", gap: "12px" }}>
                {payData.qrBase64 ? (
                  <>
                    <img
                      src={`data:image/png;base64,${payData.qrBase64}`}
                      alt="UPI QR Code"
                      width={200}
                      height={200}
                      style={{ borderRadius: "var(--radius-md)", border: "1px solid rgba(0,0,0,0.1)" }}
                    />
                    <p style={{ fontSize: "13px", color: "var(--muted)", textAlign: "center" }}>Scan with any UPI app to pay</p>
                  </>
                ) : (
                  <div style={{ width: "200px", height: "200px", background: "var(--bg)", borderRadius: "var(--radius-md)", border: "1px solid rgba(0,0,0,0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <p style={{ fontSize: "13px", color: "var(--muted)", textAlign: "center", padding: "16px" }}>Open your UPI app and pay to<br /><strong style={{ color: "var(--text)" }}>{payData.upiId}</strong></p>
                  </div>
                )}
              </div>
            )}

            {/* Divider */}
            <div style={{ height: "1px", background: "rgba(0,0,0,0.08)", margin: "4px 0 20px" }} />

            {/* Confirm section */}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <p style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 600, color: "var(--muted)" }}>Confirm Payment</p>
              <input
                value={upiTxnId}
                onChange={e => setUpiTxnId(e.target.value)}
                placeholder="UPI Transaction ID (optional)"
                style={{ ...inputBase, height: "48px", fontSize: "14px" }}
              />
              <button
                onClick={handleConfirm}
                disabled={confirming}
                onMouseEnter={e => { if (!confirming) e.currentTarget.style.transform = "scale(1.02)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; }}
                onMouseDown={e => { e.currentTarget.style.transform = "scale(0.98)"; }}
                onMouseUp={e => { e.currentTarget.style.transform = "scale(1.02)"; }}
                style={{ width: "100%", padding: "15px", background: confirming ? "var(--muted)" : "var(--accent)", color: confirming ? "#fff" : "var(--text)", border: "none", borderRadius: "var(--radius-md)", fontSize: "15px", fontWeight: 700, cursor: confirming ? "not-allowed" : "pointer", transition: "transform 0.15s ease, background 0.15s ease", fontFamily: "var(--font-body)", whiteSpace: "normal", wordBreak: "break-word" }}
              >
                {confirming ? "Confirming…" : "I've Paid — Confirm Order"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── PAID SUCCESS OVERLAY ── */}
      {paid && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(42,26,14,0.72)", zIndex: 110, display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
          <div style={{ background: "var(--surface)", borderRadius: "20px", padding: "40px 28px", width: "100%", maxWidth: "380px", textAlign: "center", boxShadow: "var(--shadow-xl)" }}>
            {/* Success icon */}
            <div style={{ width: "72px", height: "72px", borderRadius: "50%", background: "rgba(42,124,62,0.12)", border: "2px solid rgba(42,124,62,0.3)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#2a7c3e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>

            <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "1.8rem", fontWeight: 700, color: "var(--text)", letterSpacing: "-0.02em", marginBottom: "8px" }}>Order Confirmed!</h2>
            <p style={{ fontSize: "14px", color: "var(--muted)", marginBottom: "6px", lineHeight: 1.6 }}>Order <strong style={{ color: "var(--text)" }}>#{payData?.orderId?.slice(-8) ?? "ZEPPOLI"}</strong></p>
            <p style={{ fontSize: "14px", color: "var(--muted)", marginBottom: "28px", lineHeight: 1.6 }}>We'll bake it fresh and ship soon!</p>

            <div style={{ background: "rgba(42,124,62,0.07)", borderRadius: "var(--radius-md)", padding: "14px 16px", marginBottom: "28px" }}>
              <p style={{ fontSize: "13px", color: "#2a7c3e", fontWeight: 600 }}>Handcrafted with love · Delivered fresh</p>
            </div>

            <button
              onClick={() => router.push("/")}
              onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.02)")}
              onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
              onMouseDown={e => (e.currentTarget.style.transform = "scale(0.98)")}
              onMouseUp={e => (e.currentTarget.style.transform = "scale(1.02)")}
              style={{ width: "100%", padding: "15px", background: "var(--primary)", color: "#fff", border: "none", borderRadius: "var(--radius-md)", fontSize: "15px", fontWeight: 700, cursor: "pointer", transition: "transform 0.15s ease", fontFamily: "var(--font-body)" }}
            >
              Back to Home
            </button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}