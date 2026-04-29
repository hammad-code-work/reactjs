import { useState } from "react";

const images = [
  "https://via.placeholder.com/1200x400?text=SuitingStudio+1",
  "https://via.placeholder.com/1200x400?text=Women+Collection",
  "https://via.placeholder.com/1200x400?text=Kids+Collection"
];

function Slider() {
  const [index, setIndex] = useState(0);

  const next = () => {
    setIndex((index + 1) % images.length);
  };

  const prev = () => {
    setIndex((index - 1 + images.length) % images.length);
  };

  return (
    <div style={{ textAlign: "center", margin: "20px" }}>
      <img src={images[index]} alt="slider" width="100%" />

      <div>
        <button onClick={prev}>Prev</button>
        <button onClick={next}>Next</button>
      </div>
    </div>
  );
}

export default Slider;