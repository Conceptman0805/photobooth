

export default function Contact() {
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

          <form className="rounded-3xl border border-white/10 bg-white/5 p-8 md:p-10">
            <div>
              <label htmlFor="name" className="text-sm text-gray-300">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Your name"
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
                type="email"
                placeholder="you@example.com"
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
                className="mt-3 w-full resize-none border-b border-white/20 bg-transparent pb-4 text-white outline-none transition placeholder:text-gray-600 focus:border-[#D4AF37]"
              />
            </div>

            <button
              type="submit"
              className="mt-10 w-full rounded-full bg-[#D4AF37] px-6 py-4 font-semibold text-black transition hover:scale-[1.02] hover:bg-white"
            >
              Send Message →
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}