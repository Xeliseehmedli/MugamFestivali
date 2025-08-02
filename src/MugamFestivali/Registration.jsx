import { useForm } from "react-hook-form";
import "./Registration.css";
import RegistrationLogo from "../assets/RegistrationLogo.jpg";

import Arrow from "../assets/arrow-right.svg";

 function RegistrationForm() {
  const {
    register,
    handleSubmit,
     
    watch,

    formState: { errors },
  } = useForm();
  const photo = watch("photo");
   const bio = watch("bio");
  const onSubmit = (data) => {
    console.log("Gonderilen data", data);
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)}
     className="registration-form background-registration"
      style={{ backgroundImage: `url(${RegistrationLogo})` }}>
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
      <div>
        <label>Name</label>
        <input {...register("name", { required: "Name vacibdir" })} />
        {errors.name && <p style={{ color: "red" }}>{errors.name.message}</p>}
      </div>
      <div>
        <label> Surname</label>
        <input {...register("surname", { required: "Surname vacibdir" })} />
        {errors.surname && (
          <p style={{ color: "red" }}>{errors.surname.message} </p>
        )}
      </div>
      <div>
        <label>Citizenship</label>
        <input
          {...register("citizenship", { required: "Citizenship vacibdir" })}
        />
        {errors.citizenship && (
          <p style={{ color: "red" }}> {errors.citizenship.message} </p>
        )}
      </div>
      <div>
        <label>Date of Birth</label>
        <input
          type="number"
          {...register("DateofBirth", {
            required: "DateofBirth vacibdir",
            min: { value: 1, message: "Yaş 1-dən böyük olmalıdır" },
          })}
        />
        {errors.DateofBirth && (
          <p style={{ color: "red" }}> {errors.DateofBirth.message} </p>
        )}
      </div>
      <div>
        <label>Place of Birth</label>
        <input
          {...register("PlaceofBirth", { required: "Place of Birth vacibdir" })}
        />
        {errors.PlaceofBirth && (
          <p style={{ color: "red" }}> {errors.PlaceofBirth.message} </p>
        )}
      </div>
      <div>
        <label>Country of Residence</label>
        <input
          {...register("CountryofResidence", {
            required: "Country of Residence vacibdir",
          })}
        />
        {errors.CountryofResidence && (
          <p style={{ color: "red" }}>{errors.CountryofResidence.message}</p>
        )}
      </div>
      <div>
        <label>Education/Training Center</label>
        <input
          {...register("EducationTrainingCenter", {
            required: "Education/Training Center vacibdir",
          })}
        />
        {errors.EducationTrainingCenter && (
          <p style={{ color: "red" }}>
            {errors.EducationTrainingCenter.message}
          </p>
        )}
      </div>
      <div>
        <label>Master/Teacher</label>
        <input
          {...register("MasterTeacher", { required: "MasterTeacher vacibdir" })}
        />
        {errors.MasterTeacher && (
          <p style={{ color: "red" }}>{errors.MasterTeacher.message}</p>
        )}
      </div>
      <div>
        <label>Category</label>
        <input {...register("Category", { required: "Category" })} />
        {errors.Category && (
          <p style={{ color: "red" }}>{errors.Category.message}</p>
        )}
      </div>
      <div>
        <label>Specialization</label>
        <input
          {...register("Specialization", {
            required: "Specialization vacibdir",
          })}
        />
        {errors.Specialization && (
          <p style={{ color: "red" }}>{errors.Specialization.message}</p>
        )}
      </div>
      <div>
        <label>Ethnic/Regional Tradition</label>
        <input
          {...register("EthnicRegionalTradition", {
            required: "EthnicRegionalTradition vacibdir",
          })}
        />
        {errors.EthnicRegionalTradition && (
          <p style={{ color: "red" }}>
            {errors.EthnicRegionalTradition.message}
          </p>
        )}
      </div>
      <div>
        <label>Mailing Address</label>
        <input
          {...register("mailingAddress", {
            required: "Mailing Address vacibdir",
            minLength: { value: 10, message: "Çox qısa mailing address" },
          })}
        />
        {errors.mailingAddress && (
          <p style={{ color: "red" }}>{errors.mailingAddress.message}</p>
        )}
      </div>

  <div>
  <label>Email</label>
  <input
    type="email"
    {...register("email", {
      required: "Email vacibdir",
      pattern: {
        value: /^\S+@\S+\.\S+$/,
        message: "Düzgün email formatı deyil",
      },
    })}
  />
  {errors.email && (
    <p style={{ color: "red" }}>{errors.email.message}</p>
  )}
</div>

      <div>
        <label>Phone Number </label>
        <input 
        type="number"
          {...register("PhoneNumber", {
            required: "PhoneNumber vacibdir",
          })}
        />
        {errors.PhoneNumber && (
          <p style={{ color: "red" }}>
            {errors.PhoneNumber.message}
          </p>
        )}
      </div>
      <div>
        <label>WhatsApp Number</label>
        <input
        type="number"
          {...register("WhatsAppNumber", {
            required: "WhatsApp Number vacibdir",
          })}
        />
        {errors.WhatsAppNumber && (
          <p style={{ color: "red" }}>
            {errors.WhatsAppNumber.message}
          </p>
        )}
        </div>
        <div className="form-field-horizontal photo-upload">
        <label htmlFor="photo">Photo (jpeg, png, webp):</label>

        <div className="upload-area">
          {photo && photo[0] && (
            <img
              src={URL.createObjectURL(photo[0])}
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
              id="photo"
              accept=".jpeg,.jpg,.png,.webp"
              {...register("photo", {
                required: "Şəkil yükləmək vacibdir",
              
              })}
              className="hidden-input"
              hidden
            />
          </label>
        </div>

        {errors.photo && (
          <span className="error-text">{errors.photo.message}</span>
        )}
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
              id="bio"
              accept=".doc,.docx"
              {...register("bio", {
                required: "Bio faylı vacibdir",
              
              })}
              hidden
              className="hidden-input"
            />
          </label>

         
          {bio && bio[0] && (
            <span className="file-name">{bio[0].name}</span>
          )}
        </div>

        {errors.bio && (
          <span className="error-text">{errors.bio.message}</span>
        )}
      </div>
             


        
      
      </div>
      <button type="submit" className="send-button">Send →</button>
    </form>
  );
}

export default RegistrationForm;








































  