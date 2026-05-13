"use client";

import {
  useEffect,
  useRef,
  useState,
  useCallback,
} from "react";
import TableMode from "@/components/TableMode";

// ─── Konfigurasi Dimensi ─────────────────────────────────────────────────────
const CANVAS_W = 850;
const CANVAS_H = 650;

const RECT_STAGE = [
  { x: 100, y: 80 },
  { x: 750, y: 80 },
  { x: 750, y: 430 },
  { x: 100, y: 430 },
];

const TRAP_STAGE = [
  { x: 100, y: 430 },
  { x: 750, y: 430 },
  { x: 650, y: 550 },
  { x: 200, y: 550 },
];

export default function FloorPlanCanvas() {
  const canvasElRef = useRef(null);
  const fabricRef = useRef(null);
  const fabricMod = useRef(null);

  // VIEW MODE: 'pola' | 'tabel'
  const [viewMode, setViewMode] =
    useState("pola");
  const [isClient, setIsClient] = useState(false);

  const [color1, setColor1] = useState("#F7B538");
  const [color2, setColor2] = useState("#780116");
  const [hlColor, setHlColor] =
    useState("#3b82f6");
  const [hlType, setHlType] = useState("rect"); // 'rect' atau 'circle'
  const [size, setSize] = useState(35);
  const [selected, setSelected] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;
    let canvas;
    (async () => {
      const fabric = await import("fabric");
      fabricMod.current = fabric;

      canvas = new fabric.Canvas(
        canvasElRef.current,
        {
          width: CANVAS_W,
          height: CANVAS_H,
          backgroundColor: "transparent",
          preserveObjectStacking: true,
        },
      );
      fabricRef.current = canvas;

      const rectBase = new fabric.Polygon(
        RECT_STAGE,
        {
          fill: "rgba(0, 0, 0, 0.02)",
          stroke: "#000000",
          strokeWidth: 2,
          selectable: false,
          evented: false,
          name: "__stage_base",
        },
      );

      const trapBase = new fabric.Polygon(
        TRAP_STAGE,
        {
          fill: "rgba(0, 0, 0, 0.05)",
          stroke: "#000000",
          strokeWidth: 2,
          selectable: false,
          evented: false,
          name: "__stage_trap",
        },
      );

      canvas.add(rectBase, trapBase);
      canvas.renderAll();

      canvas.on("selection:created", () =>
        setSelected(true),
      );
      canvas.on("selection:cleared", () =>
        setSelected(false),
      );
    })();

    return () => canvas?.dispose();
  }, [isClient]);

  // ── Fungsi Tambah Highlight dengan Efek Memudar ─────────────────────────────
  const addHighlight = useCallback(() => {
    const fabric = fabricMod.current;
    const canvas = fabricRef.current;
    if (!fabric || !canvas) return;

    const commonProps = {
      left: CANVAS_W / 2 - 50,
      top: CANVAS_H / 2 - 50,
      name: "highlight",
      transparentCorners: false,
      cornerColor: hlColor,
      cornerStyle: "circle",
      cornerSize: 8,
    };

    let hlShape;
    const gradientOptions = {
      type: "radial",
      coords: {
        r1: 0,
        r2: 50, // default radius/setengah lebar
        x1: 50,
        y1: 50,
        x2: 50,
        y2: 50,
      },
      colorStops: [
        { offset: 0, color: hlColor + "99" }, // Tengah agak pekat
        { offset: 1, color: hlColor + "00" }, // Pinggir memudar total
      ],
    };

    if (hlType === "rect") {
      hlShape = new fabric.Rect({
        ...commonProps,
        width: 100,
        height: 100,
        fill: new fabric.Gradient(
          gradientOptions,
        ),
      });
    } else {
      hlShape = new fabric.Circle({
        ...commonProps,
        radius: 50,
        fill: new fabric.Gradient(
          gradientOptions,
        ),
      });
    }

    canvas.insertAt(hlShape, 2, false);
    canvas.setActiveObject(hlShape);
    canvas.renderAll();
  }, [hlColor, hlType]);

  // ── Fungsi Tambah Penari ───────────────────────────────────────────────────
  const addDancer = useCallback(() => {
    const fabric = fabricMod.current;
    const canvas = fabricRef.current;
    if (!fabric || !canvas) return;

    const r = size;
    const circle = new fabric.Circle({
      radius: r,
      fill: new fabric.Gradient({
        type: "radial",
        coords: {
          x1: r,
          y1: r,
          x2: r,
          y2: r,
          r1: 0,
          r2: r,
        },
        colorStops: [
          { offset: 0, color: color1 },
          { offset: 0.8, color: color2 },
          { offset: 1, color: color2 + "00" },
        ],
      }),
      left: CANVAS_W / 2 - r,
      top: 250,
      name: "dancer",
      hasControls: false,
      borderColor: "#000000",
      borderDashArray: [4, 4],
    });

    canvas.add(circle);
    canvas.bringObjectToFront(circle);
    canvas.setActiveObject(circle);
    canvas.renderAll();
  }, [color1, color2, size]);

  const deleteSelected = useCallback(() => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    const obj = canvas.getActiveObject();
    if (obj && !obj.name?.startsWith("__")) {
      canvas.remove(obj);
      canvas.discardActiveObject();
      canvas.renderAll();
    }
  }, []);

  const exportPNG = useCallback(() => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    const dataURL = canvas.toDataURL({
      format: "png",
      multiplier: 2,
    });
    const a = document.createElement("a");
    a.href = dataURL;
    a.download = "pola-lantai-pro.png";
    a.click();
  }, []);

  if (!isClient) {
    return (
      <div className="min-h-screen bg-[#0a0505]" />
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0505] text-white font-sans flex flex-col">
      {/* ── NAVBAR ── */}
      <nav className="sticky top-0 z-50 w-full bg-[#0a0505] border-b border-white/5 backdrop-blur-md">
        <div className="max-w-[1400px] mx-auto px-6 h-16 flex items-center justify-between gap-6">
          {/* LOGO */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#F7B538] to-[#E5A300] flex items-center justify-center shadow-lg">
              <span className="text-[#0a0505] font-black text-[10px]">
                M
              </span>
            </div>
            <span className="text-lg font-black tracking-[0.2em] text-white">
              MUDAHKEUN
            </span>
          </div>

          {/* MODE TOGGLE */}
          <div className="relative inline-flex items-center bg-white/5 border border-white/10 rounded-full p-1">
            <div
              className="absolute top-1 bottom-1 w-1/2 bg-[#F7B538] rounded-full shadow-md transition-all duration-300 ease-out"
              style={{
                transform:
                  viewMode === "pola" ?
                    "translateX(0)"
                  : "translateX(100%)",
              }}
            />
            <button
              onClick={() => setViewMode("pola")}
              className={`relative z-10 px-6 py-1.5 text-[11px] font-bold uppercase tracking-wider transition-colors duration-300 ${
                viewMode === "pola" ?
                  "text-[#0a0505]"
                : "text-white/60 hover:text-white"
              }`}>
              Pola Lantai
            </button>
            <button
              onClick={() => setViewMode("tabel")}
              className={`relative z-10 px-6 py-1.5 text-[11px] font-bold uppercase tracking-wider transition-colors duration-300 ${
                viewMode === "tabel" ?
                  "text-[#0a0505]"
                : "text-white/60 hover:text-white"
              }`}>
              Tabel
            </button>
          </div>

          {/* PLACEHOLDER RIGHT ( Kosong / bisa diisi icon user dll ) */}
          <div className="w-40" />
        </div>
      </nav>

      {/* ── MAIN CONTENT ── */}
      <main className="flex-1 flex items-center justify-center p-6">
        <div className="flex gap-8 items-start max-w-[1200px] w-full">
          {/* SIDEBAR ( Hanya muncul di mode Pola Lantai ) */}
          {viewMode === "pola" && (
            <div className="flex flex-col gap-4 bg-white/[0.03] border border-white/10 p-5 rounded-3xl w-52 shadow-xl transition-all duration-300 ease-in-out fade-in">
              <div className="text-center mb-2">
                <span className="text-[10px] font-black tracking-widest text-[#F7B538] uppercase">
                  Highlight Area
                </span>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[9px] font-bold text-white/40 uppercase">
                  Pilih Bentuk
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() =>
                      setHlType("rect")
                    }
                    className={`py-2 rounded-lg border text-[10px] font-bold transition-all ${hlType === "rect" ? "bg-[#F7B538] text-[#780116] border-[#F7B538]" : "bg-transparent border-white/10 text-white/60"}`}>
                    KOTAK
                  </button>
                  <button
                    onClick={() =>
                      setHlType("circle")
                    }
                    className={`py-2 rounded-lg border text-[10px] font-bold transition-all ${hlType === "circle" ? "bg-[#F7B538] text-[#780116] border-[#F7B538]" : "bg-transparent border-white/10 text-white/60"}`}>
                    BULAT
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[9px] font-bold text-white/40 uppercase">
                  Warna Memudar
                </label>
                <input
                  type="color"
                  value={hlColor}
                  onChange={(e) =>
                    setHlColor(e.target.value)
                  }
                  className="w-full h-12 rounded-xl cursor-pointer bg-transparent border border-white/10"
                />
              </div>

              <button
                onClick={addHighlight}
                className="mt-2 bg-white/10 hover:bg-white/20 text-white font-bold py-3 rounded-xl text-[10px] tracking-wider transition-all border border-white/5">
                + BUAT SHAPE
              </button>
            </div>
          )}

          {/* AREA UTAMA */}
          <div className="flex-1 flex flex-col items-center gap-6">
            {viewMode === "pola" && (
              <div className="rounded-[40px] border-4 border-white/5 bg-white overflow-hidden shadow-2xl transition-opacity duration-300 ease-in-out fade-in">
                <canvas ref={canvasElRef} />
              </div>
            )}

            {viewMode === "tabel" && (
              <div className="w-full bg-white rounded-2xl shadow-xl fade-in overflow-hidden">
                <TableMode />
              </div>
            )}

            {/* FOOTER CONTROLS ( Hanya di mode Pola Lantai ) */}
            {viewMode === "pola" && (
              <div className="w-full bg-white/[0.03] border border-white/10 rounded-2xl p-6 flex flex-wrap items-end gap-6 shadow-xl transition-all duration-300 ease-in-out fade-in">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest">
                    Warna Penari
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={color1}
                      onChange={(e) =>
                        setColor1(e.target.value)
                      }
                      className="w-10 h-10 rounded-lg bg-transparent border border-white/10"
                    />
                    <input
                      type="color"
                      value={color2}
                      onChange={(e) =>
                        setColor2(e.target.value)
                      }
                      className="w-10 h-10 rounded-lg bg-transparent border border-white/10"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2 flex-1 min-w-[150px]">
                  <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest">
                    Ukuran Penari: {size}px
                  </label>
                  <input
                    type="range"
                    min={15}
                    max={65}
                    value={size}
                    onChange={(e) =>
                      setSize(+e.target.value)
                    }
                    className="w-full accent-[#F7B538] h-1.5"
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={addDancer}
                    className="bg-[#F7B538] text-[#780116] font-black px-6 py-3 rounded-xl text-xs hover:scale-105 transition-all">
                    + PENARI
                  </button>
                  <button
                    onClick={deleteSelected}
                    disabled={!selected}
                    className="border border-red-500/30 text-red-500 font-bold px-5 py-3 rounded-xl text-xs disabled:opacity-20 transition-all hover:bg-red-500/10">
                    HAPUS
                  </button>
                  <button
                    onClick={exportPNG}
                    className="bg-[#780116] text-white font-black px-6 py-3 rounded-xl text-xs border border-white/10 hover:brightness-125 transition-all">
                    EXPORT PNG
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* ── FADE TRANSITION STYLES ── */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .fade-in {
          animation: fadeIn 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
