import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function ConnectiveLine({ direction = "horizontal", className = "", delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  if (direction === "vertical") {
    return (
      <div ref={ref} className={className}>
        <motion.div
          className="w-[0.5px] h-full"
          style={{ backgroundColor: "#D1D1CB", originY: 0 }}
          initial={{ scaleY: 0 }}
          animate={inView ? { scaleY: 1 } : { scaleY: 0 }}
          transition={{ duration: 1.2, ease: "easeOut", delay }}
        />
      </div>
    );
  }

  return (
    <div ref={ref} className={className}>
      <motion.div
        className="h-[0.5px] w-full"
        style={{ backgroundColor: "#D1D1CB", originX: 0 }}
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 1.2, ease: "easeOut", delay }}
      />
    </div>
  );
}