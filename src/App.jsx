
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductGrid from "./components/ProductGrid";
import ProductModal from "./components/ProductModal";
import Cart from "./components/Cart";
import Footer from "./components/Footer";
import "./App.css";

export default function App() {
const [page, setPage] = useState("home");

const navigate = (p) => {
  setPage(p);
  window.scrollTo({ top: 0, behavior: "smooth" });
};
//Press refresh and go back to the top
useEffect(() => {
  window.scrollTo({ top: 0, behavior: "smooth" });
}, [page]);
  const [heroTheme, setHeroTheme] = useState(0);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [category, setCategory] = useState("all");

  const addToCart = (product, size) => {
    setCart((prev) => {
      const key = `${product.id}-${size}`;
      const exists = prev.find((i) => i.key === key);
      if (exists) return prev.map((i) => i.key === key ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, size, qty: 1, key }];
    });
    setCartOpen(true);
  };

  const removeFromCart = (key) => setCart((prev) => prev.filter((i) => i.key !== key));
  const updateQty = (key, delta) => setCart((prev) =>
    prev.map((i) => i.key === key ? { ...i, qty: Math.max(1, i.qty + delta) } : i)
  );
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

 return (
  <div className="app" data-theme={heroTheme}>
    <Navbar
  cartCount={cartCount}
  onCartOpen={() => setCartOpen(true)}
  page={page}
  setPage={navigate}
/>

      {page === "home" && (
        <>
     <Hero setPage={navigate} onThemeChange={setHeroTheme} />
        <ProductGrid
  category={category}
  setCategory={setCategory}
  onSelect={setSelectedProduct}
  addToCart={addToCart}
  setPage={navigate}
/>
        </>
      )}

      {page === "shop" && (
        <ProductGrid
          category={category}
          setCategory={setCategory}
          onSelect={setSelectedProduct}
          addToCart={addToCart}
          fullPage
        />
      )}

      {page === "about" && <AboutPage />}

    <Footer setPage={navigate} />

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          addToCart={addToCart}
        />
      )}

      <Cart
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        removeFromCart={removeFromCart}
        updateQty={updateQty}
        total={cartTotal}
      />
    </div>
  );
}

function AboutPage() {
  return (
    <section className="about-page">
      <div className="about-hero">
        <span className="about-label">Est. 2018</span>
        <h1 className="about-title">Suiting Studio</h1>
        <p className="about-desc">
          We believe every stitch tells a story. From premium suiting fabric sourced
          across Pakistan to hand-finished embroidery — each piece is crafted with
          obsessive attention to detail.
        </p>
      </div>
      <div className="about-grid">
        {["Premium Fabrics","Expert Tailoring","Timeless Design","Fast Delivery"].map((t, i) => (
          <div className="about-card" key={i}>
            <span className="about-card-num">0{i + 1}</span>
            <h3>{t}</h3>
            <p>Uncompromising quality in every aspect of our craft and service.</p>
          </div>
        ))}
      </div>
    </section>
  );
}
