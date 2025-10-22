import React, { useRef } from 'react';
import emailjs from '@emailjs/browser';
import './Contact.css';

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      'service_udyhzu9',
      'template_qioz26b',
      form.current,
      'Jy27XsQhWrFkeWrzI'
    ).then(
      () => {
        alert('Message sent successfully!');
        form.current.reset();
      },
      (error) => {
        alert('Failed to send message. Please try again.');
        console.error(error);
      }
    );
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-blur-deco"></div> 
      <div className="contact-container">
        <div className="contact-left">
          <p className="section-subtitle">Get in Touch</p>
          <h2 className="section-title">Contact Me</h2>
          <p className="contact-description">
            You can always reach out to me via my mail, or if you’d like to discuss in some less formal mediums,
            you can reach out to me via my socials:
            <a href="https://www.instagram.com/greciadevich/" target="_blank" rel="noreferrer"> Instagram</a>, 
            <a href="https://www.linkedin.com/in/greciadevich/" target="_blank" rel="noreferrer"> LinkedIn</a>.
          </p>

          <div className="contact-socials">
            <a href="mailto:hello@greciadevich.com" className="contact-email">
              hello@greciadevich.com
            </a>
          </div>
        </div>

        <form ref={form} onSubmit={sendEmail} className="contact-right">
          <label htmlFor="name">Your name</label>
          <input type="text" name="user_name" id="name" placeholder="Pedro" required />

          <label htmlFor="email">Your email</label>
          <input type="email" name="user_email" id="email" placeholder="pedro@gmail.com" required />

          <label htmlFor="subject">Subject</label>
          <input type="text" name="subject" id="subject" placeholder="Just saying hi" required />

          <label htmlFor="message">Message</label>
          <textarea name="message" id="message" rows="5" placeholder="Let's talk about..." required></textarea>

          <button type="submit" className="send-btn">Send Message</button>
        </form>
      </div>
    </section>
  );
};

export default Contact;