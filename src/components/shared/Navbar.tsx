"use client";

import Container from "@/components/ui/Container";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AllImages } from "../../../public/assets/AllImages";
import { usePathname } from "next/navigation";
import { Dropdown, MenuProps } from "antd";
import * as motion from "motion/react-client";
import { useScroll, useMotionValueEvent } from "motion/react";
import { TbLogout2, TbMessageFilled } from "react-icons/tb";
import { HiOutlineLogin } from "react-icons/hi";
import { LuCalendarDays } from "react-icons/lu";
import { FaRegHeart } from "react-icons/fa";
import { IoSettingsOutline } from "react-icons/io5";
import { useGetUserData } from "@/context/useGetUserData";
import NotificationBell from "./NotificationBell";
import { logout } from "@/service/AuthService/AuthServiceAPi";
import Cookies from "js-cookie";
import { ISignInUser } from "@/types";
import { getServerUrl } from "@/helpers/config/envConfig";


const Navbar = () => {
  const path = usePathname();
  const rawUserData: ISignInUser | null = useGetUserData();
  const [mounted, setMounted] = useState(false);
  // Cookie-based auth is only known on the client. Gate it behind `mounted` so the
  // server render and the first client render match — avoids a hydration mismatch.
  // Only the customer role ("user") counts as signed-in here; any other role is
  // treated as logged-out (Sign In / Sign Up), hiding profile/message/notification.
  const userData =
    mounted && rawUserData?.role === "user" ? rawUserData : null;

  const isHomeLike = path === "/";

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [height, setHeight] = useState(0);
  const navbarRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();
    if (
      !path.includes("dashboard") &&
      previous !== undefined &&
      latest > previous &&
      latest > 150 &&
      !mobileMenuOpen
    ) {
      setHidden(true);
    } else {
      setHidden(false);
    }

    if (latest > 10) {
      setScrolled(true);
    } else setScrolled(false);
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      setHeight(navbarRef.current!.scrollHeight);
    } else {
      setHeight(0);
    }
  }, [mobileMenuOpen]);

  // Close the mobile menu when the user taps/clicks anywhere outside the navbar, or
  // presses Escape. `pointerdown` is used (not `click`) because iOS Safari doesn't
  // fire `click` on non-interactive elements such as page backgrounds.
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      const root = rootRef.current;
      if (root && !root.contains(event.target as Node)) {
        setMobileMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleLogOut = async () => {
    // Wait for the server action to delete the auth cookies, then also clear them in the
    // browser (they are not httpOnly) in case the action failed. Finish with a FULL page load:
    // the navbar, socket and other client state read the cookie only when they mount, so a
    // client-side router.push would leave them showing the old session.
    try {
      await logout();
    } catch {
      // fall through: the client-side removal below still ends the session
    }
    Cookies.remove("bsw_access_token", { path: "/" });
    Cookies.remove("bsw_refresh_token", { path: "/" });
    window.location.assign("/");
  };


  const NavItems = [
    {
      id: "1",
      name: "Home",
      route: "/",
      key: "home",
    },
    {
      id: "2",
      name: "Beauty Pros",
      route: "/beauty-pros",
      key: "beauty-pros",
    },
    { id: "3", name: "About Us", route: "/about-us", key: "about-us" },
    { id: "4", name: "How it works", route: "/how-it-works", key: "how-it-works" },
    { id: "4", name: "Explore", route: "/explore", key: "explore" },
    { id: "5", name: "Contact Us", route: "/contact", key: "contact" },
  ];

  const menuRoutes: Record<string, string> = {
    "/bookings": "bookings",
    "/saved-stylists": "saved-stylists",
    "/settings": "settings",
  };
  const activeMenuKey = Object.entries(menuRoutes).find(([route]) => path.startsWith(route))?.[1] ?? "";

  const items: MenuProps["items"] = [
    {
      key: "header",
      label: (
        <div className="flex items-center gap-3 px-1 py-2 border-b border-gray-100 mb-1">
          <Image
            src={userData?.profileImage ? getServerUrl() + userData.profileImage : AllImages.dummyProfile}
            alt="profile_img"
            width={40}
            height={40}
            loading="lazy"
            className="rounded-full border-2 border-[#2B4257] w-10 h-10 object-cover"
          />
          <div className="flex flex-col">
            <span className="font-semibold text-[#2B4257] text-sm leading-tight">
              {userData?.fullName}
            </span>
            <span className="text-gray-400 text-xs leading-tight">
              {userData?.email}
            </span>
          </div>
        </div>
      ),
      disabled: true,
    },
    {
      key: "bookings",
      label: <Link href="/bookings/my-booking">My Bookings</Link>,
      icon: <LuCalendarDays className="text-base! text-gray-500" />,
    },
    {
      key: "saved-stylists",
      label: <Link href="/saved-stylists">Saved Stylists</Link>,
      icon: <FaRegHeart className="text-base! text-gray-500" />,
    },
    {
      key: "settings",
      label: <Link href="/settings">Settings</Link>,
      icon: <IoSettingsOutline className="text-base! text-gray-500" />,
    },
    {
      type: "divider",
    },
    {
      key: "logout",
      label: (
        <span onClick={handleLogOut} className="text-red-500! font-medium">
          Log Out
        </span>
      ),
      icon: <TbLogout2 className="text-base! text-red-500!" />,
    },
  ];

  return (
    <motion.div
      ref={rootRef}
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className={`z-99999999  ${isHomeLike && !scrolled ? "text-primary-color!" : " text-base-color!"
        } ${scrolled && isHomeLike
          ? " shadow! duration-300  py-2"
          : " duration-300 py-2"
        } ${mobileMenuOpen || scrolled || /^\/beauty-pros\/[^/]+/.test(path) || path.startsWith("/conversation")
          ? "bg-primary-color"
          : "bg-transparent"
        }`}
    >
      <Container>
        <header className="text-base mx-auto  flex justify-between items-center z-99999 ">
          {/* //*Company name */}
          <div>
            <Link
              href="/"
              className=" cursor-pointer flex justify-center items-end gap-1"
            >
              {isHomeLike && !scrolled && !mobileMenuOpen ? (
                <Image
                  src={AllImages.logo}
                  alt="logo"
                  width={160}
                  height={40}
                  priority={true}
                  sizes="160px"
                  className="h-9 w-auto"
                />
              ) : (
                <Image
                  src={AllImages.logo2}
                  alt="logo"
                  width={160}
                  height={40}
                  priority={true}
                  sizes="160px"
                  className="h-9 w-auto"
                />
              )}
            </Link>
          </div>
          {/* //*Nav links */}
          <nav>
            {/* //* For Laptop or Desktop */}
            <div className="hidden lg:block">
              <ul className="flex justify-center items-center gap-8 lg:flex-row flex-col lg:py-0 py-10">
                {NavItems.map((navItem, i) => (
                  <li
                    key={i}
                    className={`lg:mb-0 mb-5 cursor-pointer group relative hover:text-secondary-color transition-all font-bold duration-300 
                      ${path?.includes(navItem.key)
                        ? "text-secondary-color! border-b-2 border-secondary-color"
                        : "border-b-2 border-transparent"
                      }
                      `}
                  >
                    <Link
                      href={navItem.route}
                      className="after-underline-after"
                    >
                      {navItem.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            {/* //*For Tab or Mobile */}
            <div
              style={{
                height: `${height}px`, // Dynamic height
                overflow: "hidden",
                transition: "height 0.3s ease", // Smooth transition effect for height
              }}
              ref={navbarRef}
              className="block lg:hidden bg-primary-color w-full lg:static absolute top-12 left-0 lg:bg-none transition-all duration-500 lg:z-0 -z-9999 lg:border-none shadow-md"
            >
              <ul className="flex justify-end items-center gap-5 lg:flex-row flex-col lg:py-0 py-5">
                {NavItems.map((navItem, i) => (
                  <li
                    key={i}
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className={`lg:mb-0 mb-0 cursor-pointer  group relative  transition-all duration-300 ${path?.includes(navItem.key)
                      ? "text-secondary-color! border-b-2 border-secondary-color"
                      : "text-[#707070] border-b-2 border-transparent"
                      }`}
                  >
                    <Link
                      href={navItem.route}
                      className="after-underline-after block px-4 py-2"
                    >
                      {navItem.name}
                    </Link>
                  </li>
                ))}
                {!userData && (
                  <div className="flex flex-col items-center space-y-3">
                    <Link
                      onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                      href="/sign-in"
                      className=" px-4 py-1.5 font-bold text-secondary-color rounded-full border-2 border-secondary-color"
                    >
                      Sign In
                    </Link>
                    <Link
                      onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                      href="/join/client"
                      className=" px-4 py-1.5 rounded-full border-2 border-secondary-color bg-secondary-color text-primary-color"
                    >
                      Sign Up
                    </Link>
                  </div>
                )}
              </ul>
            </div>
          </nav>
          {/* Desktop: Sign In / Sign Up (the signed-in cluster lives in the shared block below) */}
          <div className="lg:flex items-center gap-2 hidden">
            {!userData && (
              <div className="w-full flex items-center gap-1">
                <Link
                  href="/sign-in"
                  className={`px-2 py-1 font-bold rounded-full border-2 ${isHomeLike && !scrolled
                    ? "text-primary-color border-primary-color"
                    : "text-secondary-color border-secondary-color"
                    }`}
                >
                  Sign In
                </Link>
                <Link href="/join/client" className="group py-1! px-2! flex items-center gap-1 border-2 border-secondary-color! bg-secondary-color! text-primary-color! rounded-full">
                  <p className="font-semibold">Sign Up</p>
                  <div className="bg-primary-color p-0.5 rounded-full">
                    <HiOutlineLogin className=" text-xl text-secondary-color" />
                  </div>
                </Link>
              </div>
            )}
          </div>
          {/* //*Icons */}
          {/* Signed-in cluster (messages, bell, avatar) — rendered once for every screen size,
              followed by the hamburger on phones/tablets. */}
          <div className="select-none flex items-center gap-4 lg:gap-5">
            {userData && (
              <div className="flex items-center gap-4 lg:gap-5">
                <Link href="/conversation" aria-label="Messages" className="p-1 -m-1">
                  <TbMessageFilled className="text-2xl cursor-pointer" />
                </Link>

                <NotificationBell />
                <Dropdown
                  menu={{ items, selectedKeys: [activeMenuKey] }}
                  // hover doesn't exist on touch screens; keep it for mouse users
                  trigger={["click", "hover"]}
                  // onOpenChange={(open: boolean) => {
                  //   setOpen(open);
                  // }}
                  placement="bottomRight"
                  className="cursor-pointer"
                >
                  <Image
                    src={userData?.profileImage ? getServerUrl() + userData.profileImage : AllImages.dummyProfile}
                    alt="profile_img"
                    width={40}
                    height={40}
                    loading="lazy"
                    className="xl:h-8.75 h-7.5 w-7.5 xl:w-8.75 rounded-full cursor-pointer border-2 border-[#2B4257]"
                  />
                </Dropdown>
              </div>
            )}
            {mobileMenuOpen ? (
              <button type="button" aria-label="Close menu" className="lg:hidden p-1 -m-1 cursor-pointer" onClick={() => setMobileMenuOpen(false)}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="#2B4257"
                  className="w-8 h-8"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                  />
                </svg>
              </button>
            ) : (
              <button type="button" aria-label="Open menu" className="lg:hidden p-1 -m-1 cursor-pointer" onClick={() => setMobileMenuOpen(true)}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="#2B4257"
                  className="w-8 h-8"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                  />
                </svg>
              </button>
            )}
          </div>
        </header>
      </Container>
    </motion.div>
  );
};

export default Navbar;
