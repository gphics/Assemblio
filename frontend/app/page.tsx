import PixdocLogo from "@/public/modulesIcon/pixdoc.svg";
import DocMergeLogo from "@/public/modulesIcon/docmerge.svg";
import DocshiftLogo from "@/public/modulesIcon/docshift.svg";
import VoxdocLogo from "@/public/modulesIcon/voxdoc.svg";
import TextifyLogo from "@/public/modulesIcon/textify.svg"
import Link from "next/link";
import Image from "next/image";
import NavBarComponent from "@/components/General/NavBarComponent";

function page() {
  const moduleArr = [
    { title: "pixdoc", Logo: PixdocLogo },
    { title: "docmerge", Logo: DocMergeLogo },
    { title: "docshift", Logo: DocshiftLogo },
    { title: "textify", Logo: TextifyLogo },
    // { title: "voxdoc", Logo: VoxdocLogo },
  ];
  return (
    <div className="flex flex-col w-full h-screen">
      <NavBarComponent pageTitle="Modules" />

      <section className="flex my-3 flex-wrap w-[85%] mx-auto my-auto justify-around">
        {moduleArr.map((elem, i) => {
          return (
            <Link
              className="capitalize size-30 shadow-md rounded-md flex flex-col justify-center items-center my-2 hover:bg-primary-light"
              href={"/" + elem.title}
              key={i}
            >
              <Image className="size-15" alt={elem.title} src={elem.Logo} />
              <span> {elem.title} </span>
            </Link>
          );
        })}
      </section>
    </div>
  );
}

export default page;
