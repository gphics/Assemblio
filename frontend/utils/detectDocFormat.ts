
export default function (format: string) {
    const acceptableMimetype = [
        ".pdf",
        "application/pdf",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",

        "application/vnd.openxmlformats-officedocument.presentationml.presentation",

        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    ];
    type outputType = "pptx" | "pdf" | "xlsx" | "docx"
    let docFormat: outputType = "pdf"
    switch (format) {
        case acceptableMimetype[0]:
            docFormat = "pdf"
            break;

        case acceptableMimetype[1]:
            docFormat = "pdf"
            break;

        case acceptableMimetype[2]:
            docFormat = "docx"
            break;
        case acceptableMimetype[3]:
            docFormat = "pptx"
            break;
        case acceptableMimetype[4]:
            docFormat = "xlsx"
            break;

        default:
            break;
    }

    return docFormat
}