import "./Footer.css";

export default function Footer({ setPage }) {
  return (
    <footer className="footer">
      <div className="footer-inner">
        {/* Brand */}
        <div className="footer-brand">
          <p className="footer-logo">Suiting Studio</p>
          <p className="footer-tagline">Crafted with care.<br />Worn with pride.</p>
          <div className="footer-socials">
  <a href="https://www.instagram.com/YOUR_USERNAME" target="_blank" rel="noreferrer" className="social-link">Instagram</a>
  <a href="https://www.facebook.com/YOUR_PAGE" target="_blank" rel="noreferrer" className="social-link">Facebook</a>
  <a href="https://wa.me/923001234567" target="_blank" rel="noreferrer" className="social-link">WhatsApp</a>
  <a href="https://www.tiktok.com/@YOUR_USERNAME" target="_blank" rel="noreferrer" className="social-link">TikTok</a>
</div>
        </div>

        {/* Links */}
        <div className="footer-links-group">
          <h4 className="footer-group-title">Shop</h4>
          <ul>
            {["Men","Women","Kids","New Arrivals"].map((l) => (
              <li key={l}><button className="footer-link" onClick={() => setPage("shop")}>{l}</button></li>
            ))}
          </ul>
        </div>

        <div className="footer-links-group">
          <h4 className="footer-group-title">Help</h4>
          <ul>
            {["Size Guide","Shipping Info","Returns","Contact Us"].map((l) => (
              <li key={l}><button className="footer-link">{l}</button></li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div className="footer-newsletter">
          <h4 className="footer-group-title">Stay in the Loop</h4>
          <p>Get new arrivals & exclusive offers.</p>
          <div className="newsletter-form">
            <input type="email" placeholder="Your email" className="newsletter-input" />
            <button className="newsletter-btn">→</button>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer-bar">
        <p>© 2026 Suiting Studio. All rights reserved.</p>
        <p>Made with ♥ in Pakistan</p>
      </div>
    </footer>
  );
}
