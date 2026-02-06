import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h2>Branding Squad</h2>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/services">Services</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><Link to="/admin/login">Admin</Link></li>

        <li><Link to="/login">Login</Link></li>
        <li><Link to="/signup">Sign Up</Link></li>

      </ul>
      <div className="toggle" onClick={() => document.body.classList.toggle("dark")}>
        🌙 / ☀️
      </div>
    </nav>
  );
}

export default Navbar;
