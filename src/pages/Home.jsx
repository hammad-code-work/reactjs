import ImageUploader from "../components/ImageUploader";
import "./Pages.css";

function Home() {
  return (
    <div className="page-container">
      <h1 className="page-title">Featured Collection</h1>
      {/* Home uses the Slider component */}
      <ImageUploader /> 
    </div>
  );
}

export default Home;
