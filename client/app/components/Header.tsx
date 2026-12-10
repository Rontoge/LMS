"use client";
import Link from "next/link";
import React, { FC, useState } from "react";
import NavItems from "../utils/NavItems";
import { ThemeSwitcher } from "../utils/ThemeSwitcher";
import { HiOutlineMenuAlt3, HiOutlineUserCircle } from "react-icons/hi";
import { LuUserRound } from "react-icons/lu";

type Props = {
  open: boolean;
  setOpen: (open: boolean) => void;
  activeItem: number;
};

const Header: FC<Props> = ({ activeItem, setOpen }) => {
  const [active, setActive] = useState(false);
  const [openSideBar, setOpenSideBar] = useState(false);

  if (typeof window !== "undefined") {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 85) {
        setActive(true);
      } else {
        setActive(false);
      }
    });
  }

  const handleCloseSideBar = (e:any) => {
    if (e.target.id === "screen") {
      setOpenSideBar(false);
    }
  };

  return (
    <div className="w-full relative ">
      <div
        className={`${
          active
            ? "dark:bg-opacity-50 dark:bg-gradient-to-b dark:from-gray-900 dark:to-black fixed top-0 left-0 w-full h-[80px] z-[80] border-b dark:border-[#ffffff1c] shadow-xl transition duration-500"
            : "w-full border-b dark:border-[#ffffff1c] h-[80px] z-[80] dark:shadow"
        }`}
      >
        <div className="w-[95%] 800px:w-[92%] m-auto py-2 h-full">
          <div className="w-full h-[70px] flex items-center justify-between p-3">
            <Link
              href="/"
              className="text-[30px] font-Poppins font-[500] text-black dark:text-white "
            >
              Elearning
            </Link>
            <div className="flex items-center gap-2">
              <NavItems activeItem={activeItem} isMobile={false} />
              <ThemeSwitcher />
              {/* Mobile Navigation */}
              <div className="800px:hidden">
                <HiOutlineMenuAlt3
                  size={25}
                  className="cursor-pointer text-black dark:text-white"
                  onClick={() => setOpenSideBar(true)}
                />
              </div>
              {/* <HiOutlineUserCircle
                size={25}
                className="cursor-pointer text-black dark:text-white ml-4"
                onClick={() => setOpen(true)}
                /> */}

              <button
                type="button"
                aria-label="Open profile"
                className="  group hidden 800px:flex
  h-11 w-11 items-center justify-center
  rounded-xl border border-gray-200/80
  bg-white/80 text-gray-600
  shadow-sm backdrop-blur-lg
  transition-all duration-300
  hover:-translate-y-0.5
  hover:border-[#37a39a]/40
  hover:bg-[#37a39a]/10
  hover:text-[#37a39a]
  hover:shadow-md hover:shadow-[#37a39a]/10
  dark:border-white/10
  dark:bg-white/5
  dark:text-gray-300
  dark:hover:bg-[#37a39a]/10
  "
              >
                <LuUserRound
                  size={22}
                  strokeWidth={1.8}
                  className="transition-transform duration-300 group-hover:scale-110"
                  onClick={() => setOpen(true)}
                />
              </button>
            </div>
          </div>
        </div>
        {/* {mobile menu} */}

        {
          openSideBar && (
            <div className="fixed w-full h-screen top-0 left-0 z-[99999] dark:bg-[unset] bg-[#00000024]"onClick={handleCloseSideBar} id="screen">
              <div className="w-[70%] fixed z-[999999999] h-screen bg-white dark:bg-slate-900 dark:bg-opacity-90 top-0 right-0">
                <NavItems activeItem={activeItem} isMobile={true} />
                <button
                type="button"
                aria-label="Open profile"
                className="
    group flex h-11 w-11 items-center justify-center
    rounded-xl border border-gray-200/80
    bg-white/80 text-gray-600
    shadow-sm backdrop-blur-lg
    transition-all duration-300
    hover:-translate-y-0.5
    hover:border-[#37a39a]/40
    hover:bg-[#37a39a]/10
    hover:text-[#37a39a]
    hover:shadow-md hover:shadow-[#37a39a]/10
    dark:border-white/10
    dark:bg-white/5
    dark:text-gray-300
    dark:hover:bg-[#37a39a]/10
    ml-6
  "
              >
                <LuUserRound
                  size={22}
                  strokeWidth={1.8}
                  className="transition-transform duration-300 group-hover:scale-110"
                  onClick={() => setOpen(true)}
                />
              </button>

              <br/>
              <br/>
              <p className="text-[16px] px-2 pl-5 text-black dark:text-white">
                copywright &copy; 2026 Elearning. All rights reserved.
              </p>
              </div>
            </div>
          )
        }
      </div>
    </div>
  );
};

export default Header;
