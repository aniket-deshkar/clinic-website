"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/clinical-excellence", label: "Clinical Excellence" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#fcf9f0]/80 backdrop-blur-md shadow-[0_1px_0_0_rgba(196,200,185,0.15)]">
      <nav className="flex justify-between items-center w-full px-6 lg:px-8 py-4 max-w-screen-2xl mx-auto">
        {/* Logo */}
        <Link
          href="/"
          className="text-lg lg:text-xl font-bold font-headline text-[#283e0d] tracking-tight shrink-0"
        >
          Shri Vyankatesha Ayurved Pratishthan
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-7 font-headline tracking-tight">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`
                  relative pb-1 border-b-2 transition-colors duration-300 inline-flex flex-col items-center justify-center
                  ${
                    isActive
                      ? "text-[#283e0d] font-bold border-[#283e0d]"
                      : "text-[#1c1c18]/70 font-medium border-transparent hover:text-[#3e5622]"
                  }
                `}
              >
                {/* Visible label */}
                <span>{link.label}</span>
                {/* Invisible bold duplicate to reserve width and prevent shifting */}
                <span className="font-bold h-0 overflow-hidden invisible block" aria-hidden="true">{link.label}</span>
              </Link>
            );
          })}
        </div>

        {/* CTA + Hamburger */}
        <div className="flex items-center gap-4">
          <Link
            href="/contact"
            className="hidden sm:inline-flex bg-[#283e0d] text-white px-5 lg:px-6 py-2.5 rounded-md font-label text-sm font-bold uppercase tracking-widest hover:bg-[#2d401f] active:opacity-80 active:scale-[0.99] transition-all duration-300 shadow-sm"
          >
            Book Appointment
          </Link>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-primary"
            aria-label="Toggle menu"
          >
            <span className="material-symbols-outlined text-2xl">
              {mobileOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#fcf9f0] border-t border-outline-variant/20 px-6 pb-6">
          <div className="flex flex-col gap-4 pt-4">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`
                    py-2 font-headline text-lg border-b border-outline-variant/10
                    ${
                      isActive
                        ? "text-[#283e0d] font-bold"
                        : "text-[#1c1c18]/70 font-medium"
                    }
                  `}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="bg-[#283e0d] text-white px-6 py-3 rounded-md font-label text-sm font-bold uppercase tracking-widest text-center mt-2"
            >
              Book Appointment
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
