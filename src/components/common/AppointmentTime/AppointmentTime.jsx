import { useEffect, useState } from "react";

function AppointmentTime({ label, isActive, onClick, isAvailable }) {
  return (
    <>
      <button
        onClick={onClick}
        disabled={!isAvailable}
        className={`  flex items-center justify-center xl:py-4 rounded-[10px] border-2 font-semibold h-[50px] text-[10px]  xl:text-base border-black uppercase ${
          isActive ? "bg-black text-white" : "bg-white text-black"
        } ${
          isAvailable
            ? "cursor-pointer border-black text-black transition-transform active:scale-[0.98]"
            : "border-black/20 text-black/20"
        }`}
      >
        <p id="time">{label}</p>
      </button>
    </>
  );
}
export default AppointmentTime;
