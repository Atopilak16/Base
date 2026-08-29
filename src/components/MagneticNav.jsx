import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export default function MagneticNav() {
  const [expanded, setExpanded] = useState(false);

  const handleClick = (href) => {
    setExpanded(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.div
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50"
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 2.8, duration: 0.6 }}
    >
      <motion.div
        className="relative overflow-hidden"
        animate={{
          height: expanded ? "auto" : 40,
          width: expanded ? "auto" : 160,
        }}
        transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
        style={{
          background: expanded
            ? "rgba(18, 18, 18, 0.85)"
            : "rgba(18, 18, 18, 0.6)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderRadius: expanded ? 16 : 20,
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        {!expanded && (
          <div className="flex items-center justify-center h-10 px-6">
            <div className="flex items-center gap-2">
              <div className="w-1 h-1 rounded-full bg-[#2E5BFF]" />
              <span className="text-[11px] tracking-[0.2em] uppercase text-white/70 font-medium">
                Navigate
              </span>
              <div className="w-1 h-1 rounded-full bg-[#2E5BFF]" />
            </div>
          </div>
        )}

        <AnimatePresence>
          {expanded && (
            <motion.div
              className="flex items-center gap-1 px-3 py-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => handleClick(item.href)}
                  className="px-4 py-2 text-[13px] tracking-wide text-white/70 hover:text-white 
                    hover:bg-white/10 rounded-lg transition-all duration-200 whitespace-nowrap font-medium"
                >
                  {item.label}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}