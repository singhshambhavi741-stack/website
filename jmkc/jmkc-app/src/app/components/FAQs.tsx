"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function FAQSection() {
  const faqs = [
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept all major credit/debit cards, UPI, net banking, and PayPal.",
    },
    {
      question: "What is your return policy?",
      answer:
        "You can return items within 15 days of delivery. Products must be unused and in original packaging.",
    },
    {
      question: "Do you offer international shipping?",
      answer:
        "Yes, we ship internationally. Shipping charges and delivery times vary by location.",
    },
    {
      question: "How can I track my order?",
      answer:
        "Once your order is shipped, we will provide a tracking number via email and SMS.",
    },
    {
      question: "Can I exchange an item?",
      answer:
        "Yes, you can exchange items within 15 days. Contact our support for assistance.",
    },
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="px-8 py-20 bg-white text-black">
      <h2 className="text-4xl font-bold text-center mb-12">Frequently Asked Questions</h2>

      <div className="max-w-4xl mx-auto space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="bg-[#001129]/70 rounded-xl p-5 cursor-pointer shadow-lg"
            onClick={() => toggleFAQ(index)}
          >
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-medium">{faq.question}</h3>
              {openIndex === index ? <ChevronUp /> : <ChevronDown />}
            </div>

            {openIndex === index && (
              <p className="mt-3 text-gray-200">{faq.answer}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
