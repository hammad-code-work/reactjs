import { useState } from "react";
import "./ImageUploader.css";

// Default imports for the Home Page
import img1 from "../assets/img1.jpeg";
import img2 from "../assets/img2.jpeg";
import img3 from "../assets/img3.jpeg";
import img4 from "../assets/img4.jpeg";

function ImageUploader({ customProducts }) {
  // ✅ If customProducts are passed via props, use them. 
  // Otherwise, use the default Home page products.
  const defaultProducts = [
    { img: img1, name: "Elegant Suit", price: "3550PKR" },
    { img: img2, name: "Kids Party Wear", price: "3200PKR" },
    { img: img3, name: "Casual Dress", price: "2500PKR" },
    { img: img4, name: "Winter Collection", price: "4000PKR" },
  ];

  const products = customProducts || defaultProducts;

  const [start, setStart] = useState(0);

  // Logic for the slider
  const next = () => {
    if (start + 4 < products.length) {
      setStart(start + 1);
    }
  };

  const prev = () => {
    if (start > 0) {
      setStart(start - 1);
    }
  };

  // Function for the "Add to Cart" button
  const handleAddToCart = (name) => {
    alert(`${name} has been added to your cart!`);
  };

  const visibleProducts = products.slice(start, start + 4);

  return (
    <div className="slider-wrapper">
      <div className="slider-container">
        {/* Only show Prev button if not at the start */}
        <button 
          onClick={prev} 
          className={`nav-btn ${start === 0 ? "disabled" : ""}`}
        >
          ‹
        </button>

        <div className="slider">
          {visibleProducts.map((item, i) => (
            <div className="card" key={i}>
              <img src={item.img} alt={item.name} />

              <div className="product-info">
                <h3>{item.name}</h3>
                <p className="price">{item.price}</p>
                <button 
                  className="cart-btn" 
                  onClick={() => handleAddToCart(item.name)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Only show Next button if there are more products to see */}
        <button 
          onClick={next} 
          className={`nav-btn ${start + 4 >= products.length ? "disabled" : ""}`}
        >
          ›
        </button>
      </div>
    </div>
  );
}

export default ImageUploader;
