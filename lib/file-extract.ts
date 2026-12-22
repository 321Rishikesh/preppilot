import "server-only";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import mammoth from "mammoth";
import { PDFParse } from "pdf-parse";

const pdfWorkerUrl = pathToFileURL(join(process.cwd(), "node_modules", "pdfjs-dist", "legacy", "build", "pdf.worker.mjs")).href;

const MAX_FILE_SIZE = 8 * 1024 * 1024;

export async function extractDocument(file: File) {
  if (file.size > MAX_FILE_SIZE) throw new Error("Files must be 8 MB or smaller.");
  const name = file.name.toLowerCase();
  if (!name.endsWith(".pdf") && !name.endsWith(".docx")) throw new Error("Only PDF and DOCX files are supported.");
  const buffer = Buffer.from(await file.arrayBuffer());
  if (name.endsWith(".pdf")) {
    PDFParse.setWorker(pdfWorkerUrl);
    const parser = new PDFParse({ data: buffer });
    try { return (await parser.getText()).text.trim().slice(0, 50_000); } finally { await parser.destroy(); }
  }
  const result = await mammoth.extractRawText({ buffer });
  return result.value.trim().slice(0, 50_000);
}
