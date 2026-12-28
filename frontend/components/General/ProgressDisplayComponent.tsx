import Image from "next/image";

export default function ProgressDisplayComponent({
  Logo,

  progressState,
}: {
  Logo: any;
  progressState: string;
}) {
  return (
    <div className="bg-overlay fixed z-[999] h-screen w-full top-0 left-0 flex flex-col justify-center items-center visible">
      <Image
        alt="module logo"
        className="size-25 my-2 animate-pulse"
        src={Logo}
      />

      <h2 className="font-bold text-white bg-text-secondary px-3 py-1">
        {" "}
        {progressState}{" "}
      </h2>
    </div>
  );
}
