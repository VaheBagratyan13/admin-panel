"use client";

import Button from "@/components/ui/button";
import Navbar from "@/components/navbar";
export default function Home() {
  return (
    <section className="flex flex-row w-full">

      <div className="w-[10%] p-4">
        <Navbar />
      </div>

      <div className="flex flex-col p-8  bg-white w-[90%] ">
        <h1 className="text-5xl  text-left text-black mb-6">
          Add Food Items
        </h1>

        <div className="flex gap-4">
          <Button
            onClick={() => console.log("Button clicked")}
            bgColor="bg-white"
            textColor="text-black"
            text="Add Category"
          />
          <Button
            onClick={() => console.log("Button clicked")}
            bgColor="bg-brand"
            textColor="text-white"
            text="Add New Item"
          />
        </div>
      </div>
    </section>
  );
}
