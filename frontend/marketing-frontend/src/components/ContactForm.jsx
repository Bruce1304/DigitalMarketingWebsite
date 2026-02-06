import { useState } from "react";

function ContactForm() {


  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitForm = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:8080/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    alert("Message sent successfully 🚀");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="contact reveal">
{/*         <h1 style={{ color: "red" }}>CONTACT FORM HERE</h1> */}
      <h2>Contact Us</h2>
      <form onSubmit={submitForm}>
        <input
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          name="email"
          type="email"
          placeholder="Email Address"
          value={form.email}
          onChange={handleChange}
          required
        />
        <textarea
          name="message"
          rows="4"
          placeholder="Your Message"
          value={form.message}
          onChange={handleChange}
        />
        <button className="btn">Send Message</button>
      </form>
    </section>
  );
}

export default ContactForm;










// import { useState } from "react";
//
// function ContactForm() {
//
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     businessName: "",
//     serviceInterested: "",
//     message: ""
//   });
//
//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };
//
//   const submitForm = async (e) => {
//     e.preventDefault();
//
//     await fetch("http://localhost:8080/api/leads", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(form)
//     });
//
//     alert("Thanks! We’ll contact you soon 😄");
//   };
//
//   return (
//     <form onSubmit={submitForm}>
//       <input name="name" placeholder="Name" onChange={handleChange} />
//       <input name="email" placeholder="Email" onChange={handleChange} />
//       <input name="phone" placeholder="Phone" onChange={handleChange} />
//       <input name="businessName" placeholder="Business Name" onChange={handleChange} />
//       <input name="serviceInterested" placeholder="Service Interested" onChange={handleChange} />
//       <textarea name="message" placeholder="Message" onChange={handleChange} />
//       <button type="submit">Submit</button>
//     </form>
//   );
// }
//
// export default ContactForm;
