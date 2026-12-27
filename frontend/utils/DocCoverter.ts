import init, * as oxi from "@oxidocs/wasm"
import { pptxToPdf } from "@s8fy/pptx-converter"

// initializing WASM
let initialized: any;

async function initializeOxidocs() {

    // ensuring WASM get initialized only once
    if (!initialized) {
        initialized = init()
    }

    await initialized
}

/**
 * @description This class exposes three utility functions to convert docs(docx,pptx.xlsx) to pdf
 */
export default class {
    constructor() {

    }

    /**
     * @description This method convert docs to pdf
     * @param file 
     * @returns bytes
     */
    async convertDocxToPDF(file: File | Blob) {
        await initializeOxidocs()
        const bytesData = new Uint8Array(await file.arrayBuffer())
        return oxi.docx_to_pdf_with_title(bytesData, "assemblio-docshift.pdf")
    }

    /**
     * @description This method convert xlsx to pdf
     * @param file 
     * @returns bytes
     */
    async convertXlsxToPDF(file: File | Blob) {
        await initializeOxidocs()
        const bytesData = new Uint8Array(await file.arrayBuffer())
        return oxi.xlsx_to_pdf(bytesData, "assemblio-docshift.pdf")
    }

    /**
     * @description This method convert pptx to pdf
     * @param file 
     * @returns bytes
     */
    async convertPptxToPdf(file: File | Blob) {
        const result = await pptxToPdf(file)

        return result.data
    }
}