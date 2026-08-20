function Contact() {
  return (
    <div className="page">
      <h1>Contact Me</h1>

      <form className="contact-form">
        <label>Name</label>

        <input
          type="text"
          placeholder="Enter your name"
        />

        <label>Email</label>

        <input
          type="email"
          placeholder="Enter your email"
        />

        <label>Message</label>

        <textarea
          placeholder="Write your message"
          rows="5"
        ></textarea>

        <button type="submit">
          Send
        </button>
      </form>
    </div>
  );
}

export default Contact;