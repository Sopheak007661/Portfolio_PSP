// PdfToWord.jsx
// Install:  npm i pdfjs-dist docx
// Works with Vite (the "?url" import below). For other bundlers, point
// GlobalWorkerOptions.workerSrc at your copy of pdf.worker.min.mjs.

import React from 'react'
import { useRef, useState } from "react";
import * as pdfjsLib from "pdfjs-dist";
import workerSrc from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import { Document, Packer, Paragraph, TextRun, HeadingLevel } from "docx";

pdfjsLib.GlobalWorkerOptions.workerSrc = workerSrc;

// Group the text items of one page into lines (keeps font size for heading detection)
function pageLines(items) {
  const rows = [];
  items
    .filter((i) => i.str && i.str.trim() !== "")
    .forEach((i) => {
      const y = i.transform[5];
      const size = Math.abs(i.transform[3]) || i.height || 10;
      let row = rows.find((r) => Math.abs(r.y - y) < 3);
      if (!row) {
        row = { y, size: 0, parts: [] };
        rows.push(row);
      }
      row.size = Math.max(row.size, size);
      row.parts.push({ x: i.transform[4], w: i.width, s: i.str });
    });

  rows.sort((a, b) => b.y - a.y);

  return rows.map((r) => {
    r.parts.sort((a, b) => a.x - b.x);
    let text = "";
    let end = null;
    r.parts.forEach((p) => {
      if (end !== null && p.x - end > 1 && !text.endsWith(" ") && !p.s.startsWith(" ")) text += " ";
      text += p.s;
      end = p.x + p.w;
    });
    return { y: r.y, size: r.size, text: text.trim() };
  });
}

async function convertPdfToDocx(file, onProgress) {
  const data = new Uint8Array(await file.arrayBuffer());
  const pdf = await pdfjsLib.getDocument({ data }).promise;

  const pages = [];
  for (let n = 1; n <= pdf.numPages; n++) {
    const page = await pdf.getPage(n);
    const content = await page.getTextContent();
    pages.push(pageLines(content.items));
    onProgress(n / pdf.numPages);
  }

  const sizes = pages.flat().map((l) => l.size).sort((a, b) => a - b);
  if (!sizes.length) {
    throw new Error("No text found. This PDF may be a scanned image (OCR is not supported).");
  }
  const bodySize = sizes[Math.floor(sizes.length / 2)]; // median = body text

  const children = [];
  pages.forEach((lines, pageIndex) => {
    let buffer = [];
    let prev = null;
    let firstOnPage = pageIndex > 0;

    const flush = () => {
      if (!buffer.length) return;
      const size = buffer[0].size;
      const text = buffer.map((l) => l.text).join(" ");
      const isHeading = size > bodySize * 1.25;
      children.push(
        new Paragraph({
          pageBreakBefore: firstOnPage,
          spacing: { after: 140 },
          heading: isHeading
            ? size > bodySize * 1.6
              ? HeadingLevel.HEADING_1
              : HeadingLevel.HEADING_2
            : undefined,
          children: [
            new TextRun({
              text,
              bold: isHeading,
              size: Math.round(Math.min(size, 36) * 2) || 22, // half-points
              font: "Khmer OS",
            }),
          ],
        })
      );
      firstOnPage = false;
      buffer = [];
    };

    lines.forEach((l) => {
      if (prev && (prev.y - l.y > prev.size * 1.7 || Math.abs(l.size - prev.size) > 1.5)) flush();
      buffer.push(l);
      prev = l;
    });
    flush();
  });

  const doc = new Document({ sections: [{ children }] });
  return Packer.toBlob(doc);
}

