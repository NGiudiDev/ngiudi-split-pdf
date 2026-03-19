import { PDFDocument } from "pdf-lib";

import path from "path";
import fs from "fs";

async function splitPDF(inputPath, outputDir) {
  // Leer el PDF original
  const existingPdfBytes = fs.readFileSync(inputPath);

  // Cargar el documento
  const pdfDoc = await PDFDocument.load(existingPdfBytes);

  const totalPages = pdfDoc.getPageCount();
  console.log(`Total de páginas: ${totalPages}`);

  // Crear carpeta de salida si no existe
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir);
  }

  // Iterar cada página
  for (let i = 0; i < totalPages; i++) {
    const newPdf = await PDFDocument.create();

    // Copiar la página actual
    const [copiedPage] = await newPdf.copyPages(pdfDoc, [i]);
    newPdf.addPage(copiedPage);

    // Guardar nuevo PDF
    const pdfBytes = await newPdf.save();
    const outputPath = path.join(outputDir, `pagina_${i + 1}.pdf`);

    fs.writeFileSync(outputPath, pdfBytes);

    console.log(`Página ${i + 1} guardada en ${outputPath}`);
  }

  console.log("PDF dividido correctamente 🚀");
}

// USO
const inputFile = "./tu-archivo.pdf";     // tu PDF original
const outputFolder = "./output";          // carpeta destino

splitPDF(inputFile, outputFolder);