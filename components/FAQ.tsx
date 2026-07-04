

"use client";

import { useEffect, useState } from "react";

const faqs = [
  {
    question: "Is the FrameLab booth completely private?",
    answer:
      "Yes. FrameLab is designed as a self-service photo experience, so you can capture your moments comfortably without a photographer operating the booth for you.",
  },
  {
    question: "How much does a FrameLab photo experience cost?",
    answer:
      "You can choose from our available photo experiences, including photo strips and our signature newspaper-style print. Current pricing is displayed in the Experiences section and at the booth.",
  },
  {
    question: "How do I pay at the booth?",
    answer:
      "The booth is designed for a simple self-service payment experience. Follow the instructions displayed on the screen to complete your payment and begin your session.",
  },
  {
    question: "Do I receive my photos instantly?",
    answer:
      "Yes. After completing your photo session and selecting your final output, your photos are printed directly at the booth.",
  },
  {
    question: "Can I retake my photos?",
    answer:
      "The available retake options depend on the selected booth experience. The on-screen instructions will guide you through capturing and confirming your photos before printing.",
  },
  {
    question: "Where can I find a FrameLab booth?",
    answer:
      "FrameLab booths are planned for Bhubaneswar and Berhampur. Visit the Locations section for the latest location details and addresses.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById("faq");
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const hasLeftSection = rect.bottom <= 0 || rect.top >= window.innerHeight;

      if (hasLeftSection) {
        setOpenIndex(null);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <section id="faq" className="min-h-screen bg-black px-6 py-24 text-white">
      <div className="mx-auto max-w-4xl">
        <p className="text-sm uppercase tracking-[0.4em] text-[#D4AF37]">
          FAQ
        </p>

        <h2 className="mt-6 font-serif text-4xl font-bold md:text-5xl">
          Questions, Answered.
        </h2>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-300">
          Everything you need to know before stepping into FrameLab and
          capturing your moment.
        </p>

        <div className="mt-16 border-t border-white/10">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div key={faq.question} className="border-b border-white/10">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-8 py-7 text-left"
                >
                  <span className="text-lg font-medium md:text-xl">
                    {faq.question}
                  </span>

                  <span
                    className={`inline-block shrink-0 text-2xl text-[#D4AF37] transition-transform duration-300 ${
                      isOpen ? "rotate-45" : "rotate-0"
                    }`}
                  >
                    +
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-500 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-3xl pb-7 leading-8 text-gray-300">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}