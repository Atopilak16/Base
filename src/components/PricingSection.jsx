import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import ConnectiveLine from "./ConnectiveLine";

const plans = [
  {
    name: "Basic",
    price: "250",
    description: "Clean books, every month — the essentials for solo operators.",
    features: [
      "All bank & credit card accounts",
      "Monthly transaction categorization & reconciliations",
      "Basic monthly financial statements (P&L, Balance Sheet)",
    ],
    accent: false,
  },
  {
    name: "SmallBiz",
    price: "350",
    description: "Everything in Basic, plus full payroll — built for growing teams.",
    features: [
      "Everything in Basic",
      "Payroll processing for up to 25 employees or contractors",
      "Payroll remittance calculations & submissions",
      "Basic year-end slips support",
    ],
    accent: true,
  },
  {
    name: "Extra",
    price: "500",
    description: "The complete solution — catch-up work, AP/AR, and full oversight.",
    features: [
      "Everything in SmallBiz",
      "Catch-up / clean-up work (set hours per month)",
      "Accounts payable & receivable tracking",
      "Aging reports & analysis",
    ],
    accent: false,
  },
];

function PricingCard({ plan, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      className="relative flex flex-col p-8 md:p-10"
      style={{
        backgroundColor: plan.accent ? "#121212" : "transparent",
        border: plan.accent ? "none" : "0.5px solid #D1D1CB",
      }}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.15, duration: 0.7 }}
    >
      {plan.accent && (
        <div
          className="absolute top-0 left-8 md:left-10 h-[2px] w-12"
          style={{ backgroundColor: "#2E5BFF" }}
        />
      )}

      <div className="mb-8">
        <span
          className="text-[11px] tracking-[0.2em] uppercase font-semibold"
          style={{ color: plan.accent ? "rgba(255,255,255,0.35)" : "#D1D1CB" }}
        >
          {plan.name}
        </span>
        <div className="flex items-baseline gap-1 mt-3">
          <span
            className="text-4xl md:text-5xl font-heading font-bold tracking-tight"
            style={{ color: plan.accent ? "#F7F7F2" : "#121212" }}
          >
            ${plan.price}
          </span>
          <span
            className="text-sm font-medium"
            style={{ color: plan.accent ? "rgba(255,255,255,0.3)" : "#D1D1CB" }}
          >
            /mo
          </span>
        </div>
        <p
          className="text-sm mt-3 leading-relaxed"
          style={{
            color: plan.accent ? "rgba(255,255,255,0.45)" : "rgba(18,18,18,0.5)",
          }}
        >
          {plan.description}
        </p>
      </div>

      <div
        className="h-[0.5px] w-full mb-6"
        style={{
          backgroundColor: plan.accent ? "rgba(255,255,255,0.1)" : "#D1D1CB",
        }}
      />

      <ul className="space-y-3 flex-1">
        {plan.features.map((feature, i) => (
          <li key={i} className="flex items-start gap-3">
            <div
              className="w-1 h-1 rounded-full mt-2 flex-shrink-0"
              style={{ backgroundColor: "#2E5BFF" }}
            />
            <span
              className="text-sm leading-relaxed"
              style={{
                color: plan.accent ? "rgba(255,255,255,0.6)" : "rgba(18,18,18,0.6)",
              }}
            >
              {feature}
            </span>
          </li>
        ))}
      </ul>

      <a
        href="#contact"
        className="mt-8 inline-flex items-center justify-center py-3.5 text-[12px] tracking-[0.15em] uppercase font-semibold 
          transition-all duration-300"
        style={{
          backgroundColor: plan.accent ? "#2E5BFF" : "transparent",
          color: plan.accent ? "#fff" : "#121212",
          border: plan.accent ? "none" : "0.5px solid #121212",
        }}
        onClick={(e) => {
          e.preventDefault();
          document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
        }}
        onMouseEnter={(e) => {
          if (!plan.accent) {
            e.currentTarget.style.backgroundColor = "#121212";
            e.currentTarget.style.color = "#fff";
          }
        }}
        onMouseLeave={(e) => {
          if (!plan.accent) {
            e.currentTarget.style.backgroundColor = "transparent";
            e.currentTarget.style.color = "#121212";
          }
        }}
      >
        Get Started
      </a>
    </motion.div>
  );
}

export default function PricingSection() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-100px" });

  return (
    <section
      id="pricing"
      className="relative px-6 md:px-16 lg:px-24 py-24 md:py-32"
      style={{ backgroundColor: "#F7F7F2" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16 md:mb-24">
          <motion.span
            className="text-[11px] tracking-[0.3em] uppercase font-semibold block mb-4"
            style={{ color: "#D1D1CB" }}
            initial={{ opacity: 0 }}
            animate={headerInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8 }}
          >
            Solutions
          </motion.span>
          <motion.h2
            className="text-3xl md:text-5xl font-heading font-bold tracking-tight leading-[1.1]"
            style={{ color: "#121212" }}
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.8 }}
          >
            Transparent pricing.
            <br />
            <span style={{ color: "#2E5BFF" }}>No surprises.</span>
          </motion.h2>
          <ConnectiveLine className="max-w-24 mx-auto mt-8" delay={0.3} />
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px md:gap-0">
          {plans.map((plan, i) => (
            <PricingCard key={plan.name} plan={plan} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}