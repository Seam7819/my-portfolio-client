/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  FaChevronDown,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaLinkedinIn,
} from "react-icons/fa";
import { motion } from "framer-motion";
import { toast } from "sonner";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [activeFaq, setActiveFaq] = useState<string | null>("faq-1");

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const recipientEmail = "sultan.seam23@gmail.com";

  const sendMailTo = () => {
    const subject = encodeURIComponent(formData.subject || "Portfolio Contact Request");
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    window.location.href = `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const baseApi = process.env.NEXT_PUBLIC_BASE_API || process.env.NEXT_PUBLIC_API_URL || "";
    const url = baseApi ? `${baseApi.replace(/\/$/, "")}/contacts` : "";

    if (!url) {
      sendMailTo();
      setLoading(false);
      return;
    }

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        toast.success("✅ Message sent successfully!");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        toast.error("⚠️ Backend failed, opening email client...");
        sendMailTo();
      }
    } catch (error) {
      toast.error("⚠️ Failed to send via backend, opening email client...");
      sendMailTo();
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative min-h-screen py-20 px-6 md:px-12 lg:px-20 bg-background overflow-hidden flex items-center">
      <div className="absolute top-0 right-0 w-125 h-125 bg-primary/5 blur-[120px] rounded-full -z-10"></div>
      <div className="absolute bottom-0 left-0 w-125 h-125 bg-teal-500/5 blur-[120px] rounded-full -z-10"></div>

      <div className="max-w-6xl mx-auto w-full space-y-12">
        <div className="space-y-6 text-center">
          <div className="max-w-xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white">
              Common <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-500 to-green-500">Questions</span>
            </h2>
            <div className="h-1.5 w-24 bg-purple-600 rounded-full mt-4 mx-auto"></div>
            <p className="mt-6 text-muted-foreground max-w-xl mx-auto text-lg">
              Everything you need to know about my services and workflow.
            </p>
          </div>
          <div className="grid gap-4">
            {[
              {
                id: "faq-1",
                question: "Is my data secure?",
                answer: "Yes, we use industry standard security practices.",
              },
              {
                id: "faq-2",
                question: "How do I reset my password?",
                answer: "Go to settings and click on reset password.",
              },
              {
                id: "faq-3",
                question: "Can I request a custom feature?",
                answer: "Yes. I’ll help scope and build the feature you need.",
              },
              {
                id: "faq-4",
                question: "What is your turnaround time?",
                answer: "Typical delivery is 1–2 weeks depending on complexity.",
              },
            ].map((faq) => {
              const isOpen = activeFaq === faq.id;
              return (
                <button
                  key={faq.id}
                  type="button"
                  onClick={() => setActiveFaq(isOpen ? null : faq.id)}
                  className={`w-full rounded-4xl border px-6 py-5 text-left transition-all duration-300 ${
                    isOpen
                      ? "border-teal-500/40 bg-slate-900 shadow-xl shadow-teal-500/10"
                      : "border-slate-800/60 bg-slate-950/70 hover:border-teal-500/20"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-lg font-semibold text-white">{faq.question}</span>
                    <FaChevronDown
                      className={`transition-transform duration-300 ${isOpen ? "rotate-180 text-teal-400" : "text-slate-400"}`}
                    />
                  </div>
                  <div className={`mt-4 overflow-hidden transition-all duration-300 ${isOpen ? "max-h-40 opacity-100" : "max-h-0 opacity-0"}`}>
                    <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
                Let’s{' '}
                <span className="text-transparent bg-clip-text bg-linear-to-r from-teal-500 to-blue-500">
                  Connect
                </span>
              </h1>
              <p className="text-muted-foreground text-lg max-w-md leading-relaxed">
                I specialize in Next.js, Prisma, and MongoDB. Whether you have a project in mind or just want to say hi, my inbox is always open!
              </p>
            </div>

            <div className="space-y-6">
              {[
                {
                  icon: <FaLinkedinIn />,
                  text: "snu-seam",
                  link: "https://www.linkedin.com/in/snu-seam/",
                  label: "LinkedIn",
                },
                {
                  icon: <FaEnvelope />,
                  text: "sultan.seam23@gmail.com",
                  link: "mailto:sultan.seam23@gmail.com",
                  label: "Email me",
                },
                {
                  icon: <FaMapMarkerAlt />,
                  text: "Dhaka, Bangladesh",
                  label: "Location",
                },
              ].map((item, index) => (
                <a
                  key={index}
                  href={item.link || "#"}
                  target={item.link?.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className={`flex items-center gap-4 group ${item.link ? "cursor-pointer" : "cursor-default"}`}
                >
                  <div className="w-12 h-12 flex items-center justify-center rounded-2xl bg-teal-500/10 text-teal-500 group-hover:bg-teal-500 group-hover:text-white transition-all duration-300">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground/60">
                      {item.label}
                    </p>
                    <p className="text-foreground font-medium group-hover:text-teal-500 transition-colors">
                      {item.text}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative group"
          >
            <div className="absolute -inset-1 bg-linear-to-r from-teal-500 to-blue-500 rounded-4xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>

            <form
              onSubmit={handleSubmit}
              className="relative bg-card border border-primary/10 p-8 sm:p-10 rounded-4xl shadow-2xl space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-sm font-semibold px-1">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-secondary/50 border border-primary/10 rounded-xl px-4 py-3 focus:ring-2 focus:ring-teal-500 outline-none transition-all"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold px-1">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-secondary/50 border border-primary/10 rounded-xl px-4 py-3 focus:ring-2 focus:ring-teal-500 outline-none transition-all"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold px-1">Subject</label>
                <input
                  type="text"
                  name="subject"
                  placeholder="Project Collaboration"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full bg-secondary/50 border border-primary/10 rounded-xl px-4 py-3 focus:ring-2 focus:ring-teal-500 outline-none transition-all"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold px-1">Your Message</label>
                <textarea
                  name="message"
                  placeholder="Tell me about your project..."
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-secondary/50 border border-primary/10 rounded-xl px-4 py-3 focus:ring-2 focus:ring-teal-500 outline-none transition-all resize-none"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-teal-600 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-teal-700 transition-all active:scale-[0.98] disabled:opacity-50 shadow-lg shadow-teal-500/20"
              >
                {loading ? (
                  <span className="animate-pulse">Processing...</span>
                ) : (
                  <>
                    <FaPaperPlane className="text-sm" /> Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
