import type { Worker } from "tesseract.js";
import { orderedText, type Span } from "./layout";

const assets = "/resume-tools/";
type Progress = (status: string) => void;

function xml(bytes: Uint8Array) {
  const doc = new DOMParser().parseFromString(new TextDecoder().decode(bytes), "application/xml");
  if (doc.querySelector("parsererror"))
    throw new Error("Unable to read this Word document. Try saving it as PDF.");
  return doc;
}

async function word(bytes: Uint8Array) {
  const { unzipSync } = await import("fflate");
  let total = 0;
  const files = unzipSync(bytes, {
    filter(file) {
      if (!/^word\/(?:_rels\/)?(?:document|header\d+|footer\d+)\.xml(?:\.rels)?$/.test(file.name))
        return false;
      total += file.originalSize;
      if (total > 12 * 1024 * 1024) throw new Error("The expanded Word document is too large. Try a PDF.");
      return true;
    },
  });
  if (!files["word/document.xml"]) throw new Error("Please use a DOCX document or export it to PDF.");
  const parts = Object.keys(files).filter((path) => path.endsWith(".xml"));
  const priority = (path: string) => (path.includes("header") ? 0 : path.includes("footer") ? 2 : 1);
  return parts
    .sort((a, b) => priority(a) - priority(b))
    .map((path) => {
      const rels = files[path.replace("word/", "word/_rels/") + ".rels"];
      const targets = new Map<string, string>();
      if (rels)
        for (const rel of xml(rels).getElementsByTagNameNS("*", "Relationship")) {
          const target = rel.getAttribute("Target") || "";
          if (/^(https?:|mailto:)/i.test(target))
            targets.set(rel.getAttribute("Id") || "", target.replace(/^mailto:/, ""));
        }
      const doc = xml(files[path]);
      function read(node: Element): string {
        switch (node.localName) {
          case "t":
            return node.textContent || "";
          case "tab":
            return " | ";
          case "br":
          case "cr":
            return "\n";
          case "del":
          case "pPr":
          case "rPr":
            return "";
        }
        const content = Array.from(node.children, read).join("");
        if (node.localName === "hyperlink") {
          const url = targets.get(node.getAttribute("r:id") || "");
          if (url && !url.includes(content)) return content + " " + url;
        }
        if (node.localName === "p") return content + "\n";
        return content;
      }
      return read(doc.documentElement);
    })
    .join("\n");
}

function canvasFor(w: number, h: number, maxScale = 3) {
  const scale = Math.min(maxScale, 3000 / Math.max(w, h), Math.sqrt(5500000 / (w * h)));
  const canvas = document.createElement("canvas");
  canvas.width = Math.ceil(w * scale);
  canvas.height = Math.ceil(h * scale);
  return { canvas, scale };
}

