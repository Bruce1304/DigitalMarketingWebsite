// import ContactForm from "../components/ContactForm";
//
// function Contact() {
//   return (
//     <ContactForm />
//   );
// }
//
// export default Contact;


import { useState } from "react";

function Contact() {

  const [lead, setLead] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setLead({ ...lead, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:8081/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead)
    });

    if (!res.ok) {
      alert("Something went wrong");
      return;
    }

    alert("Thanks! We’ll get back to you soon ✨");
    setLead({ name: "", email: "", message: "" });
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <h2>Contact Us</h2>

        <form onSubmit={submit}>
          <input
            name="name"
            placeholder="Your Name"
            value={lead.name}
            onChange={handleChange}
            required
          />

          <input
            name="email"
            type="email"
            placeholder="Your Email"
            value={lead.email}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="4"
            value={lead.message}
            onChange={handleChange}
            required
          />

          <button type="submit">Send Message</button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
