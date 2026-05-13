"use client";

import { useState, useCallback } from "react";

// Warna pola lantai
const COLORS = [
  {
    name: "Maroon",
    value: "#780116",
    tw: "bg-[#780116]",
  },
  {
    name: "Honey",
    value: "#F7B538",
    tw: "bg-[#F7B538]",
  },
  {
    name: "Cream",
    value: "#F5ECD7",
    tw: "bg-[#F5ECD7]",
  },
  {
    name: "Dark",
    value: "#2a0008",
    tw: "bg-[#2a0008]",
  },
];

const GRID = 7; // 7x7 grid

function FloorGrid() {
  const [tiles, setTiles] = useState(() =>
    Array(GRID * GRID).fill(0),
  );
  const [activeColor, setActiveColor] =
    useState(1); // default honey
  const [isPainting, setIsPainting] =
    useState(false);

  const paint = useCallback(
    (i) => {
      setTiles((prev) => {
        const next = [...prev];
        next[i] = activeColor;
        return next;
      });
    },
    [activeColor],
  );

  const handleMouseDown = (i) => {
    setIsPainting(true);
    paint(i);
  };

  const handleMouseEnter = (i) => {
    if (isPainting) paint(i);
  };

  const handleMouseUp = () =>
    setIsPainting(false);

  const reset = () =>
    setTiles(Array(GRID * GRID).fill(0));

  const randomize = () => {
    setTiles(
      Array.from({ length: GRID * GRID }, () =>
        Math.floor(Math.random() * COLORS.length),
      ),
    );
  };

  return (
    <div
      className="flex flex-col items-center gap-5 select-none"
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}>
      {/* Label */}
      <div className="text-center">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/40 mb-1">
          Ini mah gabut aja
        </p>
        <p className="text-[10px] text-white/25">
          Klik atau drag untuk warnai
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-7 gap-0.5 rounded-2xl overflow-hidden shadow-2xl shadow-black/50 border border-white/10 bg-[rgba(0,0,0,0.4)] p-0.5">
        {tiles.map((colorIdx, i) => (
          <div
            key={i}
            onMouseDown={() => handleMouseDown(i)}
            onMouseEnter={() =>
              handleMouseEnter(i)
            }
            style={{
              backgroundColor:
                COLORS[colorIdx].value,
            }}
            className="w-11 h-11 cursor-crosshair transition duration-150 ease-linear hover:brightness-125 active:scale-95"
          />
        ))}
      </div>

      {/* Color Picker */}
      <div className="flex items-center gap-2">
        {COLORS.map((c, i) => (
          <button
            key={i}
            onClick={() => setActiveColor(i)}
            title={c.name}
            style={{ backgroundColor: c.value }}
            className={`w-7 h-7 rounded-full border-2 transition-all duration-200 ${
              activeColor === i ?
                "border-white scale-125 shadow-lg shadow-black/40"
              : "border-white/20 hover:border-white/50 hover:scale-110"
            }`}
          />
        ))}
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <button
          onClick={randomize}
          className="text-[11px] font-bold uppercase tracking-widest text-brand-honey/80 border border-brand-honey/30 rounded-full px-4 py-1.5 hover:bg-brand-honey/10 transition">
          ✦ Acak
        </button>
        <button
          onClick={reset}
          className="text-[11px] font-bold uppercase tracking-widest text-white/40 border border-white/15 rounded-full px-4 py-1.5 hover:bg-white/5 transition">
          Reset
        </button>
      </div>
    </div>
  );
}

export default function Kenalin() {
  return (
    <section
      className="min-h-screen w-full px-6 py-20 text-white flex items-center justify-between relative overflow-hidden bg-[linear-gradient(135deg,#780116_0%,#9a1b2f_100%)]"
      id="kenalin">

      {/* LEFT — Interactive Floor Grid */}
      <div className="relative z-10 hidden md:flex flex-1 items-center justify-center">
        <FloorGrid />
      </div>

      {/* RIGHT — Content */}
      <div className="relative z-10 max-w-2xl mr-0 md:mr-8 flex-1">
        <h2 className="font-serif text-5xl md:text-6xl font-bold mb-4 leading-tight">
          The Origin Story
        </h2>
        <h3 className="font-serif text-lg md:text-xl italic mb-8 font-normal opacity-90">
          Berawal dari curhatan{" "}
          <span className="italic text-brand-honey font-bold">
            anak seni
          </span>{" "}
          yang pusing bikin pola lantai...
        </h3>
        <p className="font-sans text-sm md:text-base leading-relaxed opacity-95 max-w-xl">
          Halo! Kenalin, aku{" "}
          <span className="font-bold text-brand-honey">
            Pasha Raditya Putra
          </span>
          . Dengan pacarku{" "}
          <span className="font-bold text-brand-honey">
            Maura Melodia Ibarzely
          </span>
          , berhasil membuat sebuah project
          website, awalnya karena pacarku sering
          mengeluh susahnya bikin pola lantai di
          website store, dan mungkin kamu juga
          mengalami yang sama... nah dengan adanya
          website ini, harapannya kita bisa
          memecahkan masalah itu dan memudahkan
          proses pembuatan deskripsi kalian,
          disini juga kalian bisa bikin tabel
          dengan cepat, yah segitu aja semoga
          terbantu ya..
        </p>
      </div>
    </section>
  );
}
