import React from "react";
import "./Contact.css";
export default function Contact() {
  return (
    <div  className="contact min-vh-100 mt-5">
      <div className="d-flex flex-column justify-content-center align-items-center py-3 pt-5">
        <h1 className="pt-5 fw-bolder">CONTACT SECTION</h1>
        <div className="d-flex  justify-content-center align-items-center py-3">
          <div className="empt-div me-4"></div>
          <i className="fa fa-star "></i>
          <div className="empt-div ms-4"></div>
        </div>
      </div>

      <div className="d-flex flex-column justify-content-center align-items-center">
        <div className="form-floating mb-3 w-50">
          <input
            type="text"
            className="form-control"
            id="floatingInput"
            placeholder="UserName"
          />
          <label htmlFor="floatingInput border-">userName</label>
        </div>

        <div className="form-floating mb-3 w-50">
          <input
            type="text"
            className="form-control"
            id="floatingInput"
            placeholder="userAge"
          />
          <label htmlFor="floatingPassword">userAge</label>
        </div>
        <div className="form-floating mb-3 w-50">
          <input
            type="eamil"
            className="form-control"
            id="floatingInput"
            placeholder="userEmail"
          />
          <label htmlFor="floatingPassword">Email</label>
        </div>
        <div className="form-floating w-50">
          <input
            type="password"
            className="form-control"
            id="floatingPassword"
            placeholder="UserPassword"
          />
          <label htmlFor="floatingPassword">Password</label>
        <button type="submit" class="btn mt-4">
          Send Message
        </button>
        </div>
      </div>
    </div>
  );
}
