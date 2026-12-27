"use client";
import Image from "next/image";
import PixdocIcon from "../../public/modulesIcon/pixdoc.svg";
import { type ChangeEvent } from "react";
import {MdCloudUpload } from "react-icons/md";

type currentPageType = "upload" | "transform" | "preview";
function ImgUploadComponent({
  changeCurrentPage,
  handleInputChange,
}: {
  handleInputChange: (e: ChangeEvent<HTMLInputElement>) => void;
  changeCurrentPage: (value: currentPageType) => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center  rounded-md border-dashed border-primary-neutral border-3 w-[90%] h-[60%] md:max-w-[500px] md:max-h-[400px]  mx-auto my-auto">
      <Image
        className="w-[80px] my-2"
        alt="Assemblio Icon"
        src={PixdocIcon}
        loading="eager"
      />
      <h2 className="text-2xl  font-bold">Upload Your Images</h2>
      <p className="text-sm my-2">Select multiple images to convert to PDF</p>
      <input
        onChange={handleInputChange}
        multiple
        hidden
        type="file"
        name="uploaded-images"
        id="img-upload-input"
        accept="image/jpeg, image/jpg, image/png, image/webp, image/bmp"
      />
      <label
        className="flex justify-center items-center text-white cursor-pointer bg-primary-neutral rounded-full px-6 py-2 hover:bg-primary-dark"
        htmlFor="img-upload-input"
      >
        <MdCloudUpload className="size-7" /> <span className="ml-2">Upload Images</span>
      </label>
      <small className="text-sm my-2">Supports JPG, PNG, WEBP, & BMP</small>
    </div>
  );
}

export default ImgUploadComponent;
