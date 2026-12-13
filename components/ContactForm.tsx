
"use client";

import { useState, type FormEvent } from "react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [statusType, setStatusType] = useState<"success" | "error" | "">("");

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);
    setStatus("");
    setStatusType("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          message: msg,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Unable to send your message."
        );
      }

      setStatus("Thank you! Your message has been submitted successfully.");
      setStatusType("success");

      // Clear form after successful submission
      setName("");
      setEmail("");
      setMsg("");

    } catch (error) {
      setStatus(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
      setStatusType("error");

    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="form" onSubmit={submit}>
      <label>
        Your name
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="name"
          maxLength={100}
        />
      </label>

      <label>
        Your email
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          maxLength={255}
        />
      </label>

      <label>
        Message
        <textarea
          required
          rows={5}
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          maxLength={5000}
        />
      </label>

      {status && (
        <p
          role="status"
          style={{
            color: statusType === "success" ? "#22c55e" : "#ef4444",
            fontSize: "14px",
          }}
        >
          {status}
        </p>
      )}

      <button
        className="btn"
        type="submit"
        disabled={loading}
      >
        {loading ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
