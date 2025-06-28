import { Link } from "react-router-dom";
import { FaLinkedin, FaGithub } from "react-icons/fa"; // ✅ Import icons
import '../css/Navbar.css';
import animation from '../assets/animation.gif';

function Home() {
  return (
    <>
      <nav className="navbar">
        <div className="logo">Sekhar Codes</div>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/reg">Register</Link></li>
          <li><Link to="/log">Login</Link></li>
          <li><Link to="/upd">Update</Link></li>
          <li><Link to="/del">Delete</Link></li>
          <li><Link to="/vall">View All</Link></li>
        </ul>
      </nav>

      <div className="home-content">
        <img src={animation} alt="animation" className="top-right-img" />
        <h1>Welcome to the Home Page</h1>
        <p>Use the navigation bar above to explore.</p>
      </div>

      {/* ✅ Footer Section */}
      <footer className="footer">
        <p>📞 Contact: +91 91105 73442</p>
        <div className="social-links">
          <a href="https://www.linkedin.com/in/MALIPEDDISEKHAR" target="_blank" rel="noopener noreferrer">
            <FaLinkedin /> LinkedIn
          </a>
          <a href="https://github.com/MALIPEDDISEKHAR" target="_blank" rel="noopener noreferrer">
            <FaGithub /> GitHub
          </a>
        </div>
        <p className="rights">© 2025 Sekhar Codes. All rights reserved.</p>
      </footer>
    </>
  );
}

export default Home;
