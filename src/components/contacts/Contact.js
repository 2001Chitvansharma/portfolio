import React, { useRef } from "react";
import "./contact.css";
import { FaEnvelope, FaLinkedin, FaPhoneAlt, FaPaperPlane } from "react-icons/fa";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        process.env.REACT_APP_EMAILJS_SERVICE_ID,
        process.env.REACT_APP_EMAILJS_TEMPLATE_ID,
        form.current,
        {
          publicKey: process.env.REACT_APP_EMAILJS_PUBLIC_KEY,
        }
      )
      .then(
        () => {
          alert("✅ Message sent successfully!");
          form.current.reset();
        },
        (error) => {
          alert("❌ Failed to send message");
          console.error(error);
        }
      );
  };

  return (
    <section id="contact-page">
      <div className="contact-card">
        <h1 className="contact-title">Get In Touch</h1>
        <p className="contact-desc">
          Have a project or just want to say hi?  
          Drop a message — I’d love to hear from you.
        </p>

        <form ref={form} onSubmit={sendEmail} className="contact-form">
          <input type="text" name="your_name" placeholder="Your Name" required />
          <input type="email" name="your_email" placeholder="Your Email" required />
          <textarea name="message" rows="5" placeholder="Your Message" required />

          <button type="submit" className="submit-btn">
            <FaPaperPlane /> Send Message
          </button>
        </form>

        <div className="contact-links">
          <a href="mailto:your_e" aria-label="Email">
            <FaEnvelope />
          </a>
          <a
          href={process.env.}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>
          <a href="tel:+91 8872503691" aria-label="Phone">
            <FaPhoneAlt />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
