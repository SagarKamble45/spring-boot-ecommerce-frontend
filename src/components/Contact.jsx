import React, { useState } from "react";
import {
  FiCheckCircle,
  FiMail,
  FiMapPin,
  FiMessageSquare,
  FiPhone,
  FiRotateCcw,
  FiSend,
  FiShield,
  FiTruck,
} from "react-icons/fi";
import toast from "react-hot-toast";

const INITIAL_FORM = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitted) {
      setSubmitted(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    toast.success("Message sent! Our team will get back to you shortly.");
    setSubmitted(true);
    setFormData(INITIAL_FORM);
  };

  return (
    <main className="min-h-screen bg-white pb-20">
      <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 lg:px-8 lg:pt-8">
        {/* Soft Ice-Blue Hero Banner */}
        <section className="relative mb-10 overflow-hidden rounded-3xl border border-blue-100/80 bg-gradient-to-br from-[#F2F6FF] via-[#F7FAFF] to-[#EEF4FF] px-6 py-10 text-center sm:px-12 sm:py-12">
          <div className="relative z-10 mx-auto max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-100/80 px-4 py-1.5 text-xs font-semibold text-blue-600">
              <FiMessageSquare size={14} />
              <span>Customer Support</span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Get in touch with us.
            </h1>

            <p className="mt-3 text-sm leading-6 text-slate-500 sm:text-base">
              Have a question about an order, product, or delivery? Our team is
              ready to help you every step of the way.
            </p>

            {/* Signature Pill Badges from Homepage */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-white px-4 py-1.5 text-xs font-semibold text-blue-600 shadow-2xs">
                <FiTruck size={13} />
                Free Delivery
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-white px-4 py-1.5 text-xs font-semibold text-blue-600 shadow-2xs">
                <FiRotateCcw size={13} />
                Easy Returns
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-white px-4 py-1.5 text-xs font-semibold text-blue-600 shadow-2xs">
                <FiShield size={13} />
                Best Quality
              </span>
            </div>
          </div>

          <div className="pointer-events-none absolute -right-14 -top-14 h-64 w-64 rounded-full bg-blue-200/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 left-20 h-60 w-60 rounded-full bg-sky-200/30 blur-3xl" />
        </section>

        {/* Main 2-Column Content */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2">
          {/* Left: Contact Information Card */}
          <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-2xs">
            <div className="border-b border-slate-100 bg-[#F4F7FF]/70 px-6 py-4 sm:px-8">
              <h2 className="text-lg font-extrabold tracking-tight text-slate-900">
                Contact Information
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                Reach out directly through any of our support channels
              </p>
            </div>

            <div className="space-y-4 p-6 sm:p-8">
              <a
                href="tel:+917038142214"
                className="group flex items-start gap-4 rounded-2xl border border-blue-100/70 bg-[#F4F7FF]/55 p-4 transition-all hover:border-blue-200 hover:bg-[#F4F7FF]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-blue-600 shadow-2xs transition-transform group-hover:scale-105">
                  <FiPhone size={18} />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Phone
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-slate-900 group-hover:text-blue-600">
                    +91 7038142214
                  </p>
                </div>
              </a>

              <a
                href="mailto:kamblesagar@gmail.com"
                className="group flex items-start gap-4 rounded-2xl border border-blue-100/70 bg-[#F4F7FF]/55 p-4 transition-all hover:border-blue-200 hover:bg-[#F4F7FF]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-blue-600 shadow-2xs transition-transform group-hover:scale-105">
                  <FiMail size={18} />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Email
                  </p>
                  <p className="mt-0.5 truncate text-sm font-bold text-slate-900 group-hover:text-blue-600">
                    kamblesagar@gmail.com
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-4 rounded-2xl border border-blue-100/70 bg-[#F4F7FF]/55 p-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-blue-600 shadow-2xs">
                  <FiMapPin size={18} />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Address
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-slate-900">
                    Navi Mumbai, Maharashtra, India - 400701
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Send a Message Form Card */}
          <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-2xs">
            <div className="border-b border-slate-100 bg-[#F4F7FF]/70 px-6 py-4 sm:px-8">
              <h2 className="text-lg font-extrabold tracking-tight text-slate-900">
                Send a Message
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                Fill out the form below and we'll respond as soon as possible
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 p-6 sm:p-8">
              {submitted && (
                <div
                  role="status"
                  className="flex items-center gap-2.5 rounded-2xl border border-emerald-200/80 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-700"
                >
                  <FiCheckCircle size={16} className="shrink-0" />
                  <span>Thank you! Your message has been received.</span>
                </div>
              )}

              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500"
                >
                  Full Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="h-11 w-full rounded-full border border-slate-200 bg-[#F4F7FF]/60 px-4 text-sm font-medium text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="h-11 w-full rounded-full border border-slate-200 bg-[#F4F7FF]/60 px-4 text-sm font-medium text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="How can we help?"
                  className="h-11 w-full rounded-full border border-slate-200 bg-[#F4F7FF]/60 px-4 text-sm font-medium text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="4"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message..."
                  className="w-full rounded-2xl border border-slate-200 bg-[#F4F7FF]/60 p-4 text-sm font-medium text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                />
              </div>

              <button
                type="submit"
                className="mt-2 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-6 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition-all hover:bg-blue-700 active:scale-[0.98] cursor-pointer"
              >
                <FiSend size={15} />
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Contact;