"use client";

import emailjs from "@emailjs/browser";

import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState(null); // 'loading' | 'success' | 'error'

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");

    try {
      await emailjs.sendForm(
        "service_m2fjw58",
        "template_9e2365h",
        e.target,
        "LhivwPQ07ZgDzHk6b",
      );
      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      console.error(err);
      setStatus("error");
    }

    setTimeout(() => setStatus(null), 5000);
  };

  return (
    <section id="contact" className="section-padding relative">
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="section-label justify-center reveal">
            Get In Touch
          </div>
          <h2 className="section-title text-white reveal reveal-delay-1">
            Let's Build Something{" "}
            <span className="gradient-text">Together</span>
          </h2>
          <p className="section-description mx-auto text-center reveal reveal-delay-2">
            Have a project in mind? I'm available for freelance work on Upwork
            and open to full-time opportunities.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-10">
          {/* Left — info */}
          <div className="flex-1 max-w-sm reveal">
            {/* Upwork CTA */}
            <div
              className="glass-card p-6 mb-6"
              style={{ borderColor: "rgba(20,168,0,0.25)" }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: "rgba(20,168,0,0.15)" }}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="#14a800"
                  >
                    <path d="M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-8.14c-2.539 0-4.51 1.649-5.31 4.366-1.22-1.834-2.148-4.036-2.687-5.892H7.828v7.112c-.002 1.406-1.141 2.546-2.547 2.546-1.405 0-2.543-1.14-2.543-2.546V3.492H0v7.112c0 2.914 2.37 5.303 5.281 5.303 2.913 0 5.283-2.389 5.283-5.303v-1.19c.529 1.107 1.182 2.229 1.974 3.221l-1.673 7.873h2.797l1.213-5.71c1.063.679 2.285 1.109 3.686 1.109 3 0 5.439-2.452 5.439-5.45 0-3-2.439-5.439-5.439-5.439z" />
                  </svg>
                </div>
                <div>
                  <div
                    className="text-white font-600 text-sm"
                    style={{ fontWeight: 600 }}
                  >
                    Hire on Upwork
                  </div>
                  <div className="text-xs text-[#14a800]">
                    ⭐ Top Rated Freelancer
                  </div>
                </div>
              </div>
              <p className="text-xs text-[#64748b] mb-4 leading-relaxed">
                Available for short-term projects, long-term contracts, and
                hourly work.
              </p>
              <a
                href="https://www.upwork.com/freelancers/~017da2e70fa01e6309"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-upwork w-full justify-center"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                  <path d="M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-8.14c-2.539 0-4.51 1.649-5.31 4.366-1.22-1.834-2.148-4.036-2.687-5.892H7.828v7.112c-.002 1.406-1.141 2.546-2.547 2.546-1.405 0-2.543-1.14-2.543-2.546V3.492H0v7.112c0 2.914 2.37 5.303 5.281 5.303 2.913 0 5.283-2.389 5.283-5.303v-1.19c.529 1.107 1.182 2.229 1.974 3.221l-1.673 7.873h2.797l1.213-5.71c1.063.679 2.285 1.109 3.686 1.109 3 0 5.439-2.452 5.439-5.45 0-3-2.439-5.439-5.439-5.439z" />
                </svg>
                View My Upwork Profile
              </a>
            </div>

            {/* Contact info cards */}
            <div className="space-y-3 mb-6">
              {[
                {
                  icon: "📧",
                  label: "Email",
                  value: "developer.nazim@gmail.com",
                  color: "#6366f1",
                  bg: "rgba(99,102,241,0.1)",
                },
                {
                  icon: "📍",
                  label: "Location",
                  value: "Remote — Worldwide",
                  color: "#22d3ee",
                  bg: "rgba(34,211,238,0.1)",
                },
                {
                  icon: "⏰",
                  label: "Response Time",
                  value: "Within 24 hours",
                  color: "#a855f7",
                  bg: "rgba(168,85,247,0.1)",
                },
              ].map(({ icon, label, value, color, bg }) => (
                <div key={label} className="contact-info-card">
                  <div className="contact-icon-wrap" style={{ background: bg }}>
                    <span style={{ fontSize: "1.125rem" }}>{icon}</span>
                  </div>
                  <div>
                    <div
                      className="text-xs text-[#475569] font-500"
                      style={{ fontWeight: 500 }}
                    >
                      {label}
                    </div>
                    <div
                      className="text-sm text-white font-500"
                      style={{ fontWeight: 500, color }}
                    >
                      {value}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Social links */}
            <div>
              <p
                className="text-xs text-[#475569] mb-3 font-500 uppercase tracking-wider"
                style={{ fontWeight: 500 }}
              >
                Connect
              </p>
              <div className="flex gap-2">
                {[
                  {
                    href: "https://www.upwork.com/freelancers/~017da2e70fa01e6309",
                    label: "Upwork",
                    icon: (
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-8.14c-2.539 0-4.51 1.649-5.31 4.366-1.22-1.834-2.148-4.036-2.687-5.892H7.828v7.112c-.002 1.406-1.141 2.546-2.547 2.546-1.405 0-2.543-1.14-2.543-2.546V3.492H0v7.112c0 2.914 2.37 5.303 5.281 5.303 2.913 0 5.283-2.389 5.283-5.303v-1.19c.529 1.107 1.182 2.229 1.974 3.221l-1.673 7.873h2.797l1.213-5.71c1.063.679 2.285 1.109 3.686 1.109 3 0 5.439-2.452 5.439-5.45 0-3-2.439-5.439-5.439-5.439z" />
                      </svg>
                    ),
                  },
                  {
                    href: "https://github.com/nazimudev",
                    label: "GitHub",
                    icon: (
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                      </svg>
                    ),
                  },
                  {
                    href: "https://www.linkedin.com/in/nazimudev/",
                    label: "LinkedIn",
                    icon: (
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                    ),
                  },
                ].map(({ href, label, icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                    aria-label={label}
                  >
                    {icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right — form */}
          <div className="flex-1 reveal reveal-delay-2">
            <div className="glass-card p-8">
              {status === "success" ? (
                <div className="form-success">
                  <span className="text-2xl">✅</span>
                  <div>
                    <div className="font-600" style={{ fontWeight: 600 }}>
                      Message sent!
                    </div>
                    <div className="text-xs text-[#4ade80]/70 mt-0.5">
                      I'll get back to you within 24 hours.
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        className="block text-xs font-500 text-[#64748b] mb-1.5 tracking-wide"
                        style={{ fontWeight: 500 }}
                      >
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                        className="contact-input"
                      />
                    </div>
                    <div>
                      <label
                        className="block text-xs font-500 text-[#64748b] mb-1.5 tracking-wide"
                        style={{ fontWeight: 500 }}
                      >
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="john@example.com"
                        className="contact-input"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      className="block text-xs font-500 text-[#64748b] mb-1.5 tracking-wide"
                      style={{ fontWeight: 500 }}
                    >
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="Project inquiry, collaboration..."
                      className="contact-input"
                    />
                  </div>

                  <div>
                    <label
                      className="block text-xs font-500 text-[#64748b] mb-1.5 tracking-wide"
                      style={{ fontWeight: 500 }}
                    >
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Tell me about your project..."
                      className="contact-input"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="btn-primary w-full justify-center"
                    style={{ opacity: status === "loading" ? 0.7 : 1 }}
                  >
                    {status === "loading" ? (
                      <>
                        <svg
                          className="animate-spin"
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                        </svg>
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                        </svg>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
