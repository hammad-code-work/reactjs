import { useState, useEffect } from "react";
import "./Hero.css";

const slides = [
  {
    tag: "New Arrivals — SS 2026",
    headline: "Crafted\nfor Elegance",
    sub: "Premium suits & formal wear, tailored to perfection.",
    cta: "Explore Suits",
    bg: "linear-gradient(135deg, #1a1714 0%, #2d2420 60%, #3d2e22 100%)",
    accent: "#c9a84c",
  },
  {
    tag: "Women's Collection",
    headline: "Grace in\nEvery Stitch",
    sub: "Timeless designs for weddings, gatherings & every occasion.",
    cta: "Shop Women",
    bg: "linear-gradient(135deg, #1a1420 0%, #2d1a2e 60%, #4a2040 100%)",
    accent: "#d4a0c0",
  },
  {
    tag: "Kids Party Wear",
    headline: "Little Ones,\nBig Style",
    sub: "Adorable, comfortable styles for your most special moments.",
    cta: "View Kids",
    bg: "linear-gradient(135deg, #0d1a14 0%, #162a1e 60%, #1e3d2a 100%)",
    accent: "#80c9a0",
  },
];

export default function Hero({ setPage, onThemeChange }) {
  const [idx, setIdx] = useState(0);
  const [animating, setAnimating] = useState(false);

 const goTo = (i) => {
  if (animating) return;
  setAnimating(true);
  const next = (i + slides.length) % slides.length;
  setIdx(next);
  onThemeChange(next);
  setTimeout(() => setAnimating(false), 700);
};

  useEffect(() => {
    const t = setInterval(() => goTo(idx + 1), 5000);
    return () => clearInterval(t);
  }, [idx]);

  const s = slides[idx];

  return (
    <section className="hero" style={{ background: s.bg }}>
      <div className="hero-pattern" />

      {/* Decorative rings */}
      <div className="hero-ring hero-ring-1" style={{ borderColor: `${s.accent}22` }} />
      <div className="hero-ring hero-ring-2" style={{ borderColor: `${s.accent}11` }} />

      <div className="hero-inner">
        <div className={`hero-content ${animating ? "fade-out" : "fade-in"}`}>
          <span className="hero-tag" style={{ color: s.accent }}>{s.tag}</span>
          <h1 className="hero-headline" style={{ whiteSpace: "pre-line" }}>{s.headline}</h1>
          <p className="hero-sub">{s.sub}</p>
          <div className="hero-actions">
            <button className="hero-cta" style={{ borderColor: s.accent, color: s.accent }} onClick={() => setPage("shop")}>
              {s.cta}
            </button>
            <button className="hero-secondary" onClick={() => setPage("about")}>
              Our Story
            </button>
          </div>
        </div>

        {/* Slide indicators */}
        <div className="hero-indicators">
          {slides.map((_, i) => (
            <button
              key={i}
              className={`indicator ${i === idx ? "active" : ""}`}
              style={i === idx ? { background: s.accent } : {}}
              onClick={() => goTo(i)}
            />
          ))}
        </div>

        {/* Nav arrows */}
        <div className="hero-nav">
          <button className="hero-arrow" onClick={() => goTo(idx - 1)}>‹</button>
          <button className="hero-arrow" onClick={() => goTo(idx + 1)}>›</button>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="scroll-hint">
        <span>Scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  );
}
