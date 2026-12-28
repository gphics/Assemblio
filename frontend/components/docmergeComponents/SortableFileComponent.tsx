
import { useSortable } from "@dnd-kit/react/sortable";
import { MdDragIndicator, MdDelete } from "react-icons/md";
import {
  FaFileMedical, // Add document (or FaFileUpload)
  FaFilePdf, // PDF (.pdf)
  FaFileWord, // Word (.docx)
  FaFilePowerpoint, // PowerPoint (.pptx)
  FaFileExcel,
  FaInfo, // Excel (.xlsx)
} from "react-icons/fa";


type fileInfoType = {
  fileName: string;
  fileSize: string;
  fileType: string;
  file: Blob | File;
  id: string;
};
  

function SortableFileComponent({
  data,
  index,
  handleDeleteDoc,
}: {
  data: fileInfoType;
  index: number;
  handleDeleteDoc: (docId: string) => void;
}) {
  const sortable = useSortable({
    id: data.id,
    index: index,
  });

  const docsArr = [
    { Icon: FaFilePdf, title: "pdf", iconColor: "text-rose-600" },
    { Icon: FaFileWord, title: "docx", iconColor: "text-blue-600" },
    { Icon: FaFilePowerpoint, title: "pptx", iconColor: "text-orange-600" },
    { Icon: FaFileExcel, title: "xlsx", iconColor: "text-emerald-600" },
  ];

  const currentDocIconInfo = docsArr.find(
    (elem) => elem.title === data.fileType,
  );
  return (
    <>
      <hr />

      <div
        ref={sortable.ref}
        className="flex items-center my-2 justify-between cursor-pointer shadow-sm py-3 rounded-sm px-1 max-sm:flex-col"
      >
        {currentDocIconInfo && (
          <currentDocIconInfo.Icon
            className={`${currentDocIconInfo.iconColor} mr-2 size-7 mb-1`}
          />
        )}
        <p className="text-[.9em] mb-1" draggable={false}>
          {data.fileName}
        </p>
        <small className="mb-1">{data.fileSize}</small>

        {/* controls ... */}
        <div className="flex my-1 justify-around " draggable={false}>
          <button
            type="button"
            className="mx-1 text-primary-neutral cursor-pointer"
          >
            {" "}
            <MdDragIndicator size={20} />
          </button>

          {/* delete button */}
          <button
            type="button"
            className="mx-1 text-primary-neutral cursor-pointer"
            onClick={() => handleDeleteDoc(data.id)}
          >
            <MdDelete size={20} />
          </button>
        </div>
      </div>
    </>
  );
}


export default SortableFileComponent