"use client";
import ImgUploadComponent from "@/components/pixdocComponents/ImgUploadComponent";
import ImgTransformationComponent from "@/components/pixdocComponents/ImgTransformationComponent";
import PdfPreviewComponent from "@/components/pixdocComponents/PdfPreviewComponent";
import { useEffect, useRef, useState, type ChangeEvent } from "react";
import imgDataInterface from "@/customTypes/imgDataInterface";
import { v4 as randomUUID } from "uuid";


function page() {
  type currentPageType = "upload" | "transform" | "preview";
  const [currentPage, setCurrentPage] = useState<currentPageType>("upload");

  function changeCurrentPage(value: currentPageType) {
    setCurrentPage(value);
  }

  const [uploadedImgs, setUploadedImgs] = useState<imgDataInterface[]>([]);
  const latestImgRefs = useRef<imgDataInterface[]>([]);
  latestImgRefs.current = uploadedImgs;

  /**
   * @description This is the function that handle the change event on the file iput
   * @param e HTML input event
   */
  function handleInputChange(e: ChangeEvent<HTMLInputElement>): void {
    const files: File[] = Array.from(e.target.files ?? []);

    // if no img was selected
    if (files.length < 1) {
      return;
    }

    const newImgsData: imgDataInterface[] = files.map((elem, index) => {
      // building img daata
      const data: imgDataInterface = {
        file: elem,
        index: index,
        id: randomUUID(),
        previewUrl: URL.createObjectURL(elem),
      };

      return data;
    });

    // updating the state
    setUploadedImgs((prev) => {
      const data = [...prev, ...newImgsData];

      // re-ordering...
      const indexedData = data.map((elem, index) => ({
        ...elem,
        index: index,
      }));

      return indexedData;
    });

    // changing the page
    setCurrentPage("transform");
  }

 
  
  function handleImgReplace(updatedImgData: imgDataInterface) {
    const updatedImgsData = uploadedImgs.map((elem) => {
      if (elem.id === updatedImgData.id) {
        return { ...updatedImgData };
      }
      return elem;
    });
    setUploadedImgs(updatedImgsData)
  }

  /**
   * @description This function is responsible for updating the data index and the overall(uploadedImgs) data state
   * @param reArrangedImgs
   */
  function handleImgsReOrdering(reArrangedImgs: imgDataInterface[]) {
    // updating the index
    const reOrderedImgs = reArrangedImgs.map(
      (elem: imgDataInterface, index: number) => ({
        ...elem,
        index: index,
      }),
    );

    // updating state
    setUploadedImgs(reOrderedImgs);
  }
  // clean-up
  useEffect(() => {
    return () => {
      latestImgRefs.current.forEach((elem) =>
        URL.revokeObjectURL(elem.previewUrl),
      );
    };
  }, []);

  return (
    <div className="flex flex-col flex-1">
      {currentPage === "upload" && (
        <ImgUploadComponent
          changeCurrentPage={changeCurrentPage}
          handleInputChange={handleInputChange}
        />
      )}
      {currentPage === "transform" && (
        <ImgTransformationComponent
          handleImgsReOrdering={handleImgsReOrdering}
          uploadedImgs={uploadedImgs}
          changeCurrentPage={changeCurrentPage}
          handleImgReplace={handleImgReplace}
        />
      )}
      {currentPage === "preview" && (
        <PdfPreviewComponent uploadedImgs={uploadedImgs} changeCurrentPage={changeCurrentPage} />
      )}
    </div>
  );
}

export default page;
