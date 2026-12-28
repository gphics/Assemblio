"use client";
import imgDataInterface from "@/customTypes/imgDataInterface";
import { move } from "@dnd-kit/helpers";
import { DragDropProvider } from "@dnd-kit/react";
import Image from "next/image";
import { ChangeEvent, useState } from "react";
import SortableImageComponent from "./SortableImageComponent";
import { LuReplace, LuTrash2 } from "react-icons/lu";
import { v4 as randomUUID } from "uuid";
import { FaFilePdf } from "react-icons/fa";

type currentPageType = "upload" | "transform" | "preview";
 
function ImgTransformationComponent({
  uploadedImgs,
  handleImgsReOrdering,
  changeCurrentPage,
  handleImgReplace,
}: {
  uploadedImgs: imgDataInterface[];
  handleImgsReOrdering: (reArrangedImgs: imgDataInterface[]) => void;
  changeCurrentPage: (value: currentPageType) => void;
  handleImgReplace: (imgData: imgDataInterface) => void;
}) {
  const [currentImg, setCurrentImg] = useState<imgDataInterface>(
    uploadedImgs[0],
  );



  function updateCurrentImg(data: imgDataInterface) {
    setCurrentImg(data);
  }

  function deleteBtnHandler() {
    const remainingImgs = uploadedImgs.filter(
      (elem) => elem.id !== currentImg.id,
    );
    const previousPreviewUrl = currentImg.previewUrl;

    if (!remainingImgs.length) {
      changeCurrentPage("upload");

      return;
    }

    const newIndex = Math.min(currentImg.index, remainingImgs.length - 1);

    // updating component state
    setCurrentImg(remainingImgs[newIndex]);

    // revoking previous url
    URL.revokeObjectURL(previousPreviewUrl);

    // updating global state
    handleImgsReOrdering(remainingImgs);
  }
  function replaceCurretImg(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const previousPreviewUrl = currentImg.previewUrl;

    // building the update...
    const updatedCurrentImg: imgDataInterface = {
      ...currentImg,
      previewUrl: URL.createObjectURL(file),
      file: file,
    };

    // updating component state
    setCurrentImg(updatedCurrentImg);

    // updating global state
    handleImgReplace(updatedCurrentImg);

    // revoking previous preview url
    URL.revokeObjectURL(previousPreviewUrl);
  }
  function addMoreImgsHandler(e: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (!files.length) return;

    // building imgs data
    const newImgs: imgDataInterface[] = files.map((elem, index: number) => {
      return {
        index: Math.random() * (index + 1) * 4,
        id: randomUUID(),
        file: elem,
        previewUrl: URL.createObjectURL(elem),
      };
    });

    const finalUpdatedImgs = [...uploadedImgs, ...newImgs];

    // global state update
    handleImgsReOrdering(finalUpdatedImgs);
  }
  return (
    <div className="flex flex-col flex-1 items-center justify-center">
      {/* first  component */}
      <header className="flex justify-between items-center w-[50vw] max-w-[200px] my-2">
        <h3 className="text-[.9em] font-bold">
          Total Pages ({uploadedImgs?.length})
        </h3>

        <input
          type="file"
          name="addMoreImgsInput"
          id="addMoreImgsInput"
          hidden
          onChange={addMoreImgsHandler}
          multiple
          accept="image/jpeg, image/jpg, image/png, image/webp, image/bmp"
        />
        <label
          className="font-bold bg-primary-neutral text-white px-3 rounded-sm py-1 cursor-pointer"
          htmlFor="addMoreImgsInput"
          title="Replace"
        >
          +
        </label>
      </header>

      {/* displaying current image */}
      <section className="mb-5 py-3 relative flex flex-col justify-center max-h-[55vh] max-w-[80vw] mx-auto items-center ">
        <Image
          width={20}
          height={20}
          alt={currentImg.file.name}
          src={currentImg.previewUrl}
          className="max-h-[55vh] w-auto h-auto object-contain shadow-md rounded-md "
        />

        {/* Current image controls... */}
        <div className="absolute bottom-5 flex w-30  items-center justify-around bg-primary-light w-10 rounded-sm">
          {/* input for receiving new image */}
          <input
            type="file"
            name="imgReplaceInput"
            id="imgReplaceInput"
            hidden
            onChange={replaceCurretImg}
            accept="image/jpeg, image/jpg, image/png, image/webp, image/bmp"
          />
          <label htmlFor="imgReplaceInput" title="Replace">
            <LuReplace className="cursor-pointer text-text-primary size-6 hover:text-primary-dark my-3" />
          </label>

          {/* Delete Img */}
          <button
            type="button"
            className="cursor-pointer text-text-primary size-6 hover:text-primary-dark my-3"
            onClick={deleteBtnHandler}
            title="Delete"
          >
            <LuTrash2 />
          </button>
        </div>
      </section>

      {/* dragging component... */}
      <DragDropProvider
        onDragEnd={(e) => {
          if (e.canceled) return;
          // the array has been arranged but the index is inconsistent
          const reArrangedImgs = move(uploadedImgs, e);
          handleImgsReOrdering(reArrangedImgs);
        }}
      >
        <section className="flex z-[99] left-2 overflow-x-scroll mx-auto max-w-[90%] p-2 justify-around max-h-[60%]">
          {uploadedImgs.map((elem) => {
            return (
              <SortableImageComponent
                updateCurrentImg={updateCurrentImg}
                currentImg={currentImg}
                imgData={elem}
                key={elem.id}
              />
            );
          })}
        </section>
      </DragDropProvider>


      {/* Control */}

      <button  onClick={()=>changeCurrentPage("preview")} className="my-2 cursor-pointer bg-primary-neutral px-4 py-1 rounded-sm text-white hover:bg-primary-dark" type="button">Preview PDF</button>
    </div>
  );
}

export default ImgTransformationComponent;
