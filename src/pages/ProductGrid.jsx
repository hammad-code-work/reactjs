import "./ProductGrid.css";

function ProductGrid({ products }) {
  const handleAddToCart = (name) => {
    alert(`${name} has been added to your cart!`);
  };

  return (
    <div className="product-grid">
      {products.map((item, i) => (
        <div className="product-card" key={i}>
          <div className="image-box">
            <img src={item.img} alt={item.name} />
          </div>
          <div className="product-info">
            <h3>{item.name}</h3>
            <p className="price">{item.price}</p>
            <button className="cart-btn" onClick={() => handleAddToCart(item.name)}>
              Add to Cart
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductGrid;
