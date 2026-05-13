"use client";

import { useEffect, useState } from "react";
import {
  InstagramLogo,
  LinkedinLogo,
  GithubLogo,
  X,
  WhatsappLogo,
  Envelope,
} from "@phosphor-icons/react";

export default function Footer() {
  const [showModal, setShowModal] =
    useState(false);
  const [year, setYear] = useState(2026);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setYear(new Date().getFullYear());
  }, []);

  return (
    <>
      <footer className="w-full px-8 py-6 text-white bg-[linear-gradient(135deg,#780116_0%,#9a1b2f_100%)]">
        <div className="flex items-center justify-between gap-6">
          <div className="flex flex-col">
            <span className="text-md font-black uppercase tracking-[0.2em] text-white">
              MUDAH
              <span className="text-[#F7B538]">
                KEUN
              </span>
            </span>
            <span className="text-sm text-white/40 font-bold italic mt-0.5">
              Simple Steps. Perfect Layout.
            </span>
          </div>

          {/* Nav links */}
          <nav className="flex items-center gap-1">
            {["Kenalin", "Fitur", "Contact"].map(
              (item, i) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="px-5 py-1 text-sm text-white/80 hover:text-white transition-colors duration-200
                           border-l border-white/20 first:border-l-0">
                  {item}
                </a>
              ),
            )}
          </nav>

          {/* CTA Button */}
          <button
            onClick={() => setShowModal(true)}
            className="rounded-full border border-white/60 px-5 py-2 text-sm font-semibold text-white
                       hover:bg-white hover:text-brand-maroon transition-all duration-300">
            Contact Me
          </button>
        </div>

        {/* Divider */}
        <div className="mt-4 border-t border-white/10" />

        {/* Bottom row — copyright + social icons */}
        <div className="mt-3 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="text-sm text-white/70">
            © {year ? `${year} ` : ""}Mudahkeun.
            All rights reserved.
            <span className="block text-white/50 mt-1">
              Made with Fuiyoh energy by Mpash
            </span>
          </div>

          <div className="flex justify-end gap-3">
            {[
              {
                Icon: InstagramLogo,
                href: "#",
                label: "Instagram",
              },
              {
                Icon: LinkedinLogo,
                href: "#",
                label: "LinkedIn",
              },
              {
                Icon: GithubLogo,
                href: "#",
                label: "GitHub",
              },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="text-white/30 hover:text-white transition-colors duration-200">
                <Icon
                  size={18}
                  weight="regular"
                />
              </a>
            ))}
          </div>
        </div>
      </footer>

      {/* Contact Modal */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
          onClick={() => setShowModal(false)}>
          {/* Modal Content */}
          <div
            className="relative w-full max-w-sm mx-4 p-6 bg-white rounded-2xl shadow-2xl animate-fadeIn"
            onClick={(e) => e.stopPropagation()}>
            {/* Close Button */}
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Close modal">
              <X size={24} weight="bold" />
            </button>

            {/* Title */}
            <h2 className="text-xl font-bold text-gray-800 mb-6">
              Hubungi Saya
            </h2>

            {/* Contact Items */}
            <div className="flex flex-col gap-4">
              {/* WhatsApp */}
              <a
                href="https://wa.me/6289509135859"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 rounded-xl bg-[#25D366]/10 hover:bg-[#25D366]/20 transition-colors group">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#25D366] text-white">
                  <WhatsappLogo
                    size={20}
                    weight="fill"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-gray-500 uppercase tracking-wide">
                    WhatsApp
                  </span>
                  <span className="text-sm font-medium text-gray-800 group-hover:text-[#25D366] transition-colors">
                    0895-0913-5859
                  </span>
                </div>
              </a>

              {/* Email */}
              <a
                href="mailto:pshhaaa04@gmail.com"
                className="flex items-center gap-3 p-4 rounded-xl bg-brand-maroon/10 hover:bg-brand-maroon/20 transition-colors group">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-brand-maroon text-white">
                  <Envelope
                    size={20}
                    weight="fill"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-gray-500 uppercase tracking-wide">
                    Email
                  </span>
                  <span className="text-sm font-medium text-gray-800 group-hover:text-brand-maroon transition-colors">
                    pshhaaa04@gmail.com
                  </span>
                </div>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
