import PixdocLogo from "@/public/modulesIcon/pixdoc.svg";
import DocMergeLogo from "@/public/modulesIcon/docmerge.svg";
import DocshiftLogo from "@/public/modulesIcon/docshift.svg";
import VoxdocLogo from "@/public/modulesIcon/voxdoc.svg";
import TextifyLogo from "@/public/modulesIcon/textify.svg";
import Link from "next/link";
import Image from "next/image";
import NavBarComponent from "@/components/General/NavBarComponent";
import { FaArrowRight } from "react-icons/fa";
import HeaderImg from "@/public/assemblio-header-illustration.svg";

function page() {
  const moduleArr = [
    {
      title: "pixdoc",
      Logo: PixdocLogo,
      description: "Turn your images into high-quality PDF",
    },
    {
      title: "docmerge",
      Logo: DocMergeLogo,
      description: "Combine multiple documents into one PDF",
    },
    {
      title: "docshift",
      Logo: DocshiftLogo,
      description: "Convert between PDF, Word & more.",
    },
    {
      title: "textify",
      Logo: TextifyLogo,
      description: "Extract text from images with ease.",
    },
    // { title: "voxdoc", Logo: VoxdocLogo },
  ];
  return (
    <div className="flex flex-col w-full h-screen overflow-x-hidden">
      <NavBarComponent pageTitle="Modules" />
      <header className="flex justify-center items-center my-2 w-auto h-auto mx-auto mx-3 w-[90%] max-w-[700px] px-3 max-sm:flex-col py-3">
        <article className="sm:w-[50%]">
          <h1 className="font-bold text-[1.5em] text-primary-neutral">Assemblio</h1>
          <h4 className="font-bold my-2">Create. Convert. Bundle</h4>
          <p className="text-[.9em]">
            A modern all-in-one document toolkit to assemble your files and turn
            ideas into professional documents.
          </p>
        </article>
        <Image src={HeaderImg} alt="Header image" className="size-100" />
      </header>
<h2 className="mx-auto font-bold my-1">Our Modules</h2>
      <section className="flex my-3 flex-wrap  mx-auto my-auto justify-between w-[90%] max-w-[700px]">
        {moduleArr.map((elem, i) => {
          return (
            <Link
              className="capitalize shadow-md rounded-md flex flex-col justify-center justify-around px-2 py-4 my-2 hover:bg-primary-light w-[45%] max-sm:w-[95%] max-sm-mx-auto"
              href={"/" + elem.title}
              key={i}
            >
              <Image
                className="size-15 my-1"
                alt={elem.title}
                src={elem.Logo}
              />
              <h3> {elem.title} </h3>
              <p className="text-[.9em]  my-1"> {elem.description} </p>
              <FaArrowRight className="bg-primary-light text-primary-neutral size-9 py-2 rounded-full  my-1" />
            </Link>
          );
        })}
      </section>
    </div>
  );
}

export default page;
