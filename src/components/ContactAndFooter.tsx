import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, X, Mail, Phone, MapPin } from 'lucide-react';

const CURRENT_YEAR = new Date().getFullYear();

export function ContactAndFooter() {
  const [formOpen, setFormOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <>
      {/* CTA Banner + Footer (Sleek Black Contrast Band) */}
      <section
        id="contact"
        className="bg-zinc-950 text-white relative overflow-hidden"
      >
        <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-45" />

        {/* Let's start something new together */}
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-28 text-center border-b border-zinc-800/80">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Let&apos;s start something
            <br />
            new together
          </h2>
          <p className="mt-4 text-zinc-400 text-sm sm:text-base max-w-lg mx-auto">
            Ready to modernize your IT infrastructure or launch a custom software product?
            Let&apos;s talk.
          </p>
          <div className="mt-8">
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setFormOpen(true);
              }}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-semibold transition-all shadow-lg shadow-red-600/25 cursor-pointer"
            >
              <span>Get in Touch</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Clean 3-Column Footer */}
        <footer className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid sm:grid-cols-2 md:grid-cols-12 gap-10">
            {/* Brand */}
            <div className="md:col-span-5">
              <a href="#top" className="inline-block">
                <div className="h-11 w-40 rounded-lg overflow-hidden border border-red-600/30 shadow-sm bg-[#d91d24]">
                  <img
                    src="/smartwhizz-logo.jpg"
                    alt="SmartWhizz Solutions"
                    className="w-full h-full object-cover object-center scale-110"
                  />
                </div>
              </a>
              <p className="text-xs text-zinc-400 mt-3 max-w-xs leading-relaxed">
                SmartWhizz Solutions — Modern IT engineering, cloud architecture, and
                Zero-Trust security.
              </p>
              <p className="text-xs text-zinc-500 mt-3">
                &copy; {CURRENT_YEAR} SmartWhizz Solutions. All rights reserved.
              </p>
            </div>

            {/* Links */}
            <div className="md:col-span-3">
              <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-400 mb-4">
                Links
              </h3>
              <ul className="space-y-2.5 text-sm text-zinc-300">
                <li>
                  <a href="#capabilities" className="hover:text-red-400 transition-colors">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#work" className="hover:text-red-400 transition-colors">
                    Work
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-red-400 transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#testimonials" className="hover:text-red-400 transition-colors">
                    Testimonials
                  </a>
                </li>
              </ul>
            </div>

            {/* Office & Contact */}
            <div className="md:col-span-4">
              <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-400 mb-4">
                Contact
              </h3>
              <ul className="space-y-2.5 text-sm text-zinc-300">
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-red-500 shrink-0" />
                  <span>hello@smartwhizz.solutions</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-red-500 shrink-0" />
                  <span>+1 (800) 555-0199</span>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-red-500 shrink-0" />
                  <span>Global Remote · 24/7 Engineering</span>
                </li>
              </ul>
            </div>
          </div>
        </footer>
      </section>

      {/* Clean White Contact Modal */}
      {formOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/60 backdrop-blur-sm"
          onClick={() => setFormOpen(false)}
        >
          <div
            className="relative w-full max-w-lg rounded-2xl bg-white text-zinc-950 border border-zinc-200 p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-lg text-zinc-500 hover:text-zinc-950 hover:bg-zinc-100 cursor-pointer"
              aria-label="Close contact form"
            >
              <X className="w-5 h-5" />
            </button>

            {submitted ? (
              <div className="py-8 text-center">
                <div className="w-14 h-14 rounded-full bg-red-50 text-red-600 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="font-display text-2xl font-bold text-zinc-950">
                  Message Sent!
                </h3>
                <p className="text-zinc-600 text-sm mt-2">
                  Thanks, {name}. Our solutions team will reply to {email} within one
                  business day.
                </p>
                <button
                  type="button"
                  onClick={() => setFormOpen(false)}
                  className="mt-6 px-6 py-2.5 rounded-lg bg-zinc-950 text-white text-sm font-semibold cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-red-600">
                  SmartWhizz Solutions
                </span>
                <h3 className="font-display text-2xl font-bold text-zinc-950 mt-1">
                  Get in Touch
                </h3>
                <p className="text-zinc-600 text-sm mt-1">
                  Tell us about your project and we&apos;ll schedule a discovery call.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-zinc-700 mb-1.5"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Morgan"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-300 focus:border-red-600 focus:outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-zinc-700 mb-1.5"
                    >
                      Work Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-300 focus:border-red-600 focus:outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-msg"
                      className="block text-xs font-semibold text-zinc-700 mb-1.5"
                    >
                      Project Details *
                    </label>
                    <textarea
                      id="contact-msg"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How can SmartWhizz Solutions help your team?"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-300 focus:border-red-600 focus:outline-none text-sm resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span>Send Message</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
