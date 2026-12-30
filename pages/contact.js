import { useState } from "react";
import styles from "../styles/Portfolio.module.css";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, message })
    });
    const data = await res.json();
    setStatus(data.message);
    if (res.ok) {
      setName("");
      setEmail("");
      setMessage("");
    }
  }

  return (
    <div>
      <h1>Contact Me</h1>
      <p style={{ marginTop: "8px" }}>Email: alex@example.com</p>

      <form onSubmit={handleSubmit} className={styles.card} style={{ marginTop: "16px" }}>
        <div className={styles.formGroup}>
          <label>Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div className={styles.formGroup}>
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className={styles.formGroup}>
          <label>Message</label>
          <textarea
            rows="4"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />
        </div>
        <button type="submit" className={styles.btn}>
          Send Message
        </button>
        {status && <p style={{ marginTop: "12px" }}>{status}</p>}
      </form>
    </div>
  );
}
