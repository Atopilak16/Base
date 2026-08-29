const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React, { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import ConnectiveLine from "./ConnectiveLine";

const SERVICES_IMG = "https://media.db.com/images/public/6a3a0a47b21f5097a7e82551/93c6225fd_generated_b6140c84.png";

const services = [
  {
    number: "01",
    title: "Ledger Management",
    subtitle: "The Foundation",
    description:
      "Complete transaction categorization, bank and credit card reconciliations, and monthly financial statements — Profit & Loss and Balance Sheet — delivered with precision.",
    details: [
      "All bank & credit card accounts managed",
      "Monthly transaction categorization",
      "Full reconciliation cycle",
      "P&L and Balance Sheet reporting",
    ],
  },
  {
    number: "02",
    title: "Payroll Processing",
    subtitle: "The Engine",
    description:
      "End-to-end payroll for up to 25 employees or contractors. Remittance calculations, government submissions, and year-end slips — we manage 100% of the friction.",
    details: [
      "Up to 25 employees or contractors",
      "Remittance calculations & submissions",
      "Year-end slips support",
      "Complete compliance handling",
    ],
  },
  {
    number: "03",
    title: "Financial Recovery",
    subtitle: "The Restoration",
    description:
      "Catch-up and clean-up work for books that have fallen behind. Accounts payable and receivable tracking with aging reports to reclaim your financial clarity.",
    details: [
      "Catch-up & clean-up bookkeeping",
      "Accounts payable tracking",
      "Accounts receivable management",
      "Aging reports & analysis",
    ],
  },
];

function ServiceCard({ service, index }) {
  const [hovered, setHovered] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      className="relative py-12 md:py-16"
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.15, duration: 0.8 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <ConnectiveLine delay={index * 0.2} />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 mt-8 md:mt-12">
        {/* Number */}
        <div className="md:col-span-2">
          <span
            className="text-[11px] tracking-[0.2em] uppercase font-mono"
            style={{ color: "#D1D1CB" }}
          >
            {service.number}
          </span>
        </div>

        {/* Title & Subtitle */}
        <div className="md:col-span-4">
          <h3
            className="text-2xl md:text-3xl font-heading font-bold tracking-tight"
            style={{ color: "#121212" }}
          >
            {service.title}
          </h3>
          <span
            className="text-[12px] tracking-[0.15em] uppercase mt-2 block font-medium"
            style={{ color: "#2E5BFF" }}
          >
            {service.subtitle}
          </span>
        </div>

        {/* Description */}
        <div className="md:col-span-6">
          <p
            className="text-base leading-relaxed"
            style={{ color: "#121212", opacity: 0.55 }}
          >
            {service.description}
          </p>

          {/* Hover deep-dive */}
          <motion.div
            className="overflow-hidden mt-4"
            initial={false}
            animate={{ height: hovered ? "auto" : 0, opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <div
              className="pt-4"
              style={{ borderTop: "0.5px solid #D1D1CB" }}
            >
              <span
                className="text-[10px] tracking-[0.2em] uppercase font-semibold block mb-3"
                style={{ color: "#D1D1CB" }}
              >
                What's Handled
              </span>
              <ul className="space-y-2">
                {service.details.map((detail, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div
                      className="w-1 h-1 rounded-full flex-shrink-0"
                      style={{ backgroundColor: "#2E5BFF" }}
                    />
                    <span
                      className="text-sm font-medium"
                      style={{ color: "#121212", opacity: 0.7 }}
                    >
                      {detail}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

export default function ServicesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="services"
      className="relative px-6 md:px-16 lg:px-24 py-24 md:py-32"
      style={{ backgroundColor: "#F7F7F2" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-16 md:mb-24">
          <motion.div
            className="md:col-span-6"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span
              className="text-[11px] tracking-[0.3em] uppercase font-semibold block mb-4"
              style={{ color: "#D1D1CB" }}
            >
              Service Anatomy
            </span>
            <h2
              className="text-3xl md:text-5xl font-heading font-bold tracking-tight leading-[1.1]"
              style={{ color: "#121212" }}
            >
              Three components
              <br />
              of your financial
              <br />
              <span style={{ color: "#2E5BFF" }}>foundation</span>.
            </h2>
          </motion.div>

          <motion.div
            className="md:col-span-4 md:col-start-9 flex items-end"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <div className="overflow-hidden rounded-sm">
              <img
                src={SERVICES_IMG}
                alt="High-end textured stationery paper with geometric shadow on concrete surface"
                className="w-full h-48 md:h-56 object-cover"
              />
            </div>
          </motion.div>
        </div>

        {/* Service cards */}
        {services.map((service, i) => (
          <ServiceCard key={service.number} service={service} index={i} />
        ))}
      </div>
    </section>
  );
}