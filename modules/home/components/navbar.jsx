"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

import { useUser, SignInButton, SignUpButton, SignOutButton } from "@clerk/nextjs";

import { Button } from "@/components/ui/button";

const Navbar = () => {
  const {user, isSignedIn } = useUser();
  return (
    <nav className="p-4 fixed top-0 left-0 right-0 z-50 transition-all duration-200 border-b border-transparent bg-amber-200">
      <div className="max-w-5xl mx-auto w-full flex justify-between items-center ">
        <Link href={"/"} className="flex items-center gap-2">
          <Image src={"/logo.png"} alt="Vibe" width={32} height={24} />
        </Link>

        {!isSignedIn ? (
          <div className="flex gap-2">
            <SignUpButton>
              <Button variant={"outline"} size={"sm"}>
                Sign up
              </Button>
            </SignUpButton>
            <SignInButton>
              <Button size={"sm"}>Sign In</Button>
            </SignInButton>
          </div>
        ) : (
          <div className="flex items-center gap-4">
            <span>{user?.firstName}</span>
            <SignOutButton>
              <Button variant={"outline"} size={"sm"}>
                Sign Out
              </Button>
            </SignOutButton>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
