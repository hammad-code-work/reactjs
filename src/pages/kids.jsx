import ImageUploader from "../components/ImageUploader";
import "./Pages.css";

import kid1 from "../assets/kid1.jpeg";
import kid2 from "../assets/kid2.jpeg";
import kid3 from "../assets/kid3.jpeg";
import kid4 from "../assets/kid4.jpeg";
import kid5 from "../assets/kid5.jpeg";

function Kids() {
  const kidsProducts = [
    { img: kid1, name: "Cotton Frock", price: "2750PKR" },
    { img: kid2, name: "Boy's Tuxedo", price: "3450PKR" },
    { img: kid3, name: "Casual Onesie", price: "2800PKR" },
    { img: kid4, name: "Denim Jacket", price: "2200PKR" },
    { img: kid5, name: "Denim Jacket", price: "1900PKR" },
  ];

  return (
    <div className="page-container">
      <h1 className="page-title">Kids' Collection</h1>
      <ImageUploader customProducts={kidsProducts} />
    </div>
  );
}

export default Kids;
