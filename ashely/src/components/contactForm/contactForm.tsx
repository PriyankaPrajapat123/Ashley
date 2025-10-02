"use client";
import React, { useState } from "react";
import styles from './contactform.module.css';
import ButtonComponent from "../button/button";

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    project: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // 👉 You can integrate API call here
  };

  return (
    <section id="contact" className={`${styles.contactform } mil-p-120-90`}>
      <div className="container">
        {/* Title */}
        <div className="text-center mb-120 text-black">
          <h3 >
            Let’s<span className="mil-thin">Talk</span> 
          </h3>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="row align-items-center" id="contact-form">
          {/* Name */}
          <div className="col-lg-6">
            <input
              type="text"
              name="name"
              placeholder="WHAT’S YOUR NAME"
              value={formData.name}
              onChange={handleChange}
              className="form-control border-0 border-bottom rounded-0 shadow-none"
              required
            />
          </div>

          {/* Email */}
          <div className="col-lg-6">
            <input
              type="email"
              name="email"
              placeholder="YOUR EMAIL"
              value={formData.email}
              onChange={handleChange}
              className="form-control border-0 border-bottom rounded-0 shadow-none"
              required
            />
          </div>

          {/* Project */}
          <div className="col-lg-12">
            <textarea
              name="project"
              placeholder="TELL US ABOUT OUR PROJECT"
              value={formData.project}
              onChange={handleChange}
              rows={4}
              className="form-control border-0 border-bottom rounded-0 shadow-none"
              required
            />
          </div>

          {/* Submit */}
          <div className="col-lg-8">
            <p className="mb-30">
                <span className="text-yellow">
              * 
            </span>
            We promise not to disclose your personal information to third parties.
            </p>
           
          </div>
          <div className="col-lg-4">
            <div className="d-flex text-end justify-content-end ">
               {/* <button type="submit" className="btn btn-warning rounded-pill px-4 py-2 fw-bold">
              SEND MESSAGE <span className="ms-2">➜</span>
            </button> */}
            <ButtonComponent text=" SEND MESSAGE" type="submit" />

            </div>
          </div>
        </form>
      </div>
    </section>
  );
};

export default ContactForm;
