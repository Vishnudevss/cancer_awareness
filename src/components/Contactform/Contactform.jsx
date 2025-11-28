import React, { useState } from "react";
import "./Contactform.css";
const Contactform = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent! (Frontend only)");
  };

  return (
    <div className="continer">
    <div className="form-container">
      <h2>Contact Us</h2>

      <form onSubmit={handleSubmit} className="contact-form">
        <label className="label">Enter Your Name</label>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          required
          onChange={handleChange}
        />

        <label className="label">Enter Your Email</label>
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          required
          onChange={handleChange}
        />

       <label className="label">Message</label>
        <textarea
          name="message"
          placeholder="Your Message"
          required
          onChange={handleChange}
        ></textarea>

        <button type="submit">Send Message</button>
      </form>
    </div>
    <div className="contact_image">
    </div>
    </div>
  );
};

export default Contactform;
