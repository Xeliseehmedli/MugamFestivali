import React, { useState } from "react";
import "./Registration.css";
import RegistrationLogo from "../assets/RegistrationLogo.jpg";

import Arrow from "../assets/arrow-right.svg";

function RegistrationForm() {
  const initialData = {
    name: "",
    surname: "",
    citizenship: "",
    dateOfBirth: "",
    placeOfBirth: "",
    countryOfResidence: "",
    educationCenter: "",
    masterTeacher: "",
    category: "",
    specialization: "",
    tradition: "",
    address: "",
    email: "",
    phone: "",
    whatsapp: "",
    photo: null,
    bio: null,
  };

  const [formData, setFormData] = useState(initialData);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validate = () => {
    const newErrors = {};
    for (let key in formData) {
      if (formData[key] === "" || formData[key] === null) {
        newErrors[key] = "Bu sahə boş ola bilməz";
      }
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      console.log("Form göndərildi:", formData);
      alert("Form uğurla göndərildi!");
      setFormData(initialData); // boşalt
      setErrors({});
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="registration-form background-registration"
      style={{ backgroundImage: `url(${RegistrationLogo})` }}
    >
      {" "}
      <div className="header-content">
        <h2 className="form-header">
          Submit your application for registration
        </h2>
        <p className="form-header-text">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been <br />
          the industry's standard dummy text ever since the 1500s, when an
          unknown printer took a galley of{" "}
        </p>
      </div>
      <div className="form-grid ">
        {[
          { label: "Name", name: "name" },
          { label: "Surname", name: "surname" },
          { label: "Citizenship", name: "citizenship" },
          { label: "Date of Birth", name: "dateOfBirth", type: "date" },
          { label: "Place of Birth", name: "placeOfBirth" },
          { label: "Country of Residence", name: "countryOfResidence" },
          { label: "Education/Training Center", name: "educationCenter" },
          { label: "Master/Teacher", name: "masterTeacher" },
          { label: "Category", name: "category" },
          { label: "Specialization", name: "specialization" },
          { label: "Ethnic/Regional Tradition", name: "tradition" },
          { label: "Mailing Address", name: "address" },
          { label: "Email", name: "email" },
          { label: "Phone Number", name: "phone" },
          { label: "WhatsApp Number", name: "whatsapp" },
        ].map((input) => (
          <div key={input.name} className="form-field">
            <label htmlFor={input.name}>{input.label}</label>
            <input
              type={input.type || "text"}
              id={input.name}
              name={input.name}
              value={formData[input.name]}
              onChange={handleChange}
              className={errors[input.name] ? "input-error" : ""}
            />
            {errors[input.name] && (
              <span className="error-text">{errors[input.name]}</span>
            )}
          </div>
        ))}

        <div className="form-field-horizontal photo-upload">
          <label htmlFor="photo">Photo (jpeg, png, webp):</label>

          <div className="upload-area">
            {formData.photo && (
              <img
                src={URL.createObjectURL(formData.photo)}
                alt="Preview"
                className="photo-preview"
              />
            )}

            <label
              className="upload-button yellow-button flex-upload"
              htmlFor="photo"
            >
              <span>Upload file</span>
              <img src={Arrow} alt="arrow icon" />
              <input
                type="file"
                name="photo"
                id="photo"
                accept=".jpeg,.jpg,.png,.webp"
                onChange={handleChange}
                className="hidden-input"
                hidden
              />
            </label>
          </div>

          {errors.photo && <span className="error-text">{errors.photo}</span>}
        </div>

        <div className="form-field-horizontal bio-upload">
          <label htmlFor="bio">Creative Bio (doc, word):</label>

          <div className="upload-area">
            <label
              htmlFor="bio"
              className="upload-button yellow-button flex-upload"
            >
              <span>Upload file</span>
              <img src={Arrow} alt="arrow icon" />
              <input
                type="file"
                name="bio"
                id="bio"
                accept=".doc,.docx"
                onChange={handleChange}
                className="hidden-input"
                hidden
              />
            </label>

            {formData.bio && (
              <span className="file-name">{formData.bio.name}</span>
            )}
          </div>

          {errors.bio && <span className="error-text">{errors.bio}</span>}
        </div>
      </div>
      <button type="sub" className="send-button">
        Send →
      </button>
    </form>
  );
}

export default RegistrationForm;
