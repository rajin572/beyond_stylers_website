
import Image from "next/image";
import Link from "next/link";
import { IoIosArrowRoundBack } from "react-icons/io";
import { AllImages } from "../../../public/assets/AllImages";

const AuthSectionLogo = ({
  skip = false,
  showLogo = false,
}: {
  skip?: boolean;
  showLogo?: boolean;
}) => {
  return (
    <div className={`${skip ? "hidden" : "block"} mt-10`}>
      {showLogo ? (
        <Link href="/join/client">
          <Image
            src={AllImages.logo}
            alt="Beyond Logo"
            width={1000}
            height={1000}
            className="w-40 h-auto"
            priority
            fetchPriority="high"
          />
        </Link>
      ) : (
        <div className="">
          <IoIosArrowRoundBack
            onClick={() => window.history.back()}
            className="text-3xl text-secondary-color font-extrabold cursor-pointer"
          />
        </div>
      )}
    </div>
  );
};

export default AuthSectionLogo;
