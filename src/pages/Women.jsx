import ImageUploader from "../components/ImageUploader";
import "./Pages.css";

import img1 from "../assets/w1.jpeg";
import img2 from "../assets/w2.jpeg";
import img3 from "../assets/w3.jpeg";
import img4 from "../assets/w4.jpeg";

function Women() {
  const womenProducts = [
    { img: img1, name: "Silk Saree", price: "4000PKR" },
    { img: img2, name: "Embroidered Kurta", price: "2800PKR" },
    { img: img3, name: "Evening Gown", price: "2750PKR" },
    { img: img4, name: "Floral Maxi", price: "2500PKR" },
    // Add more items here if you want the slider to actually slide!
  ];

  return (
    <div className="page-container">
      <h1 className="page-title">Women's Collection</h1>
      {/* Passing the women's data to the slider component */}
      <ImageUploader customProducts={womenProducts} />
    </div>
  );
}

export default Women;
