"use client";
import PDFReadyComponent from "@/components/General/PDFReadyComponent";
import ProgressDisplayComponent from "@/components/General/ProgressDisplayComponent";
import DocshiftLogo from "@/public/modulesIcon/docshift.svg";
import detectDocFormat from "@/utils/detectDocFormat";
import DocConverter from "@/utils/DocConverter";
import formatFIleSize from "@/utils/formatFIleSize";
import Image from "next/image";
import { ChangeEvent, useEffect, useState } from "react";
import { MdCloudUpload } from "react-icons/md";

// accept = ".pdf,.docx,.pptx,.xlsx";
// console.log(Math.round(1.57))
// Math.trunc()

interface convertedFileInterface {
  fileName: string;
  size: string;
  docUrl: string;
}

function page() {
  const acceptableMimetype = [
    // ".pdf",
    // "application/pdf",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",

    "application/vnd.openxmlformats-officedocument.presentationml.presentation",

    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  ];

  const [progressState, setProgressState] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [convertedFileData, setConvertedFileData] =
    useState<convertedFileInterface>({
      fileName: "converted_doc.pdf",
      docUrl: "",
      size: "45mb",
    });
  async function handleFileUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return file;

    setIsProcessing(true);

    setProgressState("Initializing File Conversion Engine");
    // initialising the conversion engine
    const conversionEng = new DocConverter();

    setProgressState(`Converting from ${detectDocFormat(file.type)} to PDF`);
    // converting the doc
    const convertedDocData = await conversionEng.globalConverter(file);

    setProgressState("Building Output Data");
    // building output data

    const data: convertedFileInterface = {
      fileName: file.name.split(".")[0] || "converted-doc" + ".pdf",
      size: formatFIleSize(convertedDocData.size),
      docUrl: URL.createObjectURL(convertedDocData),
    };

    // updating component state
    setConvertedFileData(data);
    setProgressState("");
    setIsProcessing(false);

    // dispalying download modal
    setIsDone(true);
  }

  return (
    <div
      className={`mx-auto my-auto flex
    flex-col justify-center items-center border-dashed  border-3 border-primary-neutral px-3 py-1 rounded-md w-[80%] h-[70%] max-h-[300px] max-w-[400px] ${isProcessing && "invisible"}`}
    >
      {/* progress display */}
      {isProcessing && (
        <ProgressDisplayComponent
          Logo={DocshiftLogo}
          progressState={progressState}
        />
      )}

      {/* After processing */}
      {isDone && <PDFReadyComponent fileData={convertedFileData} />}
      <Image alt="Docshift logo" className="size-20 my-2 " src={DocshiftLogo} />
      <h2 className="font-bold my-1">Upload Your Document</h2>
      <p className="text-[.8em]">Select a document to convert to PDF</p>
      <input
        accept="application/vnd.openxmlformats-officedocument.wordprocessingml.document,
  
        application/vnd.openxmlformats-officedocument.presentationml.presentation,
       
        application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        type="file"
        name="docInput"
        id="docInput"
        hidden
        onChange={handleFileUpload}
      />
      <label
        htmlFor="docInput"
        className="flex items-center justify-center my-2 bg-primary-neutral text-white rounded-md px-4 py-2 cursor-pointer hover:bg-primary-dark"
      >
        <MdCloudUpload className="size-7 mx-2" />
        Upload Document
      </label>
      <small>Supports DOCX, XlSX, & PPTX</small>
    </div>
  );
}

export default page;
