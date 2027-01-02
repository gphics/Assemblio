import { PDFDocument } from "pdf-lib";


/**
 * @description This function generates the pdf from imgs
 * @param standardizedImgs imgs of the same format
 * @returns pdf blob
 */
export default async function (standardizedImgs: (File | Blob)[]) {
    const newPdf = await PDFDocument.create()

    const pageWidth = 595.28
    const pageHeight = 841.89

    // creating & adding page
    for (let x = 0; x < standardizedImgs.length; x++) {
        const img = standardizedImgs[x]
        const imgBytes = await img.arrayBuffer()

        const embeddedImg = await newPdf.embedPng(imgBytes)

        const page = newPdf.addPage([pageWidth, pageHeight])

        // scaling img 
        const { width, height } = embeddedImg.scaleToFit(pageWidth, pageHeight)

        // draw image at the center of the page
        page.drawImage(embeddedImg, {
            x: (pageWidth - width) / 2,
            y: (pageHeight - height) / 2,
            width,
            height
        })

        // page.drawText(`${x + 1}`, {   
        //     x: pageWidth / 2,
        //     y: 20,
        //     size: 12
        // })
    }
    const pdfBytes = await newPdf.save()

    // creating buffer..
    const pdfBuffer = new ArrayBuffer(pdfBytes.byteLength)

    new Uint8Array(pdfBuffer).set(pdfBytes)

    // ignore
    const pdfBlob = new Blob([pdfBuffer], { type: "application/pdf" })

    return pdfBlob
}