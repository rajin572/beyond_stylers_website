import Image from "next/image";
import { AllImages } from "../../../public/assets/AllImages";
import Container from "../ui/Container";
import Link from "next/link";
import { PiInstagramLogo, PiFacebookLogo, PiTiktokLogo } from "react-icons/pi";
import * as motion from "motion/react-client";
import { siteConfig } from "@/config/site";

const socialIcons: Record<string, React.ReactNode> = {
  facebook: <PiFacebookLogo className="text-2xl text-secondary-color" />,
  instagram: <PiInstagramLogo className="text-2xl text-secondary-color" />,
  tiktok: <PiTiktokLogo className="text-2xl text-secondary-color" />,
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary-color text-secondary-color  max-h-fit pt-20 md:pt-26 lg:pt-32 pb-10 text-sm relative overflow-hidden ">

      <Container className="">
        <div className="flex flex-col  gap-10 pb-8">
          <div>
            <Image
              src={AllImages?.logo3}
              width={320}
              height={114}
              loading="lazy"
              sizes="(min-width: 1024px) 320px, 240px"
              alt="Beyond Styles"
              className="h-auto w-60 lg:w-80 mx-auto"
            />
          </div>
          <div className="flex flex-col md:flex-row justify-between gap-5 items-center mt-10">
            <div className="flex flex-col gap-2">
              <p className="text-sm sm:text-base lg:text-lg leading-8">
                Your premier destination for diverse expertise.
                <br />
                Celebrating the beauty and versatility of every individual
              </p>
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="text-sm sm:text-base font-semibold hover:underline w-fit"
              >
                {siteConfig.contactEmail}
              </a>
            </div>
            <div className="flex gap-4">
              {siteConfig.social.map((item) => (
                <div key={item.platform} className="p-1.5 rounded-full bg-primary-color">
                  <Link href={item.url} target="_blank" rel="noopener noreferrer" aria-label={item.platform}>
                    {socialIcons[item.platform]}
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

          <div className="flex items-center gap-4 text-sm lg:text-base">

            <Link href="/terms-of-service">Terms & Condition</Link>


            <Link href="/privacy-policy">Privacy Policy</Link>

            {/* <li>
                        <Link href="/data-protection">Cookie Policy</Link>
                      </li> */}
          </div>
        </div>
        {/* Rings — centered at bottom, responsive */}

      </Container>
      <div
        className="flex items-center justify-center absolute w-full pointer-events-none"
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
