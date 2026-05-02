import React from "react";
import Image from "next/image";
import ProjectForm from "@/modules/home/components/project-form";
import { Button } from "@/components/ui/button";

import { invokeIngest } from "@/modules/home/actions";

const Page = () => {
  return (
    <div className="flex items-center justify-center w-full px-4 py-8">
      <Button onClick={invokeIngest}>Invoke Ai agent</Button>
      <div className="max-w-5xl w-full">
        <section className="space-y-8 flex flex-col items-center">
          <div className="flex flex-col items-center">
            <Image
              src={"/logo.png"}
              width={100}
              height={100}
              alt="logo"
              className="hidden md:block"
            />
          </div>
          <h1 className="text-2xl md:text-5xl font-bold text-center">
            Build Something with ❣️
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground text-center">
            Create apps and websites by chatting with AI
          </p>
        </section>

        <ProjectForm />
      </div>
    </div>
  );
};

export default Page;
