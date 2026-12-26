"use client";
import trackerObjInterface from "@/customTypes/trackerObjInterface";


function ProgressTrackerComponent({
  trackerObj,
  updateCurrent,
}: {
  trackerObj: trackerObjInterface;
  updateCurrent:(stage:string)=>void;
}) {
  const itemArr: string[] = ["one", "two", "three"];
  return (
    <div className="flex my-2 justify-between w-[50%] bg-red-400 mx-auto px-2">
      {itemArr.map((elem, index: number) => (
        <div className="flex bg-red-200 w-[35%] items-center " key={index}>
          <h3 className="cursor-pointer font-bold w-7 rounded-full text-white bg-black text-center" onClick={() => updateCurrent(elem)}>
            {" "}
            {index + 1}{" "}
          </h3>
          <section className="h-2 w-[100%] bg-black"></section>
        </div>
      ))}
    </div>
  );
}

export default ProgressTrackerComponent;
