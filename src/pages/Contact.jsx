import React from "react";
import "./Contact.css";

function Contact() {
  const whatsappNumber = "923001234567"; // Replace with your number
  const whatsappLink = `https://wa.me{whatsappNumber}?text=Hello! I'm interested in Suiting Studio.`;

  return (
    <div className="contact-wrapper">
      <div className="contact-card">
        
        {/* Left Side: Info */}
        <div className="details-panel">
          <h1 className="title">Contact <span>Us</span></h1>
          <p className="description">Reach out to our style consultants for premium suiting inquiries.</p>
          
          <div className="info-list">
            <div className="info-box">
              <span className="label">WhatsApp & Call</span>
              <p className="value">+92 300 6486018</p>
            </div>
            <div className="info-box">
              <span className="label">Email Address</span>
              <p className="value">info.suitingstudio@gmail.com</p>
            </div>
          </div>
        </div>

        {/* Right Side: WhatsApp Link */}
        <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="action-panel">
          <div className="action-content">
            <div className="icon-circle">
              <img src="https://wikimedia.org" alt="WA" width="40" />
            </div>
            <h2>Chat on WhatsApp</h2>
            <p>Direct assistance from our team</p>
            <div className="btn-modern">Start Chat</div>
          </div>
        </a>

      </div>
    </div>
  );
}

export default Contact;
