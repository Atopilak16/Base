const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import ConnectiveLine from "./ConnectiveLine";

const PROCESS_IMG = "https://media.db.com/images/public/6a3a0a47b21f5097a7e82551/0b58377cf_generated_969f6cde.png";

const steps = [
  {
    number: "01",
    title: "Discovery",
    description:
      "We begin with a complimentary call to understand your business, your current books, and the pain points keeping you up at night.",
    state: "Chaos",
  },
  {
    number: "02",
    title: "Assessment",
    description:
      "A full review of your financial data — identifying gaps, inconsistencies, and the most efficient path to clean books.",
    state: "Mapping",
  },
  {
    number: "03",
    title: "Implementation",
    description:
      "We onboard your accounts, set up recurring processes, and handle any catch-up work needed to bring everything current.",
    state: "Building",
  },
  {
    number: "04",
    title: "Ongoing Clarity",
    description:
      "Monthly reporting delivered on time, every time. Your books are always current, always accurate, always ready.",
    state: "Order",
  },
];

export default function ProcessSection() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-100px" });

  return (
    <section
      id="process"
      className="relative px-6 md:px-16 lg:px-24 py-24 md:py-32"
      style={{ backgroundColor: "#121212" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={headerRef} className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-20 md:mb-28">
          <motion.div
            className="md:col-span-5"
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span
              className="text-[11px] tracking-[0.3em] uppercase font-semibold block mb-4"
              style={{ color: "rgba(255,255,255,0.3)" }}
            >
              Peace of Mind
            </span>
            <h2
              className="text-3xl md:text-5xl font-heading font-bold tracking-tight leading-[1.1]"
              style={{ color: "#F7F7F2" }}
            >
              From chaos
              <br />
              to <span style={{ color: "#2E5BFF" }}>order</span>.
            </h2>
          </motion.div>

          <motion.div
            className="md:col-span-5 md:col-start-8 flex items-end"
            initial={{ opacity: 0 }}
            animate={headerInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <p
              className="text-base leading-relaxed"
              style={{ color: "rgba(255,255,255,0.45)" }}
            >
              Every engagement follows the same deliberate path —
              designed to eliminate uncertainty and deliver
              complete financial clarity within 30 days.
            </p>
          </motion.div>
        </div>

        {/* Process image */}
        <motion.div
          className="mb-20 md:mb-28 overflow-hidden rounded-sm"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <img
            src={PROCESS_IMG}
            alt="Modern corridor with parallel lines of light transitioning from shadow to clarity"
            className="w-full h-48 md:h-72 object-cover"
          />
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px" style={{ backgroundColor: "rgba(255,255,255,0.06)" }}>
          {steps.map((step, i) => (
            <StepCard key={step.number} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StepCard({ step, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      className="p-8 md:p-10"
      style={{ backgroundColor: "#121212" }}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.12, duration: 0.7 }}
    >
      <div className="flex items-center justify-between mb-8">
        <span
          className="font-mono text-[11px] tracking-[0.2em]"
          style={{ color: "rgba(255,255,255,0.25)" }}
        >
          {step.number}
        </span>
        <span
          className="text-[10px] tracking-[0.15em] uppercase font-semibold px-2 py-1 rounded-sm"
          style={{
            color: "#2E5BFF",
            backgroundColor: "rgba(46,91,255,0.1)",
          }}
        >
          {step.state}
        </span>
      </div>

      <h3
        className="text-xl font-heading font-bold tracking-tight mb-4"
        style={{ color: "#F7F7F2" }}
      >
        {step.title}
      </h3>

      <p
        className="text-sm leading-relaxed"
        style={{ color: "rgba(255,255,255,0.4)" }}
      >
        {step.description}
      </p>

      {/* Progress line */}
      <div className="mt-8 h-[0.5px] w-full" style={{ backgroundColor: "rgba(255,255,255,0.08)" }}>
        <motion.div
          className="h-full"
          style={{ backgroundColor: "#2E5BFF" }}
          initial={{ width: "0%" }}
          animate={inView ? { width: `${(index + 1) * 25}%` } : {}}
          transition={{ delay: index * 0.12 + 0.5, duration: 0.8 }}
        />
      </div>
    </motion.div>
  );
}