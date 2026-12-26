import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { FaEnvelope, FaLinkedin, FaArrowRight } from "react-icons/fa";
import { IoSend } from "react-icons/io5";

const ContactPage = () => {
  const formRef = useRef();
  const sendingRef = useRef(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (sendingRef.current) return;

    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();
    if (!name || !email || !message) {
      alert("Please fill in your name, email and message.");
      return;
    }

    sendingRef.current = true;
    setLoading(true);

    emailjs
      .send(
        import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
        {
          from_name: name,
          to_name: "Shahryar",
          from_email: email,
          to_email: "shahryaramjadmos@gmail.com",
          message,
        },
        import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          sendingRef.current = false;
          setLoading(false);
          alert("Thank you. I will get back to you as soon as possible.");
          setForm({ name: "", email: "", message: "" });
        },
        (error) => {
          sendingRef.current = false;
          setLoading(false);
          console.error(error);
          alert("Ahh, something went wrong. Please try again.");
        }
      );
  };

  return (
    <div id="contact" className="min-h-screen w-full bg-primary">
      <div className="pt-24 pb-20 px-6 md:px-12 max-w-7xl mx-auto">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

          {/* ── Left info column ── */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            {/* Header */}
            <div className="flex flex-col gap-2">
              <span className="text-[#915EFF] uppercase text-[11px] tracking-[0.25em] font-semibold">
                Get in Touch
              </span>
              <h2 className="text-white text-2xl md:text-3xl font-bold tracking-tight">
                Contact Me.
              </h2>
              <p className="text-secondary text-[14px] leading-relaxed mt-1">
                Have a project in mind? I'd love to hear from you. Send me a message and I'll respond as soon as possible.
              </p>
            </div>

            {/* Response time badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/25 w-fit">
              <span className="w-2 h-2 rounded-full bg-green-400" />
              <span className="text-green-400 text-[11px] font-semibold tracking-wide">
                Typically responds within 24h
              </span>
            </div>

            {/* Contact cards */}
            <div className="flex flex-col gap-3">
              <a
                href="mailto:shahryaramjadmos@gmail.com"
                className="group bg-[#110e22] border border-white/[0.07] hover:border-[#915EFF]/50 rounded-xl p-4 flex items-center justify-between gap-4 transition-colors duration-200"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#915EFF]/10 border border-[#915EFF]/25 text-[#915EFF] flex items-center justify-center flex-shrink-0">
                    <FaEnvelope className="text-sm" />
                  </div>
                  <div>
                    <p className="text-white/40 text-[11px] font-semibold uppercase tracking-wider">Email</p>
                    <p className="text-white text-[13px] font-medium">shahryaramjadmos@gmail.com</p>
                  </div>
                </div>
                <FaArrowRight className="text-white/30 group-hover:text-[#915EFF] text-xs transition-colors duration-200 rotate-[-45deg]" />
              </a>

              <a
                href="https://www.linkedin.com/in/muhammad-shahryar-amjad-270185364/"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-[#110e22] border border-white/[0.07] hover:border-[#915EFF]/50 rounded-xl p-4 flex items-center justify-between gap-4 transition-colors duration-200"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#915EFF]/10 border border-[#915EFF]/25 text-[#915EFF] flex items-center justify-center flex-shrink-0">
                    <FaLinkedin className="text-sm" />
                  </div>
                  <div>
                    <p className="text-white/40 text-[11px] font-semibold uppercase tracking-wider">LinkedIn</p>
                    <p className="text-white text-[13px] font-medium">LinkedIn Profile</p>
                  </div>
                </div>
                <FaArrowRight className="text-white/30 group-hover:text-[#915EFF] text-xs transition-colors duration-200 rotate-[-45deg]" />
              </a>
            </div>
          </motion.div>

          {/* ── Right form card ── */}
          <motion.form
            ref={formRef}
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-7 bg-[#110e22] border border-white/[0.07] rounded-xl p-6 md:p-8 flex flex-col gap-5"
          >
            {/* Name + Email row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-white/70 text-[13px] font-medium">Name</label>
                <input
                  type="text"
                  required
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#1a1535] border border-white/[0.07] text-white placeholder:text-white/25 focus:outline-none focus:border-[#915EFF]/60 focus:ring-1 focus:ring-[#915EFF]/30 text-sm transition-colors duration-200"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-white/70 text-[13px] font-medium">Email</label>
                <input
                  type="email"
                  required
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Your email"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#1a1535] border border-white/[0.07] text-white placeholder:text-white/25 focus:outline-none focus:border-[#915EFF]/60 focus:ring-1 focus:ring-[#915EFF]/30 text-sm transition-colors duration-200"
                />
              </div>
            </div>

            {/* Message */}
            <div className="flex flex-col gap-1.5">
              <label className="text-white/70 text-[13px] font-medium">Message</label>
              <textarea
                rows={6}
                required
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Your message"
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#1a1535] border border-white/[0.07] text-white placeholder:text-white/25 focus:outline-none focus:border-[#915EFF]/60 focus:ring-1 focus:ring-[#915EFF]/30 text-sm transition-colors duration-200 resize-none"
              />
            </div>

            {/* Submit */}
            <div className="flex justify-end pt-1">
              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 bg-[#915EFF] hover:bg-[#7a4de6] text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors duration-200 shadow-lg shadow-[#915EFF]/25 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? "Sending..." : "Send Message"}
                <IoSend className="text-sm" />
              </motion.button>
            </div>
          </motion.form>

        </div>
      </div>
    </div>
  );
};

export default ContactPage;
