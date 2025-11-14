import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import Image from "next/image";

export default function MainHero() {
  return (
    <div className="max-w-xl m-auto flex flex-col gap-6 items-center justify-center">
      <h2 className="text-4xl font-bold md:text-5xl  text-center text-pretty mt-10">
        The Earn Way Youth Development Resource
      </h2>
      <div className="space-x-2">
        <Button>Apply for Branch</Button>
        <Button variant={"ghost"}>
          View courses <ChevronRight />
        </Button>
      </div>

      {/* <Image
        className="rounded-4xl"
        src={"/banner.png"}
        height={225}
        width={400}
        alt="banner"
      /> */}
    </div>
  );
}
