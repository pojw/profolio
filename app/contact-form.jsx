"use client";

import { useEffect, useRef, useState } from "react";

export default function ContactForm() {
  const [buttonText, setButtonText] = useState("Send");
  const timer = useRef(null);
  const sending = buttonText === "Sending…";

  useEffect(() => () => clearTimeout(timer.current), []);

  function handleSubmit(event) {
    event.preventDefault();
    if (timer.current !== null) return;

    const form = event.currentTarget;
    setButtonText("Sending…");
    timer.current = setTimeout(() => {
      form.reset();
      setButtonText("Sent!");
      timer.current = null;
    }, 2000);
  }

  return (
    <form className="message-form" onSubmit={handleSubmit} onChange={() => setButtonText("Send")}>
      <label htmlFor="sender-email">Your email</label>
      <input id="sender-email" name="email" type="email" autoComplete="email" readOnly={sending} required />
      <label htmlFor="sender-message">Message</label>
      <textarea id="sender-message" name="message" rows={5} readOnly={sending} required />
      <button type="submit" disabled={sending} aria-live="polite">{buttonText}</button>
    </form>
  );
}
