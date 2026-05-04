import emailjs from "@emailjs/browser";
import { useState } from "react";
import "./Cart.css";

export default function Cart({ open, onClose, items, removeFromCart, updateQty, total }) {
  const [step, setStep] = useState("cart");
  const [method, setMethod] = useState("cod");
  const [form, setForm] = useState({
    name: "", phone: "", address: "",
    cardNumber: "", expiry: "", cvv: "",
    easypaisa: "", jazzcash: "",
  });

  const handleInput = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // ── Detect Mobile or Web ──────────────────────────────
  const isMobile = /Android|iPhone|iPad|iPod|Opera Mini|IEMobile/i.test(navigator.userAgent);

  // ── Handle Order ──────────────────────────────────────
  const handleOrder = async () => {

    // ── Validation ────────────────────────────────────────
    if (!form.name || !form.phone || !form.address) {
      alert("Please fill in your name, phone and address.");
      return;
    }
    if (method === "card" && (!form.cardNumber || !form.expiry || !form.cvv)) {
      alert("Please fill in your card details.");
      return;
    }
    if (method === "easypaisa" && !form.easypaisa) {
      alert("Please enter your Easypaisa number.");
      return;
    }
    if (method === "jazzcash" && !form.jazzcash) {
      alert("Please enter your JazzCash number.");
      return;
    }

    // ── Your Details ──────────────────────────────────────
    const YOUR_WHATSAPP_NUMBER = "923006486018";       // ✅ your number
    const EMAILJS_SERVICE_ID   = "YOUR_SERVICE_ID";    // ← replace
    const EMAILJS_TEMPLATE_ID  = "YOUR_TEMPLATE_ID";   // ← replace
    const EMAILJS_PUBLIC_KEY   = "12Ls0PfF0ZO4p5CuC"; // ✅ done

    // ── Product links for each ordered item ───────────────
    const siteURL = window.location.origin;

    // ── WhatsApp Message ──────────────────────────────────
    const whatsappMsg = `
🛍 *NEW ORDER — Suiting Studio*
──────────────────────
👤 *Name:* ${form.name}
📞 *Phone:* ${form.phone}
📍 *Address:* ${form.address}
💳 *Payment:* ${method.toUpperCase()}
──────────────────────
🧾 *Items:*
${items.map(i => `• ${i.name} x${i.qty} — PKR ${(i.price * i.qty).toLocaleString()}
  🔗 ${siteURL}/shop?product=${i.id}`).join("\n")}
──────────────────────
💰 *Total: PKR ${total.toLocaleString()}*
    `.trim();

    // ── Mobile → open WhatsApp app directly ───────────────
    // ── Web    → open WhatsApp Web in new tab ─────────────
    const whatsappURL = isMobile
      ? `whatsapp://send?phone=${YOUR_WHATSAPP_NUMBER}&text=${encodeURIComponent(whatsappMsg)}`
      : `https://web.whatsapp.com/send?phone=${YOUR_WHATSAPP_NUMBER}&text=${encodeURIComponent(whatsappMsg)}`;

    window.open(whatsappURL, "_blank");

    // ── Build Items HTML for Email (with images) ──────────
    const items_html = items.map(i => `
      <div style="
        display:flex;
        gap:16px;
        margin-bottom:16px;
        align-items:center;
        padding:14px;
        border:1px solid #ede7d9;
        border-radius:10px;
        background:#fff;
      ">
        ${i.img
          ? `<a href="${siteURL}/shop?product=${i.id}" target="_blank" style="flex-shrink:0;">
               <img
                src="${i.img}"
                alt="${i.name}"
                style="width:70px;height:90px;object-fit:cover;border-radius:8px;display:block;"
               />
             </a>`
          : `<a href="${siteURL}/shop?product=${i.id}" target="_blank" style="flex-shrink:0;text-decoration:none;">
               <div style="
                  width:70px;
                  height:90px;
                  background:linear-gradient(160deg,${i.gradient[0]},${i.gradient[1]});
                  border-radius:8px;
                  display:flex;
                  align-items:center;
                  justify-content:center;
                  font-size:20px;
                  color:rgba(255,255,255,0.3);
                  font-style:italic;
                  font-family:Georgia,serif;
               ">${i.label}</div>
             </a>`
        }
        <div>
          <p style="font-weight:700;font-size:15px;margin:0 0 5px;color:#1a1714;">${i.name}</p>
          <p style="color:#9a9188;font-size:12px;margin:0 0 5px;">
            Size: <b>${i.size}</b> &nbsp;|&nbsp; Qty: <b>${i.qty}</b>
          </p>
          <p style="font-weight:700;font-size:14px;margin:0 0 8px;color:#c9a84c;">
            PKR ${(i.price * i.qty).toLocaleString()}
          </p>
          <a
            href="${siteURL}/shop?product=${i.id}"
            target="_blank"
            style="font-size:11px;color:#c9a84c;text-decoration:none;letter-spacing:1px;"
          >
            🔗 View Product
          </a>
        </div>
      </div>
    `).join("");

    // ── Send Email via EmailJS ─────────────────────────────
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          customer_name:    form.name,
          customer_phone:   form.phone,
          customer_address: form.address,
          payment_method:   method.toUpperCase(),
          total:            `PKR ${total.toLocaleString()}`,
          items:            items.map(i => `${i.name} x${i.qty}`).join(", "),
          items_html:       items_html,
        },
        EMAILJS_PUBLIC_KEY
      );
      console.log("✅ Email sent!");
    } catch (err) {
      console.error("❌ Email error:", err);
    }

    setStep("success");
  };

  const handleClose = () => {
    setStep("cart");
    setForm({
      name: "", phone: "", address: "",
      cardNumber: "", expiry: "", cvv: "",
      easypaisa: "", jazzcash: "",
    });
    onClose();
  };

  return (
    <>
      <div className={`cart-overlay ${open ? "open" : ""}`} onClick={handleClose} />
      <aside className={`cart-drawer ${open ? "open" : ""}`}>

        {/* ── CART STEP ───────────────────────────────── */}
        {step === "cart" && (
          <>
            <div className="cart-header">
              <h2 className="cart-title">Your Bag</h2>
              <span className="cart-count">{items.length} item{items.length !== 1 ? "s" : ""}</span>
              <button className="cart-close" onClick={handleClose}>✕</button>
            </div>

            <div className="cart-items">
              {items.length === 0 ? (
                <div className="cart-empty">
                  <span className="empty-icon">🛍</span>
                  <p>Your bag is empty</p>
                  <span>Add some pieces to get started</span>
                </div>
              ) : (
                items.map((item) => (
                  <div className="cart-item" key={item.key}>
                    {item.img
                      ? <img src={item.img} alt={item.name} className="cart-thumb-img" />
                      : <div
                          className="cart-thumb"
                          style={{ background: `linear-gradient(160deg, ${item.gradient[0]}, ${item.gradient[1]})` }}
                        >
                          <span className="cart-thumb-label">{item.label}</span>
                        </div>
                    }
                    <div className="cart-item-info">
                      <p className="cart-item-name">{item.name}</p>
                      <p className="cart-item-meta">Size: {item.size}</p>
                      <p className="cart-item-price">PKR {(item.price * item.qty).toLocaleString()}</p>
                    </div>
                    <div className="cart-item-controls">
                      <div className="qty-wrap">
                        <button className="qty-btn" onClick={() => updateQty(item.key, -1)}>−</button>
                        <span className="qty-val">{item.qty}</span>
                        <button className="qty-btn" onClick={() => updateQty(item.key, 1)}>+</button>
                      </div>
                      <button className="remove-btn" onClick={() => removeFromCart(item.key)}>✕</button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="cart-footer">
                <div className="cart-subtotal">
                  <span>Subtotal</span>
                  <span>PKR {total.toLocaleString()}</span>
                </div>
                <p className="cart-note">Shipping & taxes calculated at checkout</p>
                <button className="checkout-btn" onClick={() => setStep("payment")}>
                  Proceed to Checkout →
                </button>
                <button className="continue-btn" onClick={handleClose}>Continue Shopping</button>
              </div>
            )}
          </>
        )}

        {/* ── PAYMENT STEP ────────────────────────────── */}
        {step === "payment" && (
          <>
            <div className="cart-header">
              <button className="back-btn" onClick={() => setStep("cart")}>← Back</button>
              <h2 className="cart-title">Checkout</h2>
              <button className="cart-close" onClick={handleClose}>✕</button>
            </div>

            <div className="cart-items">
              {/* Order Summary with images */}
              <div className="checkout-summary">
                <span className="section-label">Order Summary</span>
                {items.map((item) => (
                  <div className="summary-row" key={item.key}>
                    <div className="summary-item-left">
                      {item.img
                        ? <img src={item.img} alt={item.name} className="summary-thumb" />
                        : <div
                            className="summary-thumb-gradient"
                            style={{ background: `linear-gradient(160deg, ${item.gradient[0]}, ${item.gradient[1]})` }}
                          >
                            <span>{item.label}</span>
                          </div>
                      }
                      <span>{item.name} × {item.qty}</span>
                    </div>
                    <span>PKR {(item.price * item.qty).toLocaleString()}</span>
                  </div>
                ))}
                <div className="summary-total">
                  <span>Total</span>
                  <span>PKR {total.toLocaleString()}</span>
                </div>
              </div>

              {/* Delivery Info */}
              <div className="checkout-section">
                <span className="section-label">Delivery Details</span>
                <input className="checkout-input" name="name" placeholder="Full Name *" value={form.name} onChange={handleInput} />
                <input className="checkout-input" name="phone" placeholder="Phone Number *" value={form.phone} onChange={handleInput} />
                <textarea className="checkout-input checkout-textarea" name="address" placeholder="Delivery Address *" value={form.address} onChange={handleInput} rows={3} />
              </div>

              {/* Payment Method */}
              <div className="checkout-section">
                <span className="section-label">Payment Method</span>
                <div className="payment-methods">

                  <label className={`payment-option ${method === "cod" ? "active" : ""}`}>
                    <input type="radio" name="method" value="cod" checked={method === "cod"} onChange={() => setMethod("cod")} />
                    <span className="payment-icon">💵</span>
                    <div>
                      <p className="payment-name">Cash on Delivery</p>
                      <p className="payment-desc">Pay when you receive</p>
                    </div>
                  </label>

                  <label className={`payment-option ${method === "easypaisa" ? "active" : ""}`}>
                    <input type="radio" name="method" value="easypaisa" checked={method === "easypaisa"} onChange={() => setMethod("easypaisa")} />
                    <span className="payment-icon">📱</span>
                    <div>
                      <p className="payment-name">Easypaisa</p>
                      <p className="payment-desc">Mobile wallet payment</p>
                    </div>
                  </label>
                  {method === "easypaisa" && (
                    <input className="checkout-input sub-input" name="easypaisa" placeholder="Easypaisa Number *" value={form.easypaisa} onChange={handleInput} />
                  )}

                  <label className={`payment-option ${method === "jazzcash" ? "active" : ""}`}>
                    <input type="radio" name="method" value="jazzcash" checked={method === "jazzcash"} onChange={() => setMethod("jazzcash")} />
                    <span className="payment-icon">📲</span>
                    <div>
                      <p className="payment-name">JazzCash</p>
                      <p className="payment-desc">Mobile wallet payment</p>
                    </div>
                  </label>
                  {method === "jazzcash" && (
                    <input className="checkout-input sub-input" name="jazzcash" placeholder="JazzCash Number *" value={form.jazzcash} onChange={handleInput} />
                  )}

                  <label className={`payment-option ${method === "card" ? "active" : ""}`}>
                    <input type="radio" name="method" value="card" checked={method === "card"} onChange={() => setMethod("card")} />
                    <span className="payment-icon">💳</span>
                    <div>
                      <p className="payment-name">Credit / Debit Card</p>
                      <p className="payment-desc">Visa, Mastercard</p>
                    </div>
                  </label>
                  {method === "card" && (
                    <div className="card-fields">
                      <input className="checkout-input" name="cardNumber" placeholder="Card Number *" maxLength={19} value={form.cardNumber} onChange={handleInput} />
                      <div className="card-row">
                        <input className="checkout-input" name="expiry" placeholder="MM / YY *" maxLength={7} value={form.expiry} onChange={handleInput} />
                        <input className="checkout-input" name="cvv" placeholder="CVV *" maxLength={3} value={form.cvv} onChange={handleInput} />
                      </div>
                    </div>
                  )}

                </div>
              </div>
            </div>

            <div className="cart-footer">
              <div className="cart-subtotal">
                <span>Total</span>
                <span>PKR {total.toLocaleString()}</span>
              </div>
              <button className="checkout-btn" onClick={handleOrder}>
                Place Order →
              </button>
            </div>
          </>
        )}

        {/* ── SUCCESS STEP ────────────────────────────── */}
        {step === "success" && (
          <div className="success-screen">
            <div className="success-icon">✓</div>
            <h2 className="success-title">Order Placed!</h2>
            <p className="success-msg">
              Thank you, <strong>{form.name}</strong>!<br />
              Your order of <strong>PKR {total.toLocaleString()}</strong> has been confirmed.
            </p>
            <p className="success-detail">
              We'll contact you at <strong>{form.phone}</strong> to confirm delivery.
            </p>
            <button className="checkout-btn" style={{ marginTop: "2rem" }} onClick={handleClose}>
              Back to Store
            </button>
          </div>
        )}

      </aside>
    </>
  );
}
