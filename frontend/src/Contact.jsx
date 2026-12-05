import { useState } from "react";
import { API } from "./api";

export default function Contact() {
  const [status, setStatus] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    setStatus("Sending...");
    try {
      const res = await fetch(`${API}/contact/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (res.status === 429) return setStatus("Too many messages. Please try later.");
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("Message sent!");
    } catch {
      setStatus("Something went wrong. Please try again.");
    }
  }

  return (
    <section id="contact">
      <h2>Contact</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" aria-label="Name" maxLength="100" required />
        <input name="email" type="email" placeholder="Email" aria-label="Email" required />
        <textarea name="message" rows="5" placeholder="Message" aria-label="Message" maxLength="2000" required />
        <button>Send message</button>
      </form>
      <p role="status">{status}</p>
    </section>
  );
}
