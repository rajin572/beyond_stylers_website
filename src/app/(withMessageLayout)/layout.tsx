import React from "react";
import "@ant-design/v5-patch-for-react-19";
// import NavbarWraper from "@/components/shared/NavbarWraper";

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div>
      <div className="">
        <div>{children}</div>
      </div>
    </div>
  );
};

export default MainLayout;
