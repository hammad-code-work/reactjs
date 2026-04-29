import { HashRouter, Routes, Route } from "react-router-dom"; // Changed this line
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Women from "./pages/Women";
import Kids from "./pages/Kids";
import Contact from "./pages/Contact";

function App() {
  return (
    /* Changed BrowserRouter to HashRouter below */
    <HashRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/women" element={<Women />} />
        <Route path="/kids" element={<Kids />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
    </HashRouter>
  );
}

export default App;
