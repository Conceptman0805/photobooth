"use client";
import { useState, useEffect } from "react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [popup, setPopup] = useState({
    show: false,
    type: "",
    message: "",
  });

  useEffect(() => {
    if (popup.show) {
      const timer = setTimeout(() => {
        setPopup({ show: false, type: "", message: "" });
      }, 6000);

      return () => clearTimeout(timer);
    }
  }, [popup]);

  const playSuccessSound = () => {
    try {
      const audio = new Audio("/sounds/success.mp3");
      audio.volume = 0.25;
      audio.play().catch(() => {});
    } catch (e) {}
  };

  const triggerConfetti = () => {
    const colors = ["#22c55e", "#eab308", "#60a5fa", "#f97316"];

    for (let i = 0; i < 25; i++) {
      const confetti = document.createElement("div");
      confetti.innerHTML = "🎉";
      confetti.style.position = "fixed";
      confetti.style.left = Math.random() * 100 + "vw";
      confetti.style.top = "-20px";
      confetti.style.fontSize = Math.random() * 10 + 14 + "px";
      confetti.style.zIndex = "9999";
      confetti.style.transition = "all 2s ease-out";

      document.body.appendChild(confetti);

      setTimeout(() => {
        confetti.style.top = "100vh";
        confetti.style.opacity = "0";
        confetti.style.transform = "rotate(" + Math.random() * 360 + "deg)";
      }, 50);

      setTimeout(() => confetti.remove(), 2100);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    console.log("SUBMIT TRIGGERED");
    e.preventDefault();
    setLoading(true);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      setPopup({
        show: true,
        type: "error",
        message: "Please enter a valid email address ✉️",
      });
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
        }),
      });

      await res.json();

      setName("");
      setEmail("");
      setSubject("");
      setMessage("");

      playSuccessSound();
      triggerConfetti();
      setPopup({
        show: true,
        type: "success",
        message: "Message sent successfully 🚀",
      });
    } catch (err) {
      setPopup({
        show: true,
        type: "error",
        message: "Failed to send message. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="min-h-screen bg-black px-6 py-24 text-white">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm uppercase tracking-[0.4em] text-[#D4AF37]">
          Contact
        </p>

        <h2 className="mt-6 font-serif text-4xl font-bold md:text-5xl">
          Let&apos;s Make a Memory.
        </h2>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-300">
                Have a question about FrameLab, need support, or want to work
                with us? Reach out for booth enquiries, events, partnerships,
                collaborations, or business opportunities. We&apos;d love to hear
                from you and will get back to you soon.
        </p>

        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-white/5 p-8 md:p-10">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[#D4AF37]">
                Get in touch
              </p>

              <h3 className="mt-5 font-serif text-3xl font-semibold">
                Start a conversation.
              </h3>

              <p className="mt-5 max-w-md leading-8 text-gray-300">
                Whether it&apos;s a question about our booths, help with your
                FrameLab experience, or an idea you&apos;d like to explore with us,
                we&apos;re here to listen. Reach out for customer support, location
                enquiries, event collaborations, venue partnerships, brand
                opportunities, or anything else you&apos;d like to know about
                FrameLab. Send us a message, call us, or connect with us on
                social media, and our team will get back to you.
              </p>
            </div>

            <div className="mt-12 space-y-6 border-t border-white/10 pt-8">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-gray-500">
                  Email
                </p>
                <a
                  href="mailto:framelabscop@gmail.com"
                  className="mt-2 inline-block text-lg transition hover:text-[#D4AF37]"
                >
                  framelabscop@gmail.com
                </a>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-gray-500">
                  Phone
                </p>
                <a
                  href="tel:+919040251518"
                  className="mt-2 inline-block text-lg transition hover:text-[#D4AF37]"
                >
                  +91 90402 51518
                </a>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-gray-500">
                  Locations
                </p>
                <p className="mt-2 text-lg">Bhubaneswar · Berhampur</p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-gray-500">
                  Social
                </p>
                <button
                  type="button"
                  className="mt-2 text-lg text-[#D4AF37] transition hover:text-white"
                >
                  Instagram ↗
                </button>
              </div>
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit(e);
            }}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 md:p-10"
          >
            <div>
              <label htmlFor="name" className="text-sm text-gray-300">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-3 w-full border-b border-white/20 bg-transparent pb-4 text-white outline-none transition placeholder:text-gray-600 focus:border-[#D4AF37]"
              />
            </div>

            <div className="mt-8">
              <label htmlFor="email" className="text-sm text-gray-300">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="text"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-3 w-full border-b border-white/20 bg-transparent pb-4 text-white outline-none transition placeholder:text-gray-600 focus:border-[#D4AF37]"
              />
            </div>

            <div className="mt-8">
              <label htmlFor="subject" className="text-sm text-gray-300">
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="How can we help?"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="mt-3 w-full border-b border-white/20 bg-transparent pb-4 text-white outline-none transition placeholder:text-gray-600 focus:border-[#D4AF37]"
              />
            </div>

            <div className="mt-8">
              <label htmlFor="message" className="text-sm text-gray-300">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Tell us more..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="mt-3 w-full resize-none border-b border-white/20 bg-transparent pb-4 text-white outline-none transition placeholder:text-gray-600 focus:border-[#D4AF37]"
              />
            </div>

            <button
              type="submit"
              className="mt-10 w-full rounded-full bg-[#D4AF37] px-6 py-4 font-semibold text-black transition hover:scale-[1.02] hover:bg-white"
            >
              {loading ? "Sending..." : "Send Message →"}
            </button>
          </form>
        </div>
      </div>
      {popup.show && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div
            className={`w-[90%] max-w-md rounded-2xl p-6 text-center shadow-2xl animate-fadeIn relative overflow-hidden ${
              popup.type === "success"
                ? "bg-black border border-[#D4AF37]"
                : "bg-black border border-red-500/40"
            }`}
          >
            {popup.type === "error" && (
              <div
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 20% 20%, rgba(239,68,68,0.35) 0, transparent 45%), radial-gradient(circle at 80% 30%, rgba(220,38,38,0.25) 0, transparent 40%), radial-gradient(circle at 50% 80%, rgba(185,28,28,0.2) 0, transparent 50%)"
                }}
              />
            )}
            <div className="relative z-10">
              <h2 className={`text-xl font-bold text-[#D4AF37] flex items-center justify-center gap-2`}>
                <span className="text-2xl">
                  {popup.type === "success" ? "✓" : "✕"}
                </span>
                {popup.type === "success" ? "Success" : "Error"}
              </h2>

              <p className="mt-3 text-[#D4AF37]/90">{popup.message}</p>

              <button
                onClick={() => setPopup({ show: false, type: "", message: "" })}
                className="mt-5 rounded-full bg-white px-5 py-2 text-black font-semibold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
      <style jsx>{`
        .animate-fadeIn {
          animation: fadeIn 0.25s ease-out;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </section>
  );
}