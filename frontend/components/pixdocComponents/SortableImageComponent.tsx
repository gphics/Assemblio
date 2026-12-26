import imgDataInterface from "@/customTypes/imgDataInterface";
import { useSortable } from "@dnd-kit/react/sortable";
import Image from "next/image";



function SortableImageComponent({
  imgData,
  currentImg,
  updateCurrentImg,
}: {
  imgData: imgDataInterface;
  currentImg: imgDataInterface;
  updateCurrentImg: (data: imgDataInterface) => void;
}) {
  const sortable = useSortable({
    id: imgData.id,
    index: imgData.index,
  });

  const isCurrentImg: boolean = currentImg.id === imgData.id;
  return (
    <div
      ref={sortable.ref}
      onClick={(e) => updateCurrentImg(imgData)}
      className={`rounded-md shadow-md relative h-[100px]  flex-none flex flex-col items-center justify-between mx-2 px-1 py-1 cursor-grab overflow-hidden ${sortable.isDragging ? "opacity-50" : ""} ${isCurrentImg ? "border-2 border-primary-neutral bg-primary-light" : ""}`}
    >
      <Image
        width={5}
        height={5}
        alt={imgData.file.name}
        src={imgData.previewUrl}
        draggable={false}
        className="w-[70px] h-[70px] object-cover "
      />

      <span
        className={` absolute top-4/5 font-bold text-[.8em]  px-2 rounded-sm hover:text-primary-neutral ${isCurrentImg ? "text-primary-dark" : ""}`}
      >
        {imgData.index + 1}
      </span>
    </div>
  );
}

export default SortableImageComponent;
