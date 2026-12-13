"use client";
import { useState } from "react";
import { profile } from "@/lib/data";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`${msg}\n\nFrom: ${name} (${email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <form className="form" onSubmit={submit}>
      <label>Your name<input required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></label>
      <label>Your email<input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" /></label>
      <label>Message<textarea required rows={5} value={msg} onChange={(e) => setMsg(e.target.value)} /></label>
      <button className="btn" type="submit">Send message</button>
    </form>
  );
}
