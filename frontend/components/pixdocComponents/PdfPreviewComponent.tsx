import imgDataInterface from "@/customTypes/imgDataInterface";
import imgFormatStandardizer from "@/utils/imgFormatStandardizer";
import pixdocGeneratePDF from "@/utils/pixdocGeneratePDF";
import Link from "next/link";
import { useEffect, useState } from "react";
import { v4 as randomUUID } from "uuid";
import { IoArrowBack, IoArrowDown } from "react-icons/io5";
type currentPageType = "upload" | "transform" | "preview";
import pixdocLogo from "@/public/modulesIcon/pixdoc.svg";
import Image from "next/image";
import { FaFilePdf } from "react-icons/fa6";

function PdfPreviewComponent({
  changeCurrentPage,
  uploadedImgs,
}: {
  changeCurrentPage: (vaue: currentPageType) => void;
  uploadedImgs: imgDataInterface[];
}) {
  const [generatedPDFUrl, setGeneratedPDFUrl] = useState<string>("");
  const [progressState, setProgressState] = useState<string | null>(null);
  /**
   * @description This function is responsible for standardizing the imgs format to a single format, then generate the pdf and it's url.
   */
  async function mainOperation() {
    // updating progress state
    setProgressState("Standardizing Images Formats");

    // standardizing the imgs
    const standardizedImgs: any = await Promise.all(
      uploadedImgs.map(async (elem) => {
        if (elem.file.type === "image/png") {
          return elem.file;
        }
        return await imgFormatStandardizer(elem.file, elem.previewUrl);
      }),
    );

    // updating progress state
    setProgressState("Generating PDF File");

    // generating pdf
    const pdfBlob = await pixdocGeneratePDF(standardizedImgs);

    // updating progress state
    setProgressState("Generating PDF URL");
    const pdfUrl = URL.createObjectURL(pdfBlob);

    // FINAL
    // updating progress state
    setProgressState(null);
    // updating component state
    setGeneratedPDFUrl(pdfUrl);
  }


  function previewPDF() {
    window.open(generatedPDFUrl,"_blank")
  }
  useEffect(() => {
    (async () => {
      await mainOperation();
    })();

    // clean-up
    return () => URL.revokeObjectURL(generatedPDFUrl);
  }, [uploadedImgs]);
  return (
    <div className="h-full mt-3 mx-2 relative flex flex-col">
      {progressState ? (
        // progress tracker
        <div className="h-full flex flex-col justify-center items-center mx-auto my-auto">
          <Image
            className="animate-pulse size-35"
            src={pixdocLogo}
            alt="logo"
          />
          <h2>{progressState}</h2>
        </div>
      ) : (
        // if pdf generation is complete
        <section className="my-1 mx-auto w-full flex justify-around items-center ">
          <button
            onClick={() => changeCurrentPage("transform")}
            className="my-2 cursor-pointer bg-primary-neutral px-4 py-1 rounded-sm text-white hover:bg-primary-dark flex items-center"
            type="button"
          >
            <IoArrowBack className="mx-2" />
            Back to Edit
          </button>

          <Link
            className="my-2 cursor-pointer bg-primary-neutral px-4 py-1 rounded-sm text-white hover:bg-primary-dark flex items-center"
            download={"assemblio-pixdoc-" + randomUUID() + ".pdf"}
            href={generatedPDFUrl}
          >
            <IoArrowDown className="mx-2" />
            Download PDF
          </Link>
        </section>
      )}

      {/* For mobile only */}

      {!progressState && generatedPDFUrl && (
        <section className="my-auto  h-[40%] flex flex-col justify-center items-center sm:hidden">
          <FaFilePdf className="size-40 animate-pulse text-primary-neutral" />
          <button
            className="my-5 cursor-pointer bg-primary-neutral px-4 py-1 rounded-sm text-white hover:bg-primary-dark flex items-center "
            type="button"
            onClick={previewPDF}
          >
            Preview PDF
          </button>
        </section>
      )}

      {/* For desktop only */}
      {!progressState && generatedPDFUrl && (
        <iframe
          src={generatedPDFUrl}
          className="hidden sm:block w-full h-full rounded-md"
        />
      )}
    </div>
  );
}

export default PdfPreviewComponent;
