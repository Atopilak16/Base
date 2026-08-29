import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LedgerLoader({ onComplete }) {
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = 100 / steps;
    const interval = duration / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= 100) {
        current = 100;
        clearInterval(timer);
        setTimeout(() => {
          setVisible(false);
          setTimeout(onComplete, 600);
        }, 300);
      }
      setCount(current);
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end justify-end"
          style={{ backgroundColor: "#F7F7F2" }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          <div className="p-8 md:p-12">
            <div className="font-mono text-xs tracking-widest" style={{ color: "#D1D1CB" }}>
              LOADING
            </div>
            <div className="flex items-baseline gap-1 mt-1">
              <span
                className="text-4xl md:text-5xl font-semibold tracking-tight tabular-nums"
                style={{ color: "#121212", fontFamily: "var(--font-heading)" }}
              >
                {count.toFixed(2)}
              </span>
              <span
                className="text-lg font-medium"
                style={{ color: "#D1D1CB" }}
              >
                %
              </span>
            </div>
            <div className="mt-3 h-[0.5px] w-32" style={{ backgroundColor: "#D1D1CB" }}>
              <motion.div
                className="h-full"
                style={{ backgroundColor: "#2E5BFF" }}
                animate={{ width: `${count}%` }}
                transition={{ duration: 0.05 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}