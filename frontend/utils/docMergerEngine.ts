import { PDFDocument } from "pdf-lib";

/**
 * @description This function merges multiple pdfs together
 * @param pdfFiles 
 * @returns bytes
 */
export default async function (pdfFiles: (File | Blob)[]) {
    const mergedPdf = await PDFDocument.create()

    for (const file of pdfFiles) {
        const buffer = new Uint8Array(await file.arrayBuffer())
        const sourcePdf = await PDFDocument.load(buffer)

        const pages = await mergedPdf.copyPages(
            sourcePdf,
            sourcePdf.getPageIndices()
        )

        pages.forEach(page => mergedPdf.addPage(page))
    }

    return await mergedPdf.save()
}