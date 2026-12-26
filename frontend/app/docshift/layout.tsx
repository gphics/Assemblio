import NavBarComponent from "@/components/General/NavBarComponent";
import React from "react";

function layout({ children }: LayoutProps<"/">) {
  return (
    <main className="h-screen flex flex-col transition-all duration-300">
      <NavBarComponent pageTitle={"docshift"} />
      {children}
    </main>
  );
}

export default layout;
