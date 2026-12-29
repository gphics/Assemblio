import { createWorker } from "tesseract.js";

export default async function (image: File) {
    const worker = await createWorker("eng", 1)

    try {
        const { data } = await worker.recognize(image)
        return data.text
    } finally {
        await worker.terminate()
    }
}