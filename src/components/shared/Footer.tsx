import Image from "next/image";
import { AllImages } from "../../../public/assets/AllImages";
import Container from "../ui/Container";
import Link from "next/link";
import { PiInstagramLogo } from "react-icons/pi";
import { RiTwitterXLine } from "react-icons/ri";
import { BiLogoLinkedinSquare } from "react-icons/bi";
import { ImYoutube } from "react-icons/im";
import * as motion from "motion/react-client";

const social = [
  {
    id: "instagram",
    url: "https://www.facebook.com/groups/564104926466319",
    icon: <PiInstagramLogo className="text-2xl text-secondary-color" />
  },
  {
    id: "x",
    url: "https://www.facebook.com/groups/564104926466319",
    icon: <RiTwitterXLine className="text-2xl text-secondary-color" />
  },
  {
    id: "linkedin",
    url: "https://www.facebook.com/groups/564104926466319",
    icon: <BiLogoLinkedinSquare className="text-2xl text-secondary-color" />
  },
  {
    id: "youtube",
    url: "https://www.facebook.com/groups/564104926466319",
    icon: <ImYoutube className="text-2xl text-secondary-color" />
  },

]

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary-color text-secondary-color  max-h-fit pt-20 md:pt-26 lg:pt-32 pb-10 text-sm relative overflow-hidden ">

      <Container className="">
        <div className="flex flex-col  gap-10 pb-8">
          <div>
            <Image
              src={AllImages?.logo3}
              width={1000}
              height={1000}
              fetchPriority='high'
              priority={true}
              alt="Staff Secure Logo"
              className="h-auto w-60 lg:w-80 mx-auto"
            />
          </div>
          <div className="flex flex-col md:flex-row justify-between gap-5 items-center mt-10">
            <p className="text-sm sm:text-base lg:text-lg leading-8">
              Your premier destination for diverse expertise.
              <br />
              Celebrating the beauty and versatility of every individual
            </p>
            <div className="flex gap-4">
              {social.map((item) => (
                <div key={item.id} className="p-1.5 rounded-full bg-primary-color"  >
                  <Link
                    href={item.url}
                  >
                    {item.icon}
                  </Link>
                </div>
              ))}
            </div>
          </div>
          {/* Links */}
        </div>
        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center text-xs gap-4">
          <p className="text-xs sm:text-sm lg:text-base  ">
            Copyright © Beyond Styles {currentYear}
          </p>

          <ul className="flex items-center gap-4 text-sm lg:text-base">
            <li>
              <Link href="/terms-of-service">Terms & Condition</Link>
            </li>
            <li>
              <Link href="/privacy-policy">Privacy Policy</Link>
            </li>
            {/* <li>
                        <Link href="/data-protection">Cookie Policy</Link>
                      </li> */}
          </ul>
        </div>
        {/* Rings — centered at bottom, responsive */}

      </Container>
      <div
        className="flex items-center justify-center absolute w-full"
        style={{ bottom: "calc(-25vw)" }}
      >
        <motion.div
          className="w-[260%] sm:w-[150%] md:w-[120%] xl:w-[90%] mx-auto aspect-square rounded-full absolute left-1/2 -translate-x-1/2
            bg-[radial-gradient(ellipse_75.78%_61.75%_at_50.00%_-0.00%,_rgba(173,_135,_254,_0.12)_0%,_rgba(173,_135,_254,_0.08)_18%,_rgba(173,_135,_254,_0)_72%)]"
          animate={{ scale: [1, 1.02, 1], opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0 }}
        />
        <motion.div
          className="w-[230%] sm:w-[130%] md:w-[100%] xl:w-[75%] mx-auto aspect-square rounded-full absolute left-1/2 -translate-x-1/2
            bg-[radial-gradient(ellipse_75.78%_61.75%_at_50.00%_-0.00%,_rgba(173,_135,_254,_0.12)_0%,_rgba(173,_135,_254,_0.08)_18%,_rgba(173,_135,_254,_0)_72%)]"
          animate={{ scale: [1, 1.04, 1], opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
        <motion.div
          className="w-[200%] sm:w-[110%] md:w-[80%] xl:w-[60%] mx-auto aspect-square rounded-full absolute left-1/2 -translate-x-1/2
            bg-[radial-gradient(ellipse_75.78%_61.75%_at_50.00%_-0.00%,_rgba(173,_135,_254,_0.12)_0%,_rgba(173,_135,_254,_0.08)_18%,_rgba(173,_135,_254,_0)_72%)]"
          animate={{ scale: [1, 1.06, 1], opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
      </div>
    </footer>
  );
}
