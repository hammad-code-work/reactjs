import { useState, useEffect } from "react";
import "./ProductModal.css";

export default function ProductModal({ product, onClose, addToCart }) {
  const [size, setSize] = useState(product.sizes[0]);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const handleAdd = () => {
    addToCart(product, size);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>

        <div className="modal-content">
          {/* Image */}
          <div className="modal-media">
            {product.img ? (
              <img src={product.img} alt={product.name} />
            ) : (
              <div
                className="modal-placeholder"
                style={{ background: `linear-gradient(160deg, ${product.gradient[0]}, ${product.gradient[1]})` }}
              >
                <span className="modal-placeholder-label">{product.label}</span>
              </div>
            )}
            {product.tag && <span className="modal-tag">{product.tag}</span>}
          </div>

          {/* Info */}
          <div className="modal-info">
            <span className="modal-cat">{product.category}</span>
            <h2 className="modal-name">{product.name}</h2>
            <p className="modal-price">PKR {product.price.toLocaleString()}</p>
            <p className="modal-desc">{product.desc}</p>

            {/* Size picker */}
            <div className="modal-sizes">
              <span className="modal-label">Select Size</span>
              <div className="size-options">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    className={`size-btn ${size === s ? "active" : ""}`}
                    onClick={() => setSize(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Add to cart */}
            <button
              className={`modal-add-btn ${added ? "added" : ""}`}
              onClick={handleAdd}
            >
              {added ? "✓ Added to Cart" : "Add to Cart"}
            </button>

            {/* Details */}
            <div className="modal-details">
              <div className="detail-item">
                <span>Material</span>
                <span>Premium Fabric Blend</span>
              </div>
              <div className="detail-item">
                <span>Delivery</span>
                <span>3–5 Business Days</span>
              </div>
              <div className="detail-item">
                <span>Returns</span>
                <span>7-Day Easy Return</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
