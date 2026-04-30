import { onBoardUser } from "@/modules/auth/actions";
import Navbar from "@/modules/home/components/navbar";
import React from "react";

const Layout = async ({ children }) => {
  await onBoardUser();
  return (
    <main className="flex flex-col min-h-screen relative overflow-x-hidden">
      <Navbar />
      {children}
    </main>
  );
};

export default Layout;
