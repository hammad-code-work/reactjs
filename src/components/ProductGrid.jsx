import { useState } from "react";
import { products } from "../data/products";
import "./ProductGrid.css";

const categories = ["all", "women", "kids"];

export default function ProductGrid({ category, setCategory, onSelect, addToCart, fullPage }) {
  const [hovered, setHovered] = useState(null);

  const filtered = category === "all" ? products : products.filter((p) => p.category === category);

  return (
    <section className={`grid-section ${fullPage ? "full-page" : ""}`}>
      <div className="grid-inner">
        {/* Header */}
        <div className="grid-header">
          <div className="grid-title-wrap">
            <span className="grid-eyebrow">Curated Collection</span>
            <h2 className="grid-title">Our Products</h2>
          </div>
          <div className="grid-filters">
            {categories.map((c) => (
              <button
                key={c}
                className={`filter-btn ${category === c ? "active" : ""}`}
                onClick={() => setCategory(c)}
              >
                {c.charAt(0).toUpperCase() + c.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="products-grid">
          {filtered.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              hovered={hovered === p.id}
              onHover={() => setHovered(p.id)}
              onLeave={() => setHovered(null)}
              onSelect={onSelect}
              addToCart={addToCart}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product, hovered, onHover, onLeave, onSelect, addToCart }) {
  return (
    <div
      className={`pcard ${hovered ? "hovered" : ""}`}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      {/* Image */}
      <div className="pcard-media" onClick={() => onSelect(product)}>
        {product.img ? (
          <img src={product.img} alt={product.name} className="pcard-img" />
        ) : (
          <div
            className="pcard-placeholder"
            style={{ background: `linear-gradient(160deg, ${product.gradient[0]}, ${product.gradient[1]})` }}
          >
            <span className="pcard-label">{product.label}</span>
          </div>
        )}
        {product.tag && <span className="pcard-tag">{product.tag}</span>}
        <div className="pcard-overlay">
          <button className="quick-view" onClick={() => onSelect(product)}>Quick View</button>
        </div>
      </div>

      {/* Body */}
      <div className="pcard-body">
        <span className="pcard-cat">{product.category}</span>
        <h3 className="pcard-name">{product.name}</h3>
        <div className="pcard-footer">
          <span className="pcard-price">PKR {product.price.toLocaleString()}</span>
          <button
            className="pcard-cart-btn"
            onClick={() => addToCart(product, product.sizes[0])}
          >
            + Add
          </button>
        </div>
      </div>
    </div>
  );
}
