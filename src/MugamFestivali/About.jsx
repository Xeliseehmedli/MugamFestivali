import "./About.css";
import aboutBackground from "../assets/about-backg.jpg";
import aboutComp from "../assets/about-comp.png";
import group from "../assets/group.png";
import festival1 from "../assets/festival1.png";
import festival2 from "../assets/festival2.png";
import festival3 from "../assets/festival3.png";
import festival4 from "../assets/festival4.png";
import festival5 from "../assets/festival5.png";
import festival6 from "../assets/festival6.png";

function About() {
  return (
    <div
      style={{ backgroundImage: `url(${aboutBackground})` }}
      className="about-background"
    >
      <img src={aboutComp} alt="About Top Image" className="about-comp" />
      <header className="about-header-bar">
        <div>
          <h1 className="about">ABOUT</h1>
        </div>
      </header>
      <main className="about-content">
        <div className="about-image-container">
          <img src={group} className="musicians-image" />
          <p className="musicians-text">
            Over recent decades, global efforts to <br />
            safeguard and promote the traditional <br />
            music of Eastern peoples have increasingly <br />
            highlighted the significance of <br />
            Azerbaijanian Mugam.
          </p>
        </div>
        <div className="mugam-text-container">
          <p className="mugam-text">
            This sophisticated art form, grounded in complex modal systems,
            exemplifies <br />
            a musical tradition of profound artistic merit and intercultural
            relevance. Its <br />
            designation on the UNESCO Representative List of the Intangible
            Cultural <br />
            Heritage of Humanity affirms its status as a vital component of the
            world’s <br />
            intangible heritage. <br />
            Initiated by the Heydar Aliyev Foundation in March 2009, the "Space
            of Mugam" <br />
            International Music Festival, held in Baku, has established itself
            as a pivotal <br />
            event in the study and advancement of mugam and related makam <br />
            traditions. The festival’s objectives are threefold: to compile
            contemporary <br />
            data on the state of these interconnected musical forms, to
            reestablish <br />
            historical links among regional and ethnic music cultures, and to
            facilitate <br />
            active creative dialogue among practitioners of these traditions.
          </p>
          <p className="mugam-text2">
            Across its six prior iterations—2009, 2011, 2013, 2015, 2018, and
            2023— <br />
            the festival has convened an extensive cohort of musicians, <br />
            composers, scholars, and cultural advocates, both established and{" "}
            <br />
            emerging, representing diverse regional traditions. The 7th "Space{" "}
            <br />
            of Mugam" International Music Festival thus reinforces its position
            as <br />a critical nexus for the study, preservation, and evolution
            of mugam <br />
            and related musical forms, fostering a rigorous intellectual and{" "}
            <br />
            artistic exchange among global experts and practitioners while{" "}
            <br />
            offering immediate joy to audiences through its vibrant <br />
            performances.
          </p>
        </div>
      </main>
      <footer className="footer-gallery">
        <div className="gallery-container1">
          <img src={festival1} alt="Gallery Image 1" className="gallery-img1" />
          <img src={festival2} alt="Gallery Image 2" className="gallery-img2" />
        </div>
        <div className="gallery-container2">
          <img src={festival3} alt="Gallery Image 3" className="gallery-img3" />
        </div>
        <div className="gallery-container3">
          <img src={festival4} alt="Gallery Image 4" className="gallery-img4" />
          <img src={festival5} alt="Gallery Image 5" className="gallery-img5" />
        </div>
        <div>
          <img src={festival6} alt="Gallery Image 6" className="gallery-img6" />
        </div>
      </footer>
    </div>
  );
}
export default About;
