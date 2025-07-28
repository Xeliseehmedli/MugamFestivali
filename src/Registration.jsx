import "./Registration.css";
import RegistrationLogo from "./assets/RegistrationLogo.jpg";
import ApplicationComp from "./assets/form.jpg";
import Send from "./assets/send-square.svg";
import Arrow from "./assets/arrow-right.svg";
function Registration() {
  return (
    <div className="RegistrationWrapper">
      <div
        style={{ backgroundImage: `url(${RegistrationLogo})` }}
        className="RegistrationLogo-background"
      ></div>
      <img
        src={ApplicationComp}
        alt="ApplicationComp"
        className="ApplicationComp"
      />
      <header className="registration-header-bar">
        <h1 className="header">Submit your application for registration</h1>
        <p className="registration-header-text">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been <br />
          the industry's standard dummy text ever since the 1500s, when an
          unknown printer took a galley of{" "}
        </p>
      </header>
      <div className="FormContainer">
        <main className="registration-main-content">
          <h2 className="form-title">Application form</h2>

          <form className="form-grid">
            <label>
              Name <br />
              <input type="text" name="Name" className="button" />
            </label>

            <label>
              Surname <br />
              <input type="text" name="Surname" className="button" />
            </label>

            <label>
              Citizenship <br />
              <input type="text" name="Citizenship" className="button" />
            </label>

            <label>
              Date of Birth <br />
              <input type="namber" name="Date of Birth" className="button" />
            </label>
            <label>
              Place of Birth <br />
              <input type="text" name="Place of Birth" className="button" />
            </label>
            <label>
              Country of Residence <br />
              <input
                type="text"
                name="Country of Residence"
                className="button"
              />
            </label>

            <label>
              Education/Training Center
              <br />
              <input
                type="text"
                name="Education/Training Center"
                className="button"
              />
            </label>
            <label>
              Master/Teacher <br />
              <input type="text" name="Master/Teacher" className="button" />
            </label>

            <label>
              Category <br />
              <input type="text" name="Category" className="button" />
            </label>

            <label>
              Specialization <br />
              <input type="text" name="Specialization" className="button" />
            </label>
            <label>
              Ethnic/Regional Tradition <br />
              <input
                type="text"
                name="Ethnic/Regional Tradition"
                className="button"
              />
            </label>
            <label>
              Mailing Address <br />
              <input type="text" name="Mailing Address" className="button" />
            </label>

            <label>
              Email <br />
              <input type="email" name="Email" className="button" />
            </label>
            <label>
              Phone Number <br />
              <input type="tel" name="Phone Number" className="button" />
            </label>
            <label>
              WhatsApp Number <br />
              <input type="text" name="WhatsApp Number" className="button" />
            </label>

            <label class="input-wrapper">
              Photo (jpeg, png, webp)
              <img src={Send} class="input-icon" />
              <input
                type="text"
                accept=".jpeg, .png, .webp,.svg"
                className="button"
                id="input-icon"
              />
              <span className="icon-text">Upload file</span>
            </label>

            <label class="input-wrapper">
              Creative Bio (doc, word)
              <img src={Send} class="input-icon" />
              <input
                type="text"
                accept=".jpeg, .png, .webp,.svg"
                className="button"
                id="input-icon"
              />
              <span className="icon-text">Upload file</span>
            </label>

            <button className="send-button">
              <span>Send</span>
              <img src={Arrow} alt="arrow" />
            </button>
          </form>
        </main>
      </div>
    </div>
  );
}
export default Registration;
