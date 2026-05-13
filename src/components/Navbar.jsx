"use client";

import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Kenalin", href: "#kenalin" },
    { name: "Fitur", href: "#fitur" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="bg-brand-honey text-brand-maroon sticky top-0 z-50 shadow-md">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo / Brand */}
          <a
            href="#"
            className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-brand-maroon rounded-lg flex items-center justify-center transform group-hover:scale-105 transition-transform duration-300">
              <span className="text-brand-honey font-black text-xl">
                M
              </span>
            </div>
            <span className="font-black font-sans text-2xl tracking-tight group-hover:text-brand-maroon-dark transition-colors duration-300">
              Mudahkeun
            </span>
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-16">
            {navLinks.map((link, index) => (
              <li key={index}>
                <a
                  href={link.href}
                  className="font-black font-sans relative py-2 hover:text-brand-maroon-dark transition-colors duration-300 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-brand-maroon-dark after:transition-all after:duration-300 hover:after:w-full">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA Button */}
          <a
            href="/kanvas"
            className="hidden md:inline-block bg-brand-maroon text-brand-honey px-6 py-2.5 rounded-lg font-bold font-sans hover:bg-brand-maroon-dark hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300">
            Get Started
          </a>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-brand-maroon/10 transition-colors duration-300"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24">
              {isOpen ?
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M6 18L18 6M6 6l12 12"
                />
              : <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              }
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-brand-maroon/20 animate-fadeIn">
            <ul className="flex flex-col gap-3">
              {navLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="block font-bold font-sans py-2 px-4 rounded-lg hover:bg-brand-maroon/10 hover:text-brand-maroon-dark transition-all duration-300"
                    onClick={() =>
                      setIsOpen(false)
                    }>
                    {link.name}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/kanvas"
                  className="block bg-brand-maroon text-brand-honey text-center font-bold font-sans py-3 px-6 rounded-lg hover:bg-brand-maroon-dark transition-all duration-300"
                  onClick={() =>
                    setIsOpen(false)
                  }>
                  Get Started
                </a>
              </li>
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
}