export default function PdfToWord() {
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  const [blob, setBlob] = useState(null);
  const [error, setError] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef(null);

  const pickFile = (f) => {
    if (!f) return;
    if (f.type !== "application/pdf" && !f.name.toLowerCase().endsWith(".pdf")) {
      setError("Please choose a PDF file.");
      return;
    }
    setFile(f);
    setBlob(null);
    setError("");
    setProgress(0);
  };

  const reset = () => {
    setFile(null);
    setBlob(null);
    setError("");
    setProgress(0);
  };

  const handleConvert = async () => {
    setBusy(true);
    setError("");
    setBlob(null);
    try {
      setBlob(await convertPdfToDocx(file, setProgress));
    } catch (e) {
      setError(e.message || "Conversion failed.");
    }
    setBusy(false);
  };

  const handleDownload = () => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = file.name.replace(/\.pdf$/i, "") + ".docx";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="p2w">
      <style>{css}</style>
      <div className="p2w-wrap">
        <h1>PDF to Word</h1>
        <p className="p2w-sub">
          Convert text-based PDFs to editable .docx. Files stay in your browser.
        </p>

        <div className="p2w-card">
          <div
            className={"p2w-drop" + (dragOver ? " over" : "")}
            onClick={() => inputRef.current.click()}
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(false);
              pickFile(e.dataTransfer.files[0]);
            }}
          >
            <b>Drop a PDF here or click to browse</b>
            <span className="p2w-muted">Text, headings and page breaks are kept</span>
          </div>

          <input
            ref={inputRef}
            type="file"
            accept="application/pdf,.pdf"
            hidden
            onChange={(e) => pickFile(e.target.files[0])}
          />

          {file && (
            <div className="p2w-file">
              <span>
                {file.name}
                <span className="p2w-muted"> · {(file.size / 1024 / 1024).toFixed(2)} MB</span>
              </span>
              <button className="ghost" onClick={reset}>Remove</button>
            </div>
          )}

          {busy && (
            <div className="p2w-bar">
              <i style={{ width: Math.round(progress * 100) + "%" }} />
            </div>
          )}

          {file && (
            <div className="p2w-row">
              <button onClick={handleConvert} disabled={busy}>
                {busy ? `Converting… ${Math.round(progress * 100)}%` : "Convert"}
              </button>
              {blob && <button onClick={handleDownload}>Download .docx</button>}
            </div>
          )}

          {blob && <div className="p2w-ok">Done. Your Word file is ready.</div>}
          {error && <div className="p2w-err">{error}</div>}
        </div>
      </div>
    </div>
  );
}

const css = `
.p2w{--bg:#f6f7fb;--card:#fff;--text:#1b1f2a;--muted:#6b7280;--accent:#2563eb;--border:#d7dbe6;--ok:#16a34a;--err:#dc2626;
  background:var(--bg);color:var(--text);min-height:100vh;display:flex;justify-content:center;padding:24px 16px;
  font-family:system-ui,-apple-system,"Segoe UI","Khmer OS",sans-serif;box-sizing:border-box}
@media (prefers-color-scheme:dark){.p2w{--bg:#10131a;--card:#181c26;--text:#e8eaf0;--muted:#98a0b3;--accent:#60a5fa;--border:#2c3345}}
.p2w *{box-sizing:border-box}
.p2w-wrap{width:100%;max-width:560px}
.p2w h1{font-size:1.5rem;margin:0 0 4px}
.p2w-sub{color:var(--muted);margin:0 0 20px}
.p2w-card{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:20px}
.p2w-drop{border:2px dashed var(--border);border-radius:12px;padding:36px 16px;text-align:center;cursor:pointer;transition:.15s}
.p2w-drop.over,.p2w-drop:hover{border-color:var(--accent);background:rgba(37,99,235,.06)}
.p2w-drop b{display:block;margin-bottom:4px}
.p2w-muted{color:var(--muted);font-size:.9rem}
.p2w-file{display:flex;justify-content:space-between;gap:12px;align-items:center;margin-top:16px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;word-break:break-all}
.p2w button{font:inherit;border:0;border-radius:10px;padding:11px 18px;cursor:pointer;background:var(--accent);color:#fff;font-weight:600}
.p2w button.ghost{background:transparent;color:var(--muted);border:1px solid var(--border);padding:6px 10px;font-weight:400}
.p2w button:disabled{opacity:.5;cursor:not-allowed}
.p2w-row{display:flex;gap:10px;margin-top:16px;flex-wrap:wrap}
.p2w-bar{height:8px;background:var(--border);border-radius:99px;overflow:hidden;margin-top:16px}
.p2w-bar>i{display:block;height:100%;background:var(--accent);transition:width .2s}
.p2w-ok{color:var(--ok);margin-top:14px}
.p2w-err{color:var(--err);margin-top:14px}
`;




// import React from 'react'

// function PDF_Word(){
//     return (
//         <h1>Converter PDF to Word</h1>
//     )
// }

// export default PDF_Word;