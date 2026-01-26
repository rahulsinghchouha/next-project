import React from "react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import Image from "next/image";
import Link from "next/link";
import ROUTES from "@/constants/route";
import { Button } from "@/components/ui/button";
import NavLinks from "./NavLinks";

const MobileNavigation = () => {
  return (
    <div>
      <Sheet>
        <SheetTrigger asChild>
          <Image
            src="/icons/hamburger.svg"
            width={36}
            height={36}
            alt="Menu item"
            className="invert-colors sm:hidden "
          />
        </SheetTrigger>
        <SheetContent
          side="left"
          className="background-light900_dark200 dark:bg-auth-dark border-none"
        >
          <SheetTitle className="hidden">Navigation</SheetTitle>
          <Link href="/" className="flex items-center gap-1">
            <Image
              src="/images/site-logo.svg"
              height={23}
              width={23}
              alt="deve flow side logo"
            />
            <p className="h2-bold font-space-grotesk text-dark-100  dark:text-light-900">
              Dev <span className="text-primary-500 mt-4">Flow</span>
            </p>
          </Link>
          <div
            className="no-scrollbar flex h-[calc(100vh-80px)] flex-col justify-between
          overflow-y-auto"
          >
            <SheetClose asChild>
              <section className="flex h-full flex-col gap-6 pt-16">
                <NavLinks isMobileNav={true}/>
              </section>
            </SheetClose>
            <div className="flex flex-col gap-3 mt-5 ">
              <SheetClose asChild>
                <Link href={ROUTES.SIGN_IN}>
                  <Button
                    className=" background-light900_dark200 dark:bg-auth-dark small-medium  min-h-10.25 w-full rounded-lg
                px-4 py-3 shadow-none"
                  >
                    <span className="primary-text-gradient">Log In</span>
                  </Button>
                </Link>
              </SheetClose>
              <SheetClose asChild>
                <Link href={ROUTES.SIGN_UP}>
                  <Button
                    className=" background-light900_dark200 dark:bg-auth-dark small-medium light-border-2  text-dark400_light900 
                    min-h-10.25 w-full rounded-lg border px-4 py-3 shadow-none "
                  >
                   Sign Up
                  </Button>
                </Link>
              </SheetClose>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default MobileNavigation;
