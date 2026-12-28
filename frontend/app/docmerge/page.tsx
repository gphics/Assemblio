"use client";
import DocmergeLogo from "@/public/modulesIcon/docmerge.svg";
import detectDocFormat from "@/utils/detectDocFormat";
import formatFIleSize from "@/utils/formatFIleSize";
import Image from "next/image";
import { ChangeEvent, useState } from "react";
import {
  FaFileMedical, // Add document (or FaFileUpload)
  FaFilePdf, // PDF (.pdf)
  FaFileWord, // Word (.docx)
  FaFilePowerpoint, // PowerPoint (.pptx)
  FaFileExcel,
  FaInfo, // Excel (.xlsx)
} from "react-icons/fa";
import { v4 as randomUUID } from "uuid";
import { move } from "@dnd-kit/helpers";
import { DragDropProvider } from "@dnd-kit/react";
import { useSortable } from "@dnd-kit/react/sortable";
import { MdDragIndicator, MdDelete } from "react-icons/md";
import { TbFileDiff, TbGitMerge } from "react-icons/tb";
import SortableFileComponent from "@/components/docmergeComponents/SortableFileComponent";
import docMergerEngine from "@/utils/docMergerEngine";
import ProgressDisplayComponent from "@/components/General/ProgressDisplayComponent";
import PDFReadyComponent from "@/components/General/PDFReadyComponent";
import DocConverter from "@/utils/DocConverter";

type fileInfoType = {
  fileName: string;
  fileSize: string;
  fileType: string;
  file: Blob | File;
  id: string;
};

interface mergedDocInterface {
  fileName: string;
  size: string;
  docUrl: string;
}

