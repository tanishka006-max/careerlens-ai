const pdfParse = require("pdf-parse");

export async function extractTextFromPdf(buffer: Buffer): Promise<string> {
  const data = await pdfParse(buffer);
  const text = data.text.trim();

  if (!text || text.length < 50) {
    throw new Error("Could not extract readable text from this PDF. It may be a scanned image.");
  }

  return text;
}