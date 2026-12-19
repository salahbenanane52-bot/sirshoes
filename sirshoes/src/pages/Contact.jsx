
function Contact() {
  function handleSubmit(e) {
    e.preventDefault();
    alert("Your message has been sent!");
  }

  return (
    <div className="contact-container">

      <h1>CONTACT US</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Your Name"
          required
        />

        <input
          type="email"
          placeholder="Your Email"
          required
        />

        <textarea
          placeholder="Your Message"
          required
        />

        <button type="submit">
          Send Message
        </button>

      </form>

    </div>
  );
}

export default Contact;
