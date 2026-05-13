"use client";

import React, {
  useState,
  useRef,
  useCallback,
  useEffect,
} from "react";
import {
  Trash2,
  Plus,
  Copy,
  Lock,
  Bold,
  Italic,
  Underline,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Edit,
  MoreVertical,
} from "lucide-react";

const defaultColumn = {
  key: "",
  label: "Kolom Baru",
  width: 150,
  bold: false,
  italic: false,
  underline: false,
  align: "left",
};

export default function TableMode() {
  const [columns, setColumns] = useState([
    {
      key: "id",
      label: "ID",
      width: 80,
      bold: true,
      italic: false,
      underline: false,
      align: "center",
    },
    {
      key: "name",
      label: "Nama",
      width: 200,
      bold: false,
      italic: false,
      underline: false,
      align: "left",
    },
    {
      key: "email",
      label: "Email",
      width: 250,
      bold: false,
      italic: false,
      underline: false,
      align: "left",
    },
  ]);
  const [rows, setRows] = useState([
    { id: 1, name: "", email: "" },
    { id: 2, name: "", email: "" },
    { id: 3, name: "", email: "" },
  ]);
  const [autoNumber, setAutoNumber] =
    useState(true);
  const [margins, setMargins] = useState({
    top: 20,
    right: 20,
    bottom: 20,
    left: 20,
  });
  const [editingHeader, setEditingHeader] =
    useState(null);
  const [activeToolbar, setActiveToolbar] =
    useState(null);
  const [resizing, setResizing] = useState(null);
  const tableRef = useRef(null);

  const handleAddRow = () => {
    const newRow = {
      id: autoNumber ? rows.length + 1 : "",
    };
    columns
      .slice(autoNumber ? 1 : 0)
      .forEach((col) => (newRow[col.key] = ""));
    setRows([...rows, newRow]);
  };

  const handleAddColumn = () => {
    const newKey = `col_${Date.now()}`;
    const newCol = {
      ...defaultColumn,
      key: newKey,
    };
    setColumns([...columns, newCol]);
    setRows(
      rows.map((row) => ({
        ...row,
        [newKey]: "",
      })),
    );
  };

  const toggleAutoNumber = (checked) => {
    setAutoNumber(checked);
    if (checked) {
      // Add or update ID column
      let newColumns = [...columns];
      if (columns[0]?.key !== "id") {
        newColumns = [
          {
            key: "id",
            label: "ID",
            width: 80,
            bold: true,
            italic: false,
            underline: false,
            align: "center",
          },
          ...columns,
        ];
      } else {
        newColumns[0] = {
          ...newColumns[0],
          align: "center",
          bold: true,
        };
      }
      setColumns(newColumns);
      setRows(
        rows.map((row, i) => ({
          ...row,
          id: i + 1,
        })),
      );
    } else {
      // Remove ID column if it exists
      if (columns[0]?.key === "id") {
        const colKey = columns[0].key;
        setColumns(columns.slice(1));
        setRows(
          rows.map((row) => {
            const newRow = { ...row };
            delete newRow[colKey];
            return newRow;
          }),
        );
      }
    }
  };

  const handleDeleteRow = (index) => {
    const newRows = rows.filter(
      (_, i) => i !== index,
    );
    if (autoNumber) {
      newRows.forEach(
        (row, i) => (row.id = i + 1),
      );
    }
    setRows(newRows);
  };

  const handleDeleteColumn = (colIndex) => {
    if (colIndex === 0 && autoNumber) return;
    const colKey = columns[colIndex].key;
    setColumns(
      columns.filter((_, i) => i !== colIndex),
    );
    setRows(
      rows.map((row) => {
        const newRow = { ...row };
        delete newRow[colKey];
        return newRow;
      }),
    );
  };

  const handleCellChange = (
    rowIndex,
    colKey,
    value,
  ) => {
    if (colKey === "id" && autoNumber) return;
    const newRows = [...rows];
    newRows[rowIndex][colKey] = value;
    setRows(newRows);
  };

  const handleHeaderEdit = (
    colIndex,
    newLabel,
  ) => {
    const newColumns = [...columns];
    newColumns[colIndex].label = newLabel;
    setColumns(newColumns);
    setEditingHeader(null);
  };

  const toggleFormat = (colIndex, format) => {
    const newColumns = [...columns];
    newColumns[colIndex][format] =
      !newColumns[colIndex][format];
    setColumns(newColumns);
  };

  const setAlign = (colIndex, align) => {
    const newColumns = [...columns];
    newColumns[colIndex].align = align;
    setColumns(newColumns);
  };

  const handleMarginChange = (
    position,
    value,
  ) => {
    setMargins({
      ...margins,
      [position]: Number(value) || 0,
    });
  };

  const handleResizeStart = (e, colIndex) => {
    setResizing({
      colIndex,
      startX: e.clientX,
      startWidth: columns[colIndex].width,
    });
  };

  const handleResizeMove = useCallback(
    (e) => {
      if (!resizing) return;
      const deltaX = e.clientX - resizing.startX;
      const newWidth = Math.max(
        50,
        resizing.startWidth + deltaX,
      );
      const newColumns = [...columns];
      newColumns[resizing.colIndex].width =
        newWidth;
      setColumns(newColumns);
    },
    [resizing, columns],
  );

  const handleResizeEnd = () => {
    setResizing(null);
  };

  const copyToClipboard = async () => {
    const html = generateHTML();
    const plain = html
      .replace(
        /<style[^>]*>[\s\S]*?<\/style>/gi,
        "",
      )
      .replace(/<[^>]+>/g, "")
      .replace(/\s+\n/g, "\n")
      .trim();

    try {
      if (
        navigator.clipboard &&
        window.ClipboardItem
      ) {
        const blob = new Blob([html], {
          type: "text/html",
        });
        const textBlob = new Blob([plain], {
          type: "text/plain",
        });
        await navigator.clipboard.write([
          new ClipboardItem({
            "text/html": blob,
            "text/plain": textBlob,
          }),
        ]);
      } else {
        await navigator.clipboard.writeText(html);
      }
      alert(
        "Tabel berhasil disalin ke clipboard! Paste ke Word akan menjadi tabel.",
      );
    } catch (err) {
      console.error("Gagal menyalin:", err);
      alert(
        "Gagal menyalin tabel. Pastikan browser mendukung Clipboard HTML.",
      );
    }
  };

  const generateHTML = () => {
    const totalWidth = columns.reduce(
      (sum, col) => sum + col.width,
      0,
    );
    const tableHTML = `
      <table style="border-collapse: collapse; width: ${totalWidth}px; margin: ${margins.top}px ${margins.right}px ${margins.bottom}px ${margins.left}px; font-family: Calibri, Arial, sans-serif;">
        <thead>
          <tr>
            ${columns
              .map(
                (col) => `
              <th style="border: 1px solid #000; padding: 8px; text-align: ${col.align}; width: ${col.width}px; font-weight: ${col.bold ? "bold" : "normal"}; font-style: ${col.italic ? "italic" : "normal"}; text-decoration: ${col.underline ? "underline" : "none"};">
                ${col.label}
              </th>
            `,
              )
              .join("")}
          </tr>
        </thead>
        <tbody>
          ${rows
            .map(
              (row) => `
            <tr>
              ${columns
                .map(
                  (col) => `
                <td style="border: 1px solid #000; padding: 8px; text-align: ${col.align}; font-weight: ${col.bold ? "bold" : "normal"}; font-style: ${col.italic ? "italic" : "normal"}; text-decoration: ${col.underline ? "underline" : "none"};">
                  ${row[col.key] || ""}
                </td>
              `,
                )
                .join("")}
            </tr>
          `,
            )
            .join("")}
        </tbody>
      </table>
    `;
    return tableHTML;
  };

  useEffect(() => {
    if (resizing) {
      document.addEventListener(
        "mousemove",
        handleResizeMove,
      );
      document.addEventListener(
        "mouseup",
        handleResizeEnd,
      );
    } else {
      document.removeEventListener(
        "mousemove",
        handleResizeMove,
      );
      document.removeEventListener(
        "mouseup",
        handleResizeEnd,
      );
    }
    return () => {
      document.removeEventListener(
        "mousemove",
        handleResizeMove,
      );
      document.removeEventListener(
        "mouseup",
        handleResizeEnd,
      );
    };
  }, [resizing, handleResizeMove]);

  return (
    <div className="w-full bg-[#0a0505] text-white p-6 md:p-8">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-1">
            Advanced Table Editor
          </h2>
          <p className="text-white/60 text-sm">
            Powerful table editor with rich
            formatting and Word export
          </p>
        </div>

        {/* Control Panel */}
        <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 space-y-4">
          <div className="flex flex-wrap gap-3 mb-4 pb-4 border-b border-white/10">
            <button
              onClick={handleAddRow}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm font-medium">
              <Plus size={16} />+ Baris
            </button>
            <button
              onClick={handleAddColumn}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-sm font-medium">
              <Plus size={16} />+ Kolom
            </button>
            <button
              onClick={copyToClipboard}
              className="flex items-center gap-2 px-4 py-2 bg-[#F7B538] text-[#0a0505] rounded-lg hover:bg-yellow-400 transition text-sm font-bold">
              <Copy size={16} />
              Copy for Word
            </button>
          </div>

          <div className="flex items-center gap-3 mb-4 pb-4 border-b border-white/10">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={autoNumber}
                onChange={(e) =>
                  toggleAutoNumber(
                    e.target.checked,
                  )
                }
                className="w-4 h-4 accent-[#F7B538] rounded"
              />
              <span className="flex items-center gap-2 text-white/80 font-medium text-sm">
                <Lock size={14} />
                Auto Number
              </span>
            </label>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { key: "top", label: "Atas" },
              { key: "right", label: "Kanan" },
              { key: "bottom", label: "Bawah" },
              { key: "left", label: "Kiri" },
            ].map((item) => (
              <div key={item.key}>
                <label className="block text-xs font-medium text-white/60 mb-1.5">
                  Margin {item.label} (px)
                </label>
                <input
                  type="number"
                  min="0"
                  value={margins[item.key]}
                  onChange={(e) =>
                    handleMarginChange(
                      item.key,
                      e.target.value,
                    )
                  }
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:ring-2 focus:ring-[#F7B538] focus:border-transparent"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="bg-white/[0.02] border border-white/10 rounded-xl overflow-hidden">
          <div
            style={{
              paddingTop: `${margins.top}px`,
              paddingRight: `${margins.right}px`,
              paddingBottom: `${margins.bottom}px`,
              paddingLeft: `${margins.left}px`,
            }}
            className="bg-white">
            <div className="overflow-x-auto">
              <table
                ref={tableRef}
                className="border-collapse border border-black min-w-full">
                <thead>
                  <tr>
                    {columns.map((col, i) => (
                      <th
                        key={col.key}
                        className="border border-black px-4 py-3 text-left font-semibold text-gray-900 text-sm relative"
                        style={{
                          width: col.width,
                          minWidth: col.width,
                        }}>
                        <div className="flex items-center justify-between gap-2">
                          {editingHeader === i ?
                            <input
                              type="text"
                              defaultValue={
                                col.label
                              }
                              onBlur={(e) =>
                                handleHeaderEdit(
                                  i,
                                  e.target.value,
                                )
                              }
                              onKeyDown={(e) =>
                                e.key ===
                                  "Enter" &&
                                handleHeaderEdit(
                                  i,
                                  e.target.value,
                                )
                              }
                              className="flex-1 px-2 py-1 border border-gray-300 rounded text-sm"
                              autoFocus
                            />
                          : <span
                              className={`cursor-pointer ${col.bold ? "font-bold" : ""} ${col.italic ? "italic" : ""} ${col.underline ? "underline" : ""}`}
                              style={{
                                textAlign:
                                  col.align,
                              }}
                              onClick={() =>
                                setEditingHeader(
                                  i,
                                )
                              }>
                              {col.label}
                            </span>
                          }
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() =>
                                setActiveToolbar(
                                  (
                                    activeToolbar ===
                                      i
                                  ) ?
                                    null
                                  : i,
                                )
                              }
                              className="p-1 hover:bg-gray-200 rounded">
                              <MoreVertical
                                size={14}
                              />
                            </button>
                            {!(
                              i === 0 &&
                              autoNumber
                            ) && (
                              <button
                                onClick={() =>
                                  handleDeleteColumn(
                                    i,
                                  )
                                }
                                className="p-1 text-red-500 hover:bg-red-50 rounded">
                                <Trash2
                                  size={14}
                                />
                              </button>
                            )}
                          </div>
                        </div>
                        {/* Floating Toolbar */}
                        {activeToolbar === i && (
                          <div className="absolute top-full left-0 mt-1 bg-white border border-gray-300 rounded shadow-lg p-2 z-10">
                            <div className="flex gap-1 mb-2">
                              <button
                                onClick={() =>
                                  toggleFormat(
                                    i,
                                    "bold",
                                  )
                                }
                                className={`p-1 rounded ${col.bold ? "bg-gray-200" : ""}`}>
                                <Bold size={14} />
                              </button>
                              <button
                                onClick={() =>
                                  toggleFormat(
                                    i,
                                    "italic",
                                  )
                                }
                                className={`p-1 rounded ${col.italic ? "bg-gray-200" : ""}`}>
                                <Italic
                                  size={14}
                                />
                              </button>
                              <button
                                onClick={() =>
                                  toggleFormat(
                                    i,
                                    "underline",
                                  )
                                }
                                className={`p-1 rounded ${col.underline ? "bg-gray-200" : ""}`}>
                                <Underline
                                  size={14}
                                />
                              </button>
                            </div>
                            <div className="flex gap-1">
                              <button
                                onClick={() =>
                                  setAlign(
                                    i,
                                    "left",
                                  )
                                }
                                className={`p-1 rounded ${col.align === "left" ? "bg-gray-200" : ""}`}>
                                <AlignLeft
                                  size={14}
                                />
                              </button>
                              <button
                                onClick={() =>
                                  setAlign(
                                    i,
                                    "center",
                                  )
                                }
                                className={`p-1 rounded ${col.align === "center" ? "bg-gray-200" : ""}`}>
                                <AlignCenter
                                  size={14}
                                />
                              </button>
                              <button
                                onClick={() =>
                                  setAlign(
                                    i,
                                    "right",
                                  )
                                }
                                className={`p-1 rounded ${col.align === "right" ? "bg-gray-200" : ""}`}>
                                <AlignRight
                                  size={14}
                                />
                              </button>
                            </div>
                          </div>
                        )}
                        {/* Resize Handle */}
                        <div
                          className="absolute top-0 right-0 w-1 h-full bg-gray-400 cursor-col-resize opacity-0 hover:opacity-100"
                          onMouseDown={(e) =>
                            handleResizeStart(
                              e,
                              i,
                            )
                          }
                        />
                      </th>
                    ))}
                    <th className="border border-black px-4 py-3 text-center w-12">
                      Aksi
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, rowIndex) => (
                    <tr
                      key={rowIndex}
                      className="hover:bg-gray-50">
                      {columns.map((col) => (
                        <td
                          key={`${rowIndex}-${col.key}`}
                          className="border border-black px-4 py-3"
                          style={{
                            textAlign: col.align,
                            fontWeight:
                              col.bold ? "bold"
                              : "normal",
                            fontStyle:
                              col.italic ?
                                "italic"
                              : "normal",
                            textDecoration:
                              col.underline ?
                                "underline"
                              : "none",
                          }}>
                          {(
                            col.key === "id" &&
                            autoNumber
                          ) ?
                            <span className="text-gray-700 font-medium">
                              {row[col.key]}
                            </span>
                          : <input
                              type="text"
                              value={
                                row[col.key] || ""
                              }
                              onChange={(e) =>
                                handleCellChange(
                                  rowIndex,
                                  col.key,
                                  e.target.value,
                                )
                              }
                              placeholder="—"
                              className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm text-gray-900"
                              style={{
                                textAlign:
                                  col.align,
                                fontWeight:
                                  col.bold ?
                                    "bold"
                                  : "normal",
                                fontStyle:
                                  col.italic ?
                                    "italic"
                                  : "normal",
                                textDecoration:
                                  col.underline ?
                                    "underline"
                                  : "none",
                              }}
                            />
                          }
                        </td>
                      ))}
                      <td className="border border-black px-4 py-3 text-center">
                        <button
                          onClick={() =>
                            handleDeleteRow(
                              rowIndex,
                            )
                          }
                          className="p-1 text-red-500 hover:bg-red-50 rounded">
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
