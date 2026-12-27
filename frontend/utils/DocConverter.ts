import init, * as oxi from "@oxidocs/wasm"
import { pptxToPdf } from "@s8fy/pptx-converter"
import detectDocFormat from "./detectDocFormat";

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

    convertableMimetype = [
        // ".pdf",
        // "application/pdf",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",

        "application/vnd.openxmlformats-officedocument.presentationml.presentation",

        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    ];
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


    async globalConverter(file: File | Blob) {
        const docType = detectDocFormat(file.type)
        let result: any;
        switch (docType) {
            case "docx":
                result = await this.convertDocxToPDF(file)
                break;
            case "pptx":
                result = await this.convertPptxToPdf(file)
                break
            case "xlsx":
                result = await this.convertXlsxToPDF(file)

            default:
                break;
        }

        const resultBlob = new Blob([result], { type: "application/pdf" })
        return resultBlob
    }
}