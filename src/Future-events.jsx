import "./Future-events.css";
import MugamFinal from "./assets/mughamfinal.png";
import Line2 from "./assets/Line 2.png";
import Elavet from "./assets/plus.svg";
function FutureEvents() {
  return (
    <div className="Events-content">
      <header className="event-header-bar">
        <h1 className="event-header-text">EVENTS</h1>
        <div className="event-line"></div>
      </header>
      <main>
        <div className="container">
          <div className="future-container">
            <div className="text-block">
              <span className="main-text" id="main-text">
                28 February, 2025
              </span>
            </div>
            <div className="text-block">
              <span className="main-text">
                G. Benjamin: Picture a day <br />
                like this (Lover / Composer’s Assistant)
              </span>
              <br />
              <span className="sub-text">
                Conductor: William Christie <br />
                Director: Calixto Bieito 
              </span>
            </div>
            <div className="text-block">
              <span className="main-text">Haydar Aliyev Center</span> <br />
              <div id="sub-text">
                <span className="sub-text">Baku, Azerbaijan</span>
              </div>
            </div>

            <div className="image">
              <img src={MugamFinal} alt="Example" />
            </div>
          </div>
        </div>
        <div className="line-bar">
          <img src={Line2} alt="Line" className="Line2" />
        </div>
        <div className="add-icon">
          <img src={Elavet} className="add" />
        </div>

        <div className="container">
          <div className="future-container">
            <div className="text-block">
              <span className="main-text" id="main-text">
                28 February, 2025
              </span>
            </div>
            <div className="text-block">
              <span className="main-text">
                G. Benjamin: Picture a day <br />
                like this (Lover / Composer’s Assistant)
              </span>
              <br />
              <span className="sub-text">
                Conductor: William Christie <br />
                Director: Calixto Bieito 
              </span>
            </div>
            <div className="text-block">
              <span className="main-text">Haydar Aliyev Center</span> <br />
              <div id="sub-text">
                <span className="sub-text">Baku, Azerbaijan</span>
              </div>
            </div>

            <div className="image">
              <img src={MugamFinal} alt="Example" />
            </div>
          </div>
        </div>
        <div className="line-bar">
          <img src={Line2} alt="Line" className="Line2" />
        </div>
        <div className="add-icon">
          <img src={Elavet} className="add" />
        </div>

        <div className="container">
          <div className="future-container">
            <div className="text-block">
              <span className=" future-main-text" id="main-text">
                28 February, 2025
              </span>
            </div>
            <div className="text-block">
              <span className=" future-main-text">
                G. Benjamin: Picture a day <br />
                like this (Lover / Composer’s Assistant)
              </span>
              <br />
              <span className="sub-text">
                Conductor: William Christie <br />
                Director: Calixto Bieito 
              </span>
            </div>
            <div className="text-block">
              <span className=" future-main-text">Haydar Aliyev Center</span> <br />
              <div id="sub-text">
                <span className="sub-text">Baku, Azerbaijan</span>
              </div>
            </div>

            <div className="image">
              <img src={MugamFinal} alt="Example" />
            </div>
          </div>
        </div>
        <div className="line-bar">
          <img src={Line2} alt="Line" className="Line2" />
        </div>
        <div className="add-icon">
          <img src={Elavet} className="add" />
        </div>
      </main>
    </div>
  );
}

export default FutureEvents;
