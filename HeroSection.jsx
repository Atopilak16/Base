const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import ConnectiveLine from "./ConnectiveLine";

const HERO_IMG = "https://media.db.com/images/public/6a3a0a47b21f5097a7e82551/ba1b5a556_generated_6ae00e77.png";

export default function HeroSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col justify-end pb-16 md:pb-24 px-6 md:px-16 lg:px-24 overflow-hidden"
      style={{ backgroundColor: "#F7F7F2" }}
    >
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src={HERO_IMG}
          alt="Minimalist office interior with geometric shadows cast through window blinds"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to bottom, rgba(247,247,242,0.3) 0%, rgba(247,247,242,0.85) 60%, rgba(247,247,242,1) 100%)",
          }}
        />
      </div>

      {/* Top brand mark */}
      <motion.div
        className="absolute top-8 left-6 md:left-16 lg:left-24 z-10"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        <span
          className="text-[11px] tracking-[0.3em] uppercase font-semibold"
          style={{ color: "#121212" }}
        >
          Atopilak
        </span>
        <span
          className="text-[11px] tracking-[0.3em] uppercase font-normal ml-2"
          style={{ color: "#D1D1CB" }}
        >
          Bookkeeping
        </span>
      </motion.div>

      {/* Top right info */}
      <motion.div
        className="absolute top-8 right-6 md:right-16 lg:right-24 z-10 text-right"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        <span
          className="text-[11px] tracking-[0.15em] uppercase"
          style={{ color: "#D1D1CB" }}
        >
          Montreal, QC
        </span>
      </motion.div>

      {/* Connective line under brand */}
      <ConnectiveLine className="absolute top-20 left-6 md:left-16 lg:left-24 right-6 md:right-16 lg:right-24 z-10" delay={0.6} />

      {/* Main headline */}
      <div className="relative z-10 max-w-6xl">
        <motion.h1
          className="font-heading font-bold leading-[0.9] tracking-[-0.03em]"
          style={{ color: "#121212", fontSize: "clamp(2.5rem, 7vw, 7rem)" }}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 1, ease: "easeOut" }}
        >
          FINANCIAL
          <br />
          CLARITY IS
          <br />
          <span style={{ color: "#2E5BFF" }}>ARCHITECTURAL</span>
          <span style={{ color: "#D1D1CB" }}>.</span>
        </motion.h1>

        <ConnectiveLine className="mt-8 md:mt-12 max-w-md" delay={1} />

        <motion.p
          className="mt-6 md:mt-8 text-base md:text-lg max-w-lg font-medium"
          style={{ color: "#121212", opacity: 0.6 }}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 0.6, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          Monthly bookkeeping and payroll services for small businesses
          and self-employed professionals who want clean, up-to-date books
          without hiring in-house.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 mt-8 md:mt-10"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <a
            href="#pricing"
            className="inline-flex items-center justify-center px-8 py-3.5 text-[13px] tracking-[0.15em] uppercase font-semibold 
              text-white transition-all duration-300 hover:scale-[1.02]"
            style={{ backgroundColor: "#2E5BFF" }}
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#pricing")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            View Solutions
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-3.5 text-[13px] tracking-[0.15em] uppercase font-semibold 
              border transition-all duration-300 hover:bg-[#121212] hover:text-white"
            style={{ color: "#121212", borderColor: "#121212" }}
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Book a Discovery Call
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 right-6 md:right-16 lg:right-24 z-10 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        <span
          className="text-[10px] tracking-[0.2em] uppercase"
          style={{ color: "#D1D1CB", writingMode: "vertical-rl" }}
        >
          Scroll
        </span>
        <motion.div
          className="w-[0.5px] h-8"
          style={{ backgroundColor: "#D1D1CB" }}
          animate={{ scaleY: [1, 0.4, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}