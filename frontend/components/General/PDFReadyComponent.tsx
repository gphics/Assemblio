import {
  FaSyncAlt, // Refresh
  FaEye, // Eye (View)
  FaFilePdf, // PDF
  FaDownload, // Download
  FaInfoCircle, // Info
  FaCheck, // Mark / Checkmark
} from "react-icons/fa";
import Link from "next/link";

interface convertedFileInterface {
  fileName: string;
  size: string;
  docUrl: string;
}

export default function PDFReadyComponent({
  fileData,
}: {
  fileData: convertedFileInterface;
    }) {
    
    const formattedFileName =
      fileData.fileName.length > 30 ? fileData.fileName.slice(0, 27) +"..." : fileData.fileName;
  return (
    <div className="fixed top-0 left-0 z-[999] flex flex-col visible h-screen w-full bg-white justify-center items-center transition-all duration-300">
      <small className="bg-primary-light rounded-full px-3 py-3 my-1">
        <FaCheck className="bg-primary-neutral size-10 rounded-full px-2 text-white" />
      </small>

      <h2 className="font-bold my-1">Your PDF is Ready</h2>
      <p className="text-[.8em] my-1">
        Your document has been successfully processed
      </p>
      <article className="my-2 flex bg-primary-light justify-between items-center w-[80%] max-w-[600px] px-5 py-3 rounded-md max-sm:flex-col max-sm:h-[300px]">
        <FaFilePdf className="size-20 text-primary-neutral" />
        <div>
          <h3 className="font-bold"> {formattedFileName} </h3>
          <h4 className="my-1">File size:{fileData.size} </h4>
          <small className="flex items-center shadow-sm justify-around py-2 px-2 bg-white rounded-full">
            <FaCheck className="bg-primary-neutral size-5 rounded-full px-1 text-white" />
            Ready to download
          </small>
        </div>

        <Link
          className="flex items-center justify-around border-2 rounded-md px-3 py-1 text-primary-neutral hover:bg-white"
          target="_blank"
          href={fileData.docUrl}
        >
          <FaEye className="mx-2 size-6" />
          Preview
        </Link>
      </article>
      <section className="flex justify-around items-center mt-4">
        <Link
          className="flex justify-around items-center mx-2 bg-primary-neutral text-white px-6 py-3 rounded-full hover:border-2 hover:bg-white hover:text-primary-neutral"
          download={fileData.fileName}
          href={fileData.docUrl}
          
        >
          <FaDownload className="mr-3" />
          Download
        </Link>
        <button
          className="flex justify-around items-center mx-2 border-primary-neutral border-2 text-primary-neutral  px-6 py-3 rounded-full cursor-pointer hover:bg-primary-neutral hover:text-white"
          type="button"
          onClick={() => window.location.reload()}
        >
          <FaSyncAlt className="mr-3" />
          Process Again
        </button>
      </section>
    </div>
  );
}
