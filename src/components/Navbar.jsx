import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";
import logo from "../assets/logo.jpeg";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="logo-section">
          <img src={logo} alt="logo" className="logo-img" />
          <h1 className="brand-name">Suiting<span>Studio</span></h1>
        </Link>

        <ul className="nav-links">
          <li><NavLink orchid to="/" activeClassName="active">Home</NavLink></li>
          <li><NavLink to="/women" activeClassName="active">Women</NavLink></li>
          <li><NavLink to="/kids" activeClassName="active">Kids</NavLink></li>
          <li className="nav-cta"><Link to="/contact">Contact Us</Link></li>
          
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
