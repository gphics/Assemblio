"use client";
import ProgressDisplayComponent from "@/components/General/ProgressDisplayComponent";
import TextifyLogo from "@/public/modulesIcon/textify.svg";
import extractText from "@/utils/extractText";
import Image from "next/image";
import { useEffect, useState } from "react";
import {
  FaClipboard,
  FaClipboardCheck,
  FaImage,
  FaRecycle,
} from "react-icons/fa";
import { MdCloudUpload } from "react-icons/md";

function page() {
  const [extractedText, setExtractedText] = useState("");
  const [progressState, setProgressState] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  async function handleImgUpload(img: File) {
    setIsProcessing(true);
    setProgressState("Extracting Text From Image");
    const res = await extractText(img);

    setExtractedText(res);
    setIsProcessing(false);
  }
  useEffect(() => {
    return () => {
      setExtractedText("");
    };
  }, []);
  return (
    <div className="mt-3 w-[90%] max-w-[700px] mx-auto flex flex-col justify-center items-center h-full">
      {/* Main ... */}
      {isProcessing && (
        <ProgressDisplayComponent
          progressState={progressState}
          Logo={TextifyLogo}
        />
      )}
      {extractedText ? (
        <section className="flex flex-col ">
          <div className="flex items-center my-2  justify-between self-center">
            <small className="flex items-center mr-2">
              <span className="mr-2">Copy </span>
              {isCopied ? (
                <FaClipboardCheck className="my-1 size-6 text-primary-neutral cursor-pointer" />
              ) : (
                <FaClipboard
                  className="my-1 size-6 text-primary-neutral cursor-pointer"
                  onClick={async () => {
                    await window.navigator.clipboard.writeText(extractedText);
                    setIsCopied(true);
                  }}
                />
              )}
            </small>

            <button
              type="button"
              className="mx-auto border-2 px-3 py-1 rounded-full border-primary-neutral cursor-pointer"
              onClick={(e) => window.location.reload()}
            >
              Extract Another Image
            </button>
          </div>
          <p className="my-1 px-2 py-2 rounded-md shadow-md">{extractedText}</p>
        </section>
      ) : (
        <>
          <header className="flex items-center justify-center">
            <Image alt="textify-icon" src={TextifyLogo} />
            <article className="ml-2">
              <h1 className="font-bold">Textify</h1>
              <p className="text-[.8em]">Extract text from image using OCR</p>
            </article>
          </header>

          <section className="flex flex-col justify-center items-center my-2  py-3  mx-auto">
            <FaImage className="size-30 text-primary-neutral" />
            <h1 className="font-bold">Upload an Image</h1>

            <input
              hidden
              accept="image/jpeg, image/jpg, image/png, image/webp, image/bmp"
              type="file"
              name="textifyInput"
              id="textifyInput"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  handleImgUpload(file);
                }
              }}
            />
            <label
              htmlFor="textifyInput"
              className="flex  items-center bg-primary-neutral text-white rounded-full py-2 px-4 my-2 cursor-pointer"
            >
              {" "}
              <MdCloudUpload className="mx-2  size-6" /> Choose Image
            </label>

            <small>JPEG, JPG, PNG, WebP, BMP</small>
          </section>
        </>
      )}
    </div>
  );
}

export default page;