export async function readResume(file: File, progress: Progress, signal: AbortSignal, forceScan = false) {
  if (!file.size || file.size > 10 * 1024 * 1024) throw new Error("Choose a non-empty file up to 10 MB.");
  const ext = file.name.split(".").pop()?.toLowerCase();
  const bytes = new Uint8Array(await file.arrayBuffer());
  signal.throwIfAborted();
  if (ext === "txt") return { text: new TextDecoder().decode(bytes), scanned: false };
  if (ext === "docx") return { text: await word(bytes), scanned: false };

  let worker: Worker | undefined;
  let pageLabel = "";
  const stop = () => {
    void worker?.terminate();
  };
  async function scan(canvas: HTMLCanvasElement) {
    progress("Loading English text recognition…");
    signal.throwIfAborted();
    if (!worker) {
      const { createWorker, PSM } = await import("tesseract.js");
      worker = await createWorker("eng", 1, {
        workerPath: assets + "worker.min.js",
        workerBlobURL: false,
        corePath: assets + "tesseract-core-lstm.wasm.js",
        langPath: assets,
        logger: ({ status, progress: ratio }) => {
          if (status === "recognizing text")
            progress("Scanning " + pageLabel + " · " + Math.round(ratio * 100) + "%");
        },
      });
      signal.throwIfAborted();
      await worker.setParameters({ tessedit_pageseg_mode: PSM.AUTO });
    }
    const result = await worker.recognize(canvas);
    canvas.width = 0;
    // OCR can confuse a first-person pronoun with a column separator.
    return result.data.text.replace(
      /^\| (?=(?:am|build|design|develop|work|have|create|enjoy|specialize)\b)/gm,
      "I ",
    );
  }
  signal.addEventListener("abort", stop);
  try {
    if (ext && ["png", "jpg", "jpeg", "webp"].includes(ext)) {
      const bitmap = await createImageBitmap(file);
      const { canvas } = canvasFor(bitmap.width, bitmap.height, 2);
      const context = canvas.getContext("2d")!;
      context.fillStyle = "#fff";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      bitmap.close();
      pageLabel = "image";
      return { text: await scan(canvas), scanned: true };
    }
    if (ext !== "pdf")
      throw new Error("Choose PDF, DOCX, TXT, PNG, JPG or WebP. For a .doc file, export to PDF first.");
    const pdf = await import("pdfjs-dist");
    pdf.GlobalWorkerOptions.workerSrc = assets + "pdf.worker.min.mjs";
    const task = pdf.getDocument({
      data: bytes,
      maxImageSize: 24000000,
      wasmUrl: assets + "wasm/",
      standardFontDataUrl: assets + "standard_fonts/",
      cMapUrl: assets + "cmaps/",
      cMapPacked: true,
    });
    const destroy = () => {
      void task.destroy();
    };
    signal.addEventListener("abort", destroy);
    const pages = [];
    let scanned = false;
    try {
      const doc = await task.promise;
      if (doc.numPages > 12) throw new Error("Import up to 12 pages at a time.");
      for (let i = 1; i <= doc.numPages; i++) {
        signal.throwIfAborted();
        pageLabel = "page " + i + " of " + doc.numPages;
        progress("Reading " + pageLabel);
        const page = await doc.getPage(i);
        const view = page.getViewport({ scale: 1 });
        const spans: Span[] = [];
        const content = await page.getTextContent();
        for (const item of content.items) {
          if (!("str" in item)) continue;
          const [x, y] = view.convertToViewportPoint(item.transform[4], item.transform[5]);
          spans.push({ text: item.str, x, y, width: item.width, height: item.height || 10 });
        }
        let text = orderedText(spans, view.width);
        let pageScanned = false;
        if (forceScan || text.replace(/[^\p{L}]/gu, "").length < 35 || (text.match(/�/g) || []).length > 8) {
          const { canvas, scale } = canvasFor(view.width, view.height);
          await page.render({ canvas, viewport: page.getViewport({ scale }) }).promise;
          const recognized = await scan(canvas);
          if (recognized.trim()) text = recognized;
          scanned = pageScanned = true;
        }
        // Hyperlinks in many PDF résumés have only an icon or a short label.
        const annotations = await page.getAnnotations();
        for (const { url, rect } of annotations) {
          if (!url || !/^(https?:|mailto:)/i.test(url) || text.includes(url)) continue;
          const link = url.replace(/^mailto:/, "");
          const [, y] = view.convertToViewportPoint(rect[0], rect[1]);
          const row = spans.find((s) => Math.abs(s.y - y) <= s.height && s.text.trim().length > 1);
          const match = row?.text.trim();
          if (match && !pageScanned && text.includes(match))
            text = text.replace(match, () => match + " " + link);
          else text += "\n" + link;
        }
        pages.push(text);
        page.cleanup();
      }
      return { text: pages.join("\n"), scanned };
    } catch (e) {
      if (e instanceof Error && e.name === "PasswordException")
        throw new Error("Unlock this PDF and save a copy before importing.");
      throw e;
    } finally {
      signal.removeEventListener("abort", destroy);
      await task.destroy();
    }
  } finally {
    signal.removeEventListener("abort", stop);
    stop();
  }
}
