import testImg from "@/assets/bookingImages/testImage.png";

function ConsultCard({
  setSched,
  sched,
  setConsultTypeId,
  data: { type, image, description, id },
}) {
  function handleSched() {
    let value = type;
    setSched((prev) => [...prev, value]);
    setConsultTypeId(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  return (
    <>
      <div className="flex flex-col bg-white rounded-3xl w-full p-4 sm:p-5 md:p-6 gap-2 sm:gap-3 md:gap-4 shadow-sm ">
        <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
          <img
            src={image}
            alt=""
            className="h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14 rounded-full"
          />
          <p
            id="type"
            className="font-semibold text-base sm:text-lg md:text-xl lg:text-2xl"
          >
            {type}
          </p>
        </div>

        <p className="font-light text-xs sm:text-xs md:text-sm text-gray-600 leading-snug">
          {description}
        </p>

        <button
          onClick={handleSched}
          className="z-10 active:scale-[0.98] cursor-pointer text-[#0288D0] text-sm sm:text-base md:text-lg self-end hover:underline transition-all"
        >
          Select <i className="fas fa-arrow-right"></i>
        </button>
      </div>
    </>
  );
}
export default ConsultCard;
