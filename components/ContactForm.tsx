"use client";

import { useState } from "react";

export function ContactForm() {
  const [checked, setChecked] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    setSubmitted(true);
    form.reset();
    setChecked(false);
  };

  return (
    <div className="contact-form-block w-form">
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="contact-field-item-wrap">
          <div className="contact-field-item">
            <label htmlFor="name" className="contact-field-label">Full Name</label>
            <input
              className="contact-text-field w-input"
              maxLength={256}
              name="name"
              placeholder="Mr. Daniel"
              type="text"
              id="name"
              required
            />
          </div>
          <div className="contact-field-item">
            <label htmlFor="Company" className="contact-field-label">Company</label>
            <input
              className="contact-text-field w-input"
              maxLength={256}
              name="Company"
              placeholder="Egenslab"
              type="text"
              id="Company"
            />
          </div>
        </div>

        <div className="contact-field-item-wrap">
          <div className="contact-field-item">
            <label htmlFor="Email" className="contact-field-label">Company Email</label>
            <input
              className="contact-text-field w-input"
              maxLength={256}
              name="Email"
              placeholder="info@example.com"
              type="email"
              id="Email"
              required
            />
          </div>
          <div className="contact-field-item">
            <label htmlFor="Phone" className="contact-field-label">Phone Number</label>
            <input
              className="contact-text-field w-input"
              maxLength={256}
              name="Phone"
              placeholder="+99 087 *** ** ***"
              type="tel"
              id="Phone"
            />
          </div>
        </div>

        <div className="contact-field-item">
          <label htmlFor="Select-Field" className="contact-field-label">How can We Assist You?</label>
          <select id="Select-Field" name="Select-Field" className="select-field w-select">
            <option value="">Select one...</option>
            <option value="First">Web Development</option>
            <option value="Second">UI/UX Design</option>
            <option value="Third">Digital Marketing</option>
            <option value="4th">Video &amp; Content Production</option>
            <option value="5th">Technical Support</option>
            <option value="6th">DevOps Services</option>
          </select>
        </div>

        <div className="contact-field-item">
          <label htmlFor="field" className="contact-field-label">Message</label>
          <textarea
            required
            placeholder="Write your enquiry..."
            maxLength={5000}
            id="field"
            name="field"
            className="contact-textarea w-input"
          />
        </div>

        <label className="w-checkbox contact-checkbox-field" style={{ paddingLeft: 0, cursor: "pointer" }}>
          <div
            className={`w-checkbox-input w-checkbox-input--inputType-custom contact-checkbox${checked ? " w--redirected-checked" : ""}`}
            style={{ marginLeft: 0 }}
            aria-hidden="true"
          />
          <input
            type="checkbox"
            name="Checkbox"
            id="Checkbox"
            checked={checked}
            onChange={(e) => setChecked(e.target.checked)}
            style={{ opacity: 0, position: "absolute", zIndex: -1 }}
          />
          <span className="contact-checkbox-label w-form-label">
            By submitting, you will agree our{" "}
            <a href="#" className="checkbox-label-link">
              privacy-policy &amp; terms conditions.
            </a>
          </span>
        </label>

        <div className="button-wrap">
          <button type="submit" className="contact-submit-button w-button">
            Submit Now
          </button>
        </div>
      </form>

      {submitted ? (
        <div role="status" className="w-form-done" style={{ marginTop: "20px", borderRadius: "10px" }}>
          <div>Thank you! Your submission has been received!</div>
        </div>
      ) : null}
    </div>
  );
}
