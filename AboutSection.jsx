const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import ConnectiveLine from "./ConnectiveLine";

const ABOUT_IMG = "https://media.db.com/images/public/6a3a0a47b21f5097a7e82551/43f846369_generated_7bf51921.png";

const stats = [
  { value: "100%", label: "Remote Service" },
  { value: "30", label: "Day Onboarding" },
  { value: "24/7", label: "Access to Books" },
];

export default function AboutSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      className="relative px-6 md:px-16 lg:px-24 py-24 md:py-32"
      style={{ backgroundColor: "#F7F7F2" }}
    >
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16">
          {/* Image column */}
          <motion.div
            className="md:col-span-5"
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="overflow-hidden rounded-sm">
              <img
                src={ABOUT_IMG}
                alt="Modern glass and concrete skyscraper with clean geometric lines"
                className="w-full h-[400px] md:h-[550px] object-cover"
              />
            </div>
          </motion.div>