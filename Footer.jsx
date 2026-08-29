import React from "react";
import ConnectiveLine from "./ConnectiveLine";

export default function Footer() {
  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      className="px-6 md:px-16 lg:px-24 py-16 md:py-20"
      style={{ backgroundColor: "#121212" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-4">
            <span
              className="text-[13px] tracking-[0.25em] uppercase font-bold block"
              style={{ color: "#F7F7F2" }}
            >
              Atopilak
            </span>
            <span
              className="text-[13px] tracking-[0.25em] uppercase font-normal block"
              style={{ color: "rgba(255,255,255,0.3)" }}
            >
              Bookkeeping
            </span>
            <p
              className="text-sm leading-relaxed mt-4 max-w-xs"
              style={{ color: "rgba(255,255,255,0.35)" }}
            >
              Clean books, clear minds.
              Monthly bookkeeping and payroll for
              small businesses in Montreal and beyond.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2 md:col-start-6">
            <span
              className="text-[10px] tracking-[0.2em] uppercase font-semibold block mb-4"
              style={{ color: "rgba(255,255,255,0.25)" }}
            >
              Navigate
            </span>
            <ul className="space-y-2.5">
              {[
                { label: "Services", href: "#services" },
                { label: "Process", href: "#process" },
                { label: "About", href: "#about" },
                { label: "Pricing", href: "#pricing" },
                { label: "Contact", href: "#contact" },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => scrollTo(item.href)}
                    className="text-sm font-medium transition-opacity hover:opacity-100"
                    style={{ color: "rgba(255,255,255,0.5)" }}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3 md:col-start-9">
            <span
              className="text-[10px] tracking-[0.2em] uppercase font-semibold block mb-4"
              style={{ color: "rgba(255,255,255,0.25)" }}
            >
              Get in Touch
            </span>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="mailto:info@atopilakbookkeeping.ca"
                  className="text-sm font-medium transition-opacity hover:opacity-100"
                  style={{ color: "rgba(255,255,255,0.5)" }}
                >
                  info@atopilakbookkeeping.ca
                </a>
              </li>
              <li>
                <a
                  href="tel:+12638812750"
                  className="text-sm font-medium transition-opacity hover:opacity-100"
                  style={{ color: "rgba(255,255,255,0.5)" }}
                >
                  +1 (263) 881-2750
                </a>
              </li>
              <li>
                <span
                  className="text-sm font-medium"
                  style={{ color: "rgba(255,255,255,0.5)" }}
                >
                  11960 rue Grenet, Montreal, QC
                </span>
              </li>
              <li>
                <a
                  href="https://wa.me/12638812750"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold transition-opacity hover:opacity-100"
                  style={{ color: "#2E5BFF" }}
                >
                  WhatsApp →
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-16 pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
          style={{ borderTop: "0.5px solid rgba(255,255,255,0.08)" }}
        >
          <span
            className="text-[11px] tracking-[0.1em]"
            style={{ color: "rgba(255,255,255,0.2)" }}
          >
            © {new Date().getFullYear()} Atopilak Bookkeeping Services. All rights reserved.
          </span>
          <div className="flex gap-6">
            <a
              href="mailto:info@atopilakbookkeeping.ca"
              className="text-[11px] tracking-[0.1em] transition-opacity hover:opacity-70"
              style={{ color: "rgba(255,255,255,0.25)" }}
            >
              Privacy Policy
            </a>
            <a
              href="mailto:info@atopilakbookkeeping.ca"
              className="text-[11px] tracking-[0.1em] transition-opacity hover:opacity-70"
              style={{ color: "rgba(255,255,255,0.25)" }}
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}