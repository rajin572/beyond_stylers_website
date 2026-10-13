import React from "react";
import "@ant-design/v5-patch-for-react-19";

// Private messaging area — keep it out of search indexes.
export const metadata = {
  title: "Messages",
  robots: { index: false, follow: false },
};
import Providers from "@/providers/Providers";
// import NavbarWraper from "@/components/shared/NavbarWraper";

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div>
      <div className="mt-16 lg:mt-[3%]">
        {/* <div className="sticky top-0 z-50 w-full">
          <NavbarWraper />
        </div> */}
        <Providers>
          {children}
        </Providers>
      </div>
    </div>
  );
};

export default MainLayout;
