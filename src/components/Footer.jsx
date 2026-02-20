import "./Footer.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h4 className="footer-title">Experiment-4</h4>
            <p className="footer-description">
              Modern React app with Context API, useReducer, and useMemo optimization.
            </p>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Pages</h4>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#analytics">Analytics</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Technologies</h4>
            <ul className="footer-links">
              <li><a href="#react">React 18</a></li>
              <li><a href="#router">React Router v6</a></li>
              <li><a href="#hooks">Hooks & Context</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Experiment-4 Dashboard. All rights reserved.</p>
          <p className="footer-meta">Built with React | Glassmorphism UI</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
