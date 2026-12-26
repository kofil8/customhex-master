"use client";

import { useEffect, useRef, useState } from "react";

type NewsletterFormProps = {
  variant?: "footer" | "sidebar";
};

export function NewsletterForm({ variant = "footer" }: NewsletterFormProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setStatus("error");
      return;
    }
    setStatus("success");
    setEmail("");
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("idle"), 5000);
  };

  if (variant === "sidebar") {
    return (
      <div className="footer-form w-form">
        <form onSubmit={handleSubmit} noValidate>
          <div className="subscribe-field">
            <input
              className="subscribe-text-field w-input"
              maxLength={256}
              name="Email"
              placeholder="Email Address..."
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status === "error") setStatus("idle");
              }}
              aria-label="Email address"
              required
            />
            <button
              type="submit"
              aria-label="Subscribe"
              className="submit-button w-button"
              style={{
                background: "transparent",
                border: 0,
                padding: 0,
                color: "#1c1a1e",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                <path
                  d="M1 9L9 1M9 1C7.22222 1.33333 3.33333 2 1 1M9 1C8.66667 2.66667 8 6.33333 9 9"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
          {status === "success" ? (
            <div role="status" className="w-form-done" style={{ marginTop: "8px", padding: "10px 14px", borderRadius: "8px", fontSize: "14px" }}>
              Thank you. Your message has been received.
            </div>
          ) : null}
          {status === "error" ? (
            <div role="alert" className="w-form-fail" style={{ marginTop: "8px", padding: "10px 14px", borderRadius: "8px", fontSize: "14px" }}>
              Please enter a valid email address.
            </div>
          ) : null}
        </form>
      </div>
    );
  }

  return (
    <div className="footer-form w-form">
      <form onSubmit={handleSubmit} noValidate>
        <div className="form">
          <input
            className="footer-text-field w-input"
            maxLength={256}
            name="Email"
            placeholder="Email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status === "error") setStatus("idle");
            }}
            aria-label="Email address"
            required
            style={{ color: "#ffffff" }}
          />
          <button
            type="submit"
            aria-label="Subscribe to newsletter"
            style={{
              background: "#ff4d00",
              border: 0,
              borderRadius: "8px",
              width: "40px",
              height: "40px",
              marginRight: "8px",
              flexShrink: 0,
              color: "#ffffff",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "background-color 0.3s ease",
            }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
              <path
                d="M1 9L9 1M9 1C7.22222 1.33333 3.33333 2 1 1M9 1C8.66667 2.66667 8 6.33333 9 9"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
        {status === "success" ? (
          <div role="status" style={{ marginTop: "10px", fontSize: "14px", color: "#ffffff", fontWeight: 600 }}>
            Thank you. Your message has been received.
          </div>
        ) : null}
        {status === "error" ? (
          <div role="alert" style={{ marginTop: "10px", fontSize: "14px", color: "#ff9a72", fontWeight: 600 }}>
            Please enter a valid email address.
          </div>
        ) : null}
      </form>
    </div>
  );
}
