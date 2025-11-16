function Doctor({
  sched,
  setSched,
  docId,
  setDocId,
  data: { name, image, speciality, time },
}) {
  function handleSched() {
    let doctor = name;
    let specialitytemp = speciality;
    let dateTime = time;
    setSched((prev) => [...prev, doctor]);
    setSched((prev) => [...prev, specialitytemp]);
    setSched((prev) => [...prev, dateTime]);
    setDocId(docId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  return (
    <>
      <div className="flex flex-col xl:flex-row items-center justify-between border border-black/30 hover:border-[#0E8ED3] transition-all duration-150 ease-in-out rounded-[1.5vw] w-full gap-[2vw] p-[3vw] sm:p-[2.5vw] md:p-[2vw] lg:p-[1.5vw] xl:p-[1vw] min-h-[10vh]">
        <img
          src={image}
          className="w-[12vw] h-[12vw] sm:w-[10vw] sm:h-[10vw] md:w-[8vw] md:h-[8vw] lg:w-[6vw] lg:h-[6vw] xl:w-[5vw] xl:h-[5vw] object-cover rounded-full"
        />

        <div className="flex-1 text-center xl:text-left">
          <p className="font-semibold text-[clamp(14px,2.5vw,20px)] md:text-[clamp(16px,2vw,22px)] lg:text-[clamp(18px,1.5vw,24px)] xl:text-[1.2vw] mb-[0.5vw]">
            {name}
          </p>
          <p
            id="speciality"
            className="text-[clamp(12px,2vw,18px)] md:text-[clamp(14px,1.8vw,20px)] lg:text-[clamp(16px,1.4vw,22px)] xl:text-[1vw] text-black/80"
          >
            {speciality}
          </p>
          <p
            id="dateTime"
            className="text-[clamp(12px,2vw,18px)] md:text-[clamp(14px,1.8vw,20px)] lg:text-[clamp(16px,1.4vw,22px)] xl:text-[1vw] text-black/80"
          >
            {time}
          </p>
        </div>

        <button
          onClick={handleSched}
          className="z-10 cursor-pointer transition-transform active:scale-[0.98] bg-[#0A4C6F] rounded-full text-white 
               text-[clamp(12px,1.5vw,18px)] px-[clamp(16px,2.5vw,30px)] h-[clamp(32px,4vw,42px)]"
        >
          Select
        </button>
      </div>
    </>
  );
}
export default Doctor;
