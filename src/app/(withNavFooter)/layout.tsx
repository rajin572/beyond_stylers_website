import "@ant-design/v5-patch-for-react-19";
import Footer from "@/components/shared/Footer";
// import SmoothScroll from "@/components/ui/Animation/SmoothScroll";

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div>
      <div className="">
        {/* <CustomCursor /> */}

        {/* <PageTransition> */}
        {/* <SmoothScroll> */}
        {/* <div className="fixed top-2 w-full z-[100]!">
              <Navbar />
            </div> */}
        <div>{children}</div>
        <Footer />

        {/* </SmoothScroll> */}
        {/* </PageTransition> */}

      </div>
    </div>
  );
};

export default MainLayout;
