// Keep document processing local, including OCR language data and workers.
import { copyFile, cp, mkdir } from "node:fs/promises";
import { basename } from "node:path";

const folder = "public/resume-tools";
await mkdir(folder, { recursive: true });
for (const asset of [
  "pdfjs-dist/build/pdf.worker.min.mjs",
  "tesseract.js/dist/worker.min.js",
  "tesseract.js/dist/worker.min.js.LICENSE.txt",
  "tesseract.js-core/tesseract-core-lstm.wasm.js",
  "@tesseract.js-data/eng/4.0.0_best_int/eng.traineddata.gz",
]) {
  await copyFile(`node_modules/${asset}`, `${folder}/${basename(asset)}`);
}
for (const dir of ["wasm", "cmaps", "standard_fonts"]) {
  await cp("node_modules/pdfjs-dist/" + dir, folder + "/" + dir, { recursive: true });
}
