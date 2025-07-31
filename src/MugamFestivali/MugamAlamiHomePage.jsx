import "./MugamAlamiHomePage.css";

import symbolic from "../assets/symbolic1.svg";
import symbolic2 from "../assets/symbolic2.svg";
import musicialgroup from "../assets/musicialgroup.png";
import city from "../assets/city.png";
import news from "../assets/News hover.png";
import room from "../assets/room.png";
import cubic from "../assets/cubic.svg";
import blackbackground from "../assets/blackbackground.png";
import logo from "../assets/logo.svg";
import call from "../assets/call.svg";
import location from "../assets/location.svg";

function MugamAlamiHomePage() {
  return (
    <div>
      <header className="mugam-header-bar">
        <h1 className="mugam-header-text">Parteners</h1>
        <div className="mugam-line"></div>
        <div className="header-symbolic">
          <div className="PartnerLogos">
            <img src={symbolic} />
            <img src={symbolic2} />
          </div>
          <div className="PartnerLogos">
            <img src={symbolic} />
            <img src={symbolic2} />
          </div>
          <div className="PartnerLogos">
            <img src={symbolic} />
            <img src={symbolic2} />
          </div>
          <div className="PartnerLogos">
            <img src={symbolic} />
            <img src={symbolic2} />
          </div>
        </div>
      </header>
      <main>
        <div className="mugam-main-content ">
          <h1 className="mugam-main-text">NEWS</h1>
          <div className=" news-line"></div>
        </div>

        <div className="main">
          <div>
            <div className="news-image">
              <img src={news} />
            </div>

            <div className="news-text">
              <img src={cubic} className="cubic" />
              <span className="news-header">ANNOUNCMENT</span>
              <p className="announcment">
                Lorem Ipsum is simply dummy text of <br />
                the printing and typesetting industry. <br />
                Lorem Ipsum has been
              </p>
            </div>
          </div>
          <div>
            <div className="news-content">
              <div className="news-image">
                <img src={city} />
              </div>

              <div className="news-text">
                <img src={cubic} className="cubic" />
                <span className="news-header">ANNOUNCMENT</span>
                <p className="announcment">
                  Lorem Ipsum is simply dummy text of <br />
                  the printing and typesetting <br />
                </p>
              </div>
            </div>
          </div>
          <div className="news-content">
            <div className="news-image">
              <img src={room} />
            </div>

            <div className="news-text">
              <img src={cubic} className="cubic" />
              <span className="news-header">ANNOUNCMENT</span>
              <p className="announcment">
                Lorem Ipsum is simply dummy text of <br />
                the printing and typesetting industry <br /> Lorem
              </p>
            </div>
          </div>
          <div className="news-content">
            <div className="news-image">
              <img src={musicialgroup} />
            </div>

            <div className="news-text">
              <img src={cubic} className="cubic" />
              <span className="news-header">ANNOUNCMENT</span>
              <p className="announcment">
                Lorem Ipsum is simply dummy text of <br />
                the printing
              </p>
            </div>
          </div>
        </div>
      </main>
      <footer>
        <div
          style={{ backgroundImage: `url(${blackbackground})` }}
          className="background"
        >
          <div className="mugam-footer-content">
            <div className="mugam-logo">
              <img src={logo} />{" "}
            </div>
            <div className="link-contact">
              <div className="footer-section1">
                <h4 className="footer-title">Links</h4>
                <div className="footer-link">
                  <p>About</p>
                  <p>Events</p>
                  <p>Media</p>
                  <p>News</p>
                </div>
              </div>
            </div>
            <div className="footer-section2">
              <h4 className="footer-title">Contact</h4>
              <p>
                <img src={call} className="call-icon" />
                +994 50 123 4567{" "}
              </p>
              <p className="number">+994 55 123 4567</p>
              <p className="mail">mail@spaceofmugam.com</p>
              <p className="location">
                <img src={location} className="location-icon" />
                AZ1000, Bakı, Səbail r., Ü. Hacıbəyli, 84
              </p>
            </div>
          </div>
        </div>

        <div
          style={{ backgroundImage: `url(${blackbackground})` }}
          className="blackbackground"
        >
          <div className="footer-bottom">
            <div className="social-links">
              <p className="follow-label">FOLLOW US:</p>
              <p>FACEBOOK</p>
              <p>INSTAGRAM</p>
              <p>YOUTUBE</p>
            </div>

            <div className="copyright">© 2025. All rights reserved</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
export default MugamAlamiHomePage;