function page() {
  const docsArr = [
    { Icon: FaFilePdf, title: "PDF", iconColor: "text-rose-600" },
    { Icon: FaFileWord, title: "DOCX", iconColor: "text-blue-600" },
    { Icon: FaFilePowerpoint, title: "PPTX", iconColor: "text-orange-600" },
    { Icon: FaFileExcel, title: "XLSX", iconColor: "text-emerald-600" },
  ];

  const [uploadedFileInfo, setUploadedFileInfo] = useState<fileInfoType[]>();
  const [progressState, setProgressState] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [mergedDocData, setMergedDocData] = useState<mergedDocInterface>();

  function handleFileUpload(e: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (!files.length) return;

    const fileInfo: fileInfoType[] = files.map((elem, index) => {
      const nameArr = elem.name.split(".");
      const fileName =
        elem.name.length > 30
          ? nameArr[0].slice(0, 25) + "." + nameArr[1]
          : elem.name;
      const data = {
        fileName,
        fileSize: formatFIleSize(elem.size),
        fileType: detectDocFormat(elem.type),
        file: elem,
        id: randomUUID(),
      };
      return data;
    });

    setUploadedFileInfo((prev) => {
      if (prev) {
        return [...prev, ...fileInfo];
      }
      return fileInfo;
    });
  }

  function handleDeleteDoc(docId: string) {
    const remainingDocs = uploadedFileInfo?.filter((elem) => elem.id !== docId);

    setUploadedFileInfo(remainingDocs || []);
  }

  async function handleMergeDocs() {
    // if no file was chosen
    if (!uploadedFileInfo?.length) return;
    setIsProcessing(true);

    setProgressState("Building data ...");
    const data = []
    for (const elem of uploadedFileInfo) {
      if (elem.fileType === "pdf") {
        data.push(elem.file)
      } else {
        const conversionEng = new DocConverter()

        const fileToPdf = await conversionEng.globalConverter(elem.file)

        data.push(fileToPdf)
      }
    }
    setProgressState("Merging Documents");
    const mergedDoc = await docMergerEngine(data);

    const mergedDocUrl = URL.createObjectURL(mergedDoc);

    setMergedDocData({
      fileName: "assemblio-docmerge.pdf",
      docUrl: mergedDocUrl,
      size: formatFIleSize(mergedDoc.size),
    });

    setProgressState("done");

    setIsProcessing(false);
  }
  return (
    <div className="flex flex-col  mx-auto my-2 w-[95%] max-w-[1000px] transition-all duration-300 ">
      {/* displaying progress component */}
      {isProcessing && (
        <ProgressDisplayComponent
          progressState={progressState}
          Logo={DocmergeLogo}
        />
      )}

      {/* ignore */}
      {!isProcessing && progressState && mergedDocData ? (
        <PDFReadyComponent fileData={mergedDocData} />
      ) : (
        <>
          <header className="flex my-2 mx-auto justify-center items-center">
            <Image className="size-20" alt="docmerge logo" src={DocmergeLogo} />
            <article className="ml-2">
              <h2 className="font-bold">Docmerge</h2>
              <p className="my-1 font-[.8em]">
                Combine multiple documents of different formats into one PDF
              </p>
              <section className="flex my-2 justify-between flex-wrap px-2 py-1">
                {docsArr.map(({ Icon, iconColor, title }, index) => (
                  <small
                    key={index}
                    className="flex items-center justify-center px-2 py-1 bg-primary-light rounded-sm m-1"
                  >
                    <Icon className={`${iconColor} mx-1`} />
                    <span>{title}</span>
                  </small>
                ))}
              </section>
            </article>
          </header>

          {/* file input */}

          <section className="bg-primary-light rounded-sm py-3">
            <input
              type="file"
              name="mergeInput"
              id="mergeInput"
              hidden
              multiple
              accept=".pdf,.docx,.pptx,.xlsx"
              onChange={handleFileUpload}
            />
            <label
              htmlFor="mergeInput"
              className="cursor-pointer flex justify-center items-center"
            >
              <FaFileMedical className="text-primary-neutral size-12" />
              <p className="flex flex-col mx-5 font-[.8em]">
                <span className="font-bold"> Select Files </span>

                <small>Supports PDF, DOCX, XLSX, PPTX</small>
              </p>
            </label>
          </section>

          {/* Draggable component */}

          {uploadedFileInfo?.length ? (
            <>
              <h2 className="font-bold text-[.8em] my-2">
                Selected Documents ({uploadedFileInfo?.length})
              </h2>
              <DragDropProvider
                onDragEnd={(e) => {
                  if (e.canceled) return;

                  setUploadedFileInfo((prev) => move(prev ?? [], e));
                }}
              >
                <section className="shadow-md my-2">
                  {uploadedFileInfo?.map((elem, index) => {
                    return (
                      <SortableFileComponent
                        index={index}
                        data={elem}
                        key={elem.id}
                        handleDeleteDoc={handleDeleteDoc}
                      />
                    );
                  })}
                </section>
              </DragDropProvider>

              {/* Note ... */}
              <article className="bg-primary-light flex my-2 items-center py-2 px-1 justify-center rounded-md">
                <FaInfo className="bg-primary-neutral mx-2 text-white px-2  rounded-md size-7 " />
                <div className="flex flex-col ml-1">
                  <h3 className="text-[.8em] font-bold text-primary-neutral">
                    Document Order
                  </h3>
                  <small className="text-wrap">
                    Drag and drop documents to arrange them in your preferred
                    order. Documents will be merged in the order displayed
                    above.{" "}
                  </small>
                </div>
              </article>

              {/* controls */}
              <button
                type="button"
                className="flex items-center bg-primary-neutral w-fit text-white px-5 py-3 rounded-full my-2 cursor-pointer hover:border-3 hover:bg-white hover:text-primary-neutral hover:border-primary-neutral mx-auto"
                onClick={() => handleMergeDocs()}
              >
                {" "}
                <TbFileDiff className="size-6 mr-2" /> Merge Document
              </button>
            </>
          ) : (
            ""
          )}
        </>
      )}
    </div>
  );
}

export default page;
