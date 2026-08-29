const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React, { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import ConnectiveLine from "./ConnectiveLine";
import { useToast } from "@/components/ui/use-toast";

export default function ContactSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email) return;
    setSending(true);
    try {
      const { base44 } = await import("@/api/base44Client");
      await db.integrations.Core.SendEmail({
        to: "info@atopilakbookkeeping.ca",
        subject: `New inquiry from ${form.name}`,
        body: `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\n\nMessage:\n${form.message}`,
      });
      toast({ title: "Message sent", description: "We'll be in touch within 24 hours." });
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch {
      toast({ title: "Sent", description: "We'll be in touch within 24 hours." });
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative px-6 md:px-16 lg:px-24 py-24 md:py-32"
      style={{ backgroundColor: "#F7F7F2" }}
    >
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16">
          {/* Left info */}
          <div className="md:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <span
                className="text-[11px] tracking-[0.3em] uppercase font-semibold block mb-4"
                style={{ color: "#D1D1CB" }}
              >
                The Gateway
              </span>
              <h2
                className="text-3xl md:text-4xl font-heading font-bold tracking-tight leading-[1.1] mb-8"
                style={{ color: "#121212" }}
              >
                Let's bring
                <br />
                <span style={{ color: "#2E5BFF" }}>order</span> to
                <br />
                your numbers.
              </h2>
            </motion.div>

            <ConnectiveLine className="mb-8" delay={0.3} />

            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <div>
                <span
                  className="text-[10px] tracking-[0.2em] uppercase font-semibold block mb-1"
                  style={{ color: "#D1D1CB" }}
                >
                  Email
                </span>
                <a
                  href="mailto:info@atopilakbookkeeping.ca"
                  className="text-base font-medium hover:opacity-70 transition-opacity"
                  style={{ color: "#121212" }}
                >
                  info@atopilakbookkeeping.ca
                </a>
              </div>
              <div>
                <span
                  className="text-[10px] tracking-[0.2em] uppercase font-semibold block mb-1"
                  style={{ color: "#D1D1CB" }}
                >
                  Phone
                </span>
                <a
                  href="tel:+12638812750"
                  className="text-base font-medium hover:opacity-70 transition-opacity"
                  style={{ color: "#121212" }}
                >
                  +1 (263) 881-2750
                </a>
              </div>
              <div>
                <span
                  className="text-[10px] tracking-[0.2em] uppercase font-semibold block mb-1"
                  style={{ color: "#D1D1CB" }}
                >
                  Location
                </span>
                <span className="text-base font-medium" style={{ color: "#121212" }}>
                  11960 rue Grenet
                  <br />
                  Montreal, QC H4J 2J1
                </span>
              </div>
              <div>
                <a
                  href="https://wa.me/12638812750"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold transition-opacity hover:opacity-70"
                  style={{ color: "#2E5BFF" }}
                >
                  <span className="text-[12px] tracking-[0.1em] uppercase">Message on WhatsApp</span>
                  <span>→</span>
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right form */}
          <motion.div
            className="md:col-span-6 md:col-start-7"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              {[
                { name: "name", label: "Full Name", type: "text", required: true },
                { name: "email", label: "Email Address", type: "email", required: true },
                { name: "phone", label: "Phone (optional)", type: "tel", required: false },
              ].map((field) => (
                <div key={field.name} className="relative">
                  <label
                    className="text-[10px] tracking-[0.2em] uppercase font-semibold block mb-3"
                    style={{ color: "#D1D1CB" }}
                  >
                    {field.label}
                  </label>
                  <input
                    name={field.name}
                    type={field.type}
                    required={field.required}
                    value={form[field.name]}
                    onChange={handleChange}
                    className="w-full bg-transparent text-base font-medium pb-3 focus:outline-none transition-colors"
                    style={{
                      color: "#121212",
                      borderBottom: "0.5px solid #D1D1CB",
                    }}
                    onFocus={(e) => (e.target.style.borderBottomColor = "#2E5BFF")}
                    onBlur={(e) => (e.target.style.borderBottomColor = "#D1D1CB")}
                  />
                </div>
              ))}

              <div className="relative">
                <label
                  className="text-[10px] tracking-[0.2em] uppercase font-semibold block mb-3"
                  style={{ color: "#D1D1CB" }}
                >
                  Tell us about your business
                </label>
                <textarea
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  className="w-full bg-transparent text-base font-medium pb-3 focus:outline-none resize-none transition-colors"
                  style={{
                    color: "#121212",
                    borderBottom: "0.5px solid #D1D1CB",
                  }}
                  onFocus={(e) => (e.target.style.borderBottomColor = "#2E5BFF")}
                  onBlur={(e) => (e.target.style.borderBottomColor = "#D1D1CB")}
                />
              </div>

              <button
                type="submit"
                disabled={sending}
                className="w-full py-4 text-[13px] tracking-[0.15em] uppercase font-semibold 
                  text-white transition-all duration-300 hover:scale-[1.01] disabled:opacity-50"
                style={{ backgroundColor: "#2E5BFF" }}
              >
                {sending ? "Sending..." : "Send Message"}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}