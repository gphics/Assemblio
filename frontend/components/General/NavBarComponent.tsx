import Link from "next/link"
import HorizontalLogo from "../../public/assemblio-horizontal-logo.svg"
import Image from "next/image"

function NavBarComponent({ pageTitle }: { pageTitle:string }) {
  return (
    <div className=" flex p-4 shadow-md w-screen  items-center z-[999] ">
      <Link href={"/"}>
        <Image height={30} alt="Logo" src={HorizontalLogo} />
      </Link>

      <span className="font-bold text-gray-300 mx-5">| </span>

      <Link href={"/"+pageTitle} className="font-bold hover:text-primary-neutral"> {pageTitle} </Link >
    </div>
  );
}

export default NavBarComponent