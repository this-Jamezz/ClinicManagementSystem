import { useState } from "react";

function Branch({
  sched,
  setSched,
  setBranchId,
  data: { id, location, name },
}) {
  function handleSched() {
    let branch = name;
    let loc = location;
    setSched((prev) => [...prev, branch]);
    setSched((prev) => [...prev, loc]);
    setBranchId(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  return (
    <>
      <div className="w-full mx-auto flex flex-col md:flex-row justify-between items-start md:items-center rounded-2xl border border-black/30 hover:border-[#0E8ED3] hover:border-2 transition-all duration-150 ease-in-out min-h-28 md:min-h-36 lg:min-h-40 p-4 md:py-6 md:px-8 lg:py-8 lg:px-10 mb-4 md:mb-5 lg:mb-6 xl:gap-6">
        <div className="flex flex-col gap-1.5 md:gap-2 lg:gap-3">
          <p
            id="branch"
            className="font-medium text-lg md:text-xl lg:text-2xl xl:text-3xl"
          >
            {name}
          </p>
          <p
            id="loc"
            className="text-black/80 text-sm md:text-base lg:text-lg xl:text-xl leading-snug md:leading-relaxed"
          >
            {location}
          </p>
        </div>

        <button
          onClick={handleSched}
          className=" active:scale-[0.98] z-10 mt-3 md:mt-0 bg-[#0A4C6F] rounded-full text-white text-sm md:text-base lg:text-lg xl:text-xl px-5 md:px-7 lg:px-8 xl:px-10 py-2 md:py-2.5 lg:py-3 transition-all duration-100 cursor-pointer hover:bg-[#0E8ED3]"
        >
          Select
        </button>
      </div>
    </>
  );
}
export default Branch;
