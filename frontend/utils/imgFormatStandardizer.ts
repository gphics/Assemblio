
/**
 * @description This function convert img format to a specifi format(outputType)
 * @param imgFile img
 * @param imgPreviewUrl url
 * @param outputType file format type e.g image/png(default) etc...
 * @param [quality=0.9] the quality of the img converted
 * @returns blob
 */
export default async function (imgFile: File, imgPreviewUrl: string, outputType = "image/png", quality = 0.9) {
    const imgObj = new Image()

    imgObj.src = imgPreviewUrl

    await imgObj.decode()

    const canvas = document.createElement("canvas")

    canvas.width = imgObj.naturalWidth
    canvas.height = imgObj.naturalHeight

    const ctx = canvas.getContext("2d")

    ctx?.drawImage(imgObj, 0, 0)

    const blob = await new Promise((resolve, reject) => {
        canvas.toBlob(res => {
            if (res) resolve(res)
            else reject(new Error("Image conversion failed"))

        }, outputType, quality)
    })

    return blob
}