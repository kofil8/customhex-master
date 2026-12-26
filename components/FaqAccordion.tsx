"use client";

import { useState } from "react";
import { faqs } from "@/lib/site-data";

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="faq-item-wrap">
      {faqs.map((faq, index) => {
        const open = openIndex === index;
        return (
          <div
            key={faq.question}
            className={`faq-item w-dropdown${open ? " is-open" : ""}`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(open ? null : index)}
              aria-expanded={open}
              className="question-block w-dropdown-toggle"
            >
              <div className="question">{faq.question}</div>
              <img
                src="/images/682b2dc27157f21de691b1f3_Faq Icon.svg"
                alt="Faq Icon"
                className="arrow-icon"
              />
            </button>
            <div
              className="faq-answer-block"
              style={{
                display: "grid",
                gridTemplateRows: open ? "1fr" : "0fr",
                transition: "grid-template-rows 0.3s ease",
              }}
            >
              <div style={{ overflow: "hidden" }}>
                <div className="faq-answer-wrap">
                  <p className="faq-answer">{faq.answer}</p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
