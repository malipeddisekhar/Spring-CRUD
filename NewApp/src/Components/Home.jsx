import { Link } from "react-router-dom";
import { FaLinkedin, FaGithub, FaJava, FaPython, FaReact, FaDatabase } from "react-icons/fa";
import { SiSpringboot, SiMysql, SiMongodb } from "react-icons/si";
import '../css/Navbar.css';
import animation from '../assets/animation.gif';

function Home() {
  return (
    <>
      <nav className="navbar">
        <Link to="/" className="logo">Code With Sekhar</Link>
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
        
        <div className="hero-section">
          <h1>Welcome! I'm Sekhar</h1>
          <p className="subtitle">Full Stack Developer | Java Enthusiast | Problem Solver</p>
        </div>

        {/* About Me Section */}
        <div className="about-section">
          <h2>About Me</h2>
          <p>
            I am a passionate and dedicated Full Stack Developer with expertise in building 
            robust web applications. I specialize in Java-based backend development using Spring Boot 
            and modern frontend technologies like React.js. With a strong foundation in both SQL and 
            NoSQL databases, I create efficient, scalable solutions that solve real-world problems.
          </p>
          {/* <p>
            My journey in software development is driven by curiosity and a commitment to excellence. 
            I believe in writing clean, maintainable code and following best practices. Whether it's 
            designing RESTful APIs, crafting responsive user interfaces, or optimizing database queries, 
            I bring dedication and attention to detail to every project.
          </p>
          <p>
            I'm constantly exploring new technologies and frameworks to expand my skill set. 
            When I'm not coding, you'll find me contributing to open-source projects, learning about 
            cloud computing, or sharing knowledge with the developer community. I'm always eager to 
            collaborate on innovative projects and take on new challenges.
          </p> */}
        </div>

        {/* Skills Section */}
        <div className="skills-section">
          <h2>Technical Skills</h2>
          <div className="skills-grid">
            <div className="skill-card">
              <FaJava className="skill-icon" />
              <h3>Java</h3>
              <p>Core Java, OOP</p>
            </div>
            <div className="skill-card">
              <SiSpringboot className="skill-icon" />
              <h3>Spring Boot</h3>
              <p>REST APIs, MVC</p>
            </div>
            <div className="skill-card">
              <FaReact className="skill-icon" />
              <h3>React JS</h3>
              <p>Hooks, Components</p>
            </div>
            <div className="skill-card">
              <FaPython className="skill-icon" />
              <h3>Python</h3>
              <p>Scripting, Automation</p>
            </div>
            <div className="skill-card">
              <SiMysql className="skill-icon" />
              <h3>MySQL</h3>
              <p>Database Design</p>
            </div>
            <div className="skill-card">
              <SiMongodb className="skill-icon" />
              <h3>MongoDB</h3>
              <p>NoSQL Database</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Section */}
      <footer className="footer">
        <p>📞 Contact: +91 91105 73442</p>
        <div className="social-links">
          <a href="https://www.linkedin.com/in/malipeddi-sekhar-08650630b/" target="_blank" rel="noopener noreferrer">
            <FaLinkedin /> LinkedIn
          </a>
          <a href="https://github.com/MALIPEDDISEKHAR" target="_blank" rel="noopener noreferrer">
            <FaGithub /> GitHub
          </a>
        </div>
        <p className="rights">© 2025 Malipeddi Sekhar. All rights reserved.</p>
      </footer>
    </>
  );
}

export default Home;
