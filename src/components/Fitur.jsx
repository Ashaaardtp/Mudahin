"use client";

import { useState } from "react";
import {
  HandGrabbing,
  ArrowsInLineVertical,
  Table,
  Export,
} from "@phosphor-icons/react";

const features = [
  {
    icon: HandGrabbing,
    label: "Drag & Drop\nPanggung",
    shortLabel: "Drag & Drop",
    desc: "Atur urutan elemen pola lantai kamu semudah seret dan lepas. Nggak perlu input manual lagi!",
    color: "#780116",
  },
  {
    icon: ArrowsInLineVertical,
    label: "Anti-Keluar\nJalur",
    shortLabel: "Anti-Keluar Jalur",
    desc: "Sistem otomatis menjaga strukturmu tetap rapi dan sesuai format. Nggak bakal berantakan.",
    color: "#780116",
  },
  {
    icon: Table,
    label: "Tabel Tanpa\nDrama",
    shortLabel: "Tabel Instan",
    desc: "Buat tabel deskripsi produk dalam hitungan detik. Tinggal isi, langsung jadi.",
    color: "#780116",
  },
  {
    icon: Export,
    label: "Export Sekali\nKlik",
    shortLabel: "Export Instan",
    desc: "Hasil kerjamu langsung bisa di-copy atau export. Satu klik, beres.",
    color: "#780116",
  },
];

export default function Fitur() {
  const [active, setActive] = useState(null);

  const toggle = (i) =>
    setActive(active === i ? null : i);

  return (
    <section
      className="relative w-full py-20 px-6 flex flex-col items-center overflow-hidden bg-[linear-gradient(160deg,#6b0013_0%,#780116_50%,#5a0111_100%)]"
      id="fitur">
      <div className="absolute inset-0 pointer-events-none pattern-diagonal" />

      {/* Heading */}
      <div className="relative z-10 text-center mb-12">
        <h2 className="font-[Georgia,serif] text-4xl md:text-5xl font-bold text-white mb-2">
          What Can It Do?
        </h2>
        <p className="font-[Georgia,serif] text-white/70 text-base italic">
          Apa aja yang bisa kamu lakuin di sini?
        </p>
      </div>

      {/* Golden Card */}
      <div
        className="relative z-10 w-full max-w-3xl rounded-2xl px-6 py-8 shadow-2xl shadow-black/40
                      bg-[linear-gradient(135deg,#F7B538_0%,#e8a420_100%)]">
        {/* Features Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {features.map((f, i) => {
            const Icon = f.icon;
            const isActive = active === i;

            return (
              <button
                key={i}
                onClick={() => toggle(i)}
                className={`flex flex-col items-center gap-3 rounded-xl px-3 py-4
                            transition-all duration-300 outline-none
                            focus-visible:ring-2 focus-visible:ring-brand-maroon/50
                            ${
                              isActive ?
                                "-translate-y-1 bg-[rgba(120,1,22,0.12)] shadow-[0_8px_24px_rgba(120,1,22,0.2)]"
                              : "bg-transparent"
                            }`}>
                {/* Icon container */}
                <div
                  className={`transition-all duration-300 ${isActive ? "scale-[1.15]" : "scale-100"}`}>
                  <Icon
                    size={44}
                    weight={
                      isActive ? "fill" : (
                        "regular"
                      )
                    }
                    color={f.color}
                    className={`transition-all duration-300 ${isActive ? "drop-shadow-[0_4px_8px_rgba(120,1,22,0.3)]" : ""}`}
                  />
                </div>

                {/* Label */}
                <p
                  className={`font-sans whitespace-pre-line text-xs font-bold text-center
                              leading-snug transition-colors duration-200
                              ${isActive ? "text-brand-maroon" : "text-[#8a4000]"}`}>
                  {f.label}
                </p>

                {/* Active indicator dot */}
                <div
                  className={`w-1.5 h-1.5 rounded-full bg-brand-maroon transition-all duration-300
                              ${isActive ? "opacity-100 scale-100" : "opacity-0 scale-0"}`}
                />
              </button>
            );
          })}
        </div>

        {/* Expanded Description Panel
            maxHeight dinamis dari state → tetap pakai style */}
        <div
          className={`overflow-hidden transition-all duration-300 ease-in-out ${
            active !== null ?
              "max-h-30 opacity-100"
            : "max-h-0 opacity-0"
          }`}>
          {active !== null && (
            <div className="mt-5 rounded-xl px-5 py-4 flex items-start gap-4 bg-[rgba(120,1,22,0.1)]">
              <div className="w-1 self-stretch rounded-full shrink-0 bg-brand-maroon" />
              <div>
                <p className="text-sm font-bold mb-1 text-brand-maroon">
                  {features[active].shortLabel}
                </p>
                <p className="text-sm leading-relaxed text-brand-maroon-dark">
                  {features[active].desc}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Hint */}
      <p className="relative z-10 mt-5 text-white/30 text-xs tracking-widest uppercase">
        Klik fitur untuk tahu lebih lanjut
      </p>
    </section>
  );
}
