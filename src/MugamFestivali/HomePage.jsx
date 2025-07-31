import "./HomePage.css";
import logo from "../assets/logo.svg";
import backgroundImage from "../assets/background.jpg";
function HomePage() {
  return (
    <div
      className="backgroundImage"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <header className="header-bar">
        <div className="logo-section">
          <img src={logo} alt="logo" className="logo" />
        </div>

        <div className="member-section">
          <p className="header-container">BECOME A MEMBER</p>
        </div>

        <div className="menu-section">
          <p className="header-right-container">MENYU</p>
        </div>
      </header>
    
      <div className="main-content">
        <h1 className="space-container">Space of Mugam</h1>
        <p className="hero-subtitle">International music festival</p>
</div>
        <footer className="footer-bar">
          <div className="footer-line"></div>
          <div className="footer-content">
            <div className="footer-container">
              <p className="footer-text">17 june - 22 june 2025</p>
            </div>

            <div className="footer-text-container">
              <p className="scroll-text">Scroll for more</p>
            </div>
          </div>
        </footer>
      
      
    </div>
  );
}
export default HomePage;
