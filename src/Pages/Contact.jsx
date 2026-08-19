import { useState } from "react";

function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(formData);

    alert("Message sent successfully!");

    setFormData({
      name: "",
      email: "",
      message: ""
    });
  };

  return (
    <section className="page contact-page">

      <div className="section-title">
        <p>GET IN TOUCH</p>
        <h1>Contact Me</h1>
      </div>

      <div className="contact-container">

        <div className="contact-info">

          <h2>
            Let's work together.
          </h2>

          <p>
            Have a project idea or want to work together?
            Send me a message.
          </p>

          <div className="contact-item">
            📧 ajay17pwr@gmail.com
          </div>

          <div className="contact-item">
            📍 Mangalore, India
          </div>

          <div className="contact-item">
            📱 +91 72047 07489
          </div>

        </div>

        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="6"
            value={formData.message}
            onChange={handleChange}
            required
          />

          <button
            type="submit"
            className="btn primary"
          >
            Send Message
          </button>

        </form>

      </div>

    </section>
  );
}

export default Contact;
