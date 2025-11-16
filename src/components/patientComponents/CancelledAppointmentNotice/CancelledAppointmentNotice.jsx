import { useNavigate } from "react-router";
import lessthanVector from "@/assets/bookingImages/lessthan.png";
import greaterthanVector from "@/assets/bookingImages/greaterthan.png";

function CancelledAppointmentNotice() {
  const navigate = useNavigate();

  function goHome() {
    navigate("/Home");
  }
  return (
    <>
      <div className="max-w-6xl mx-auto min-h-screen flex flex-col items-center bg-linear-to-b from-[#0288D0] to-[#88CAE9] rounded-2xl md:rounded-4xl px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        <div className="w-full bg-white shadow-2xl mt-[12%] px-5 py-5 rounded-2xl max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-lg xl:px-10">
          <div className="flex flex-col items-center gap-4 sm:gap-5 md:gap-6 lg:gap-7 xl:gap-5 xl:p-2">
            <i className="fas fa-circle-xmark text-[#BB3030] text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-8xl"></i>

            <div className="flex flex-col justify-center text-center">
              <p className="font-bold text-lg sm:text-xl md:text-2xl lg:text-2xl xl:text-2xl">
                Appointment Cancelled.
              </p>
            </div>

            <p className="font-light text-xs sm:text-sm md:text-base lg:text-base xl:text-base text-justify">
              Your appointment has been successfully cancelled. If you need to
              reschedule, please use the button below to book a new appointment
              at your convenience.
            </p>
          </div>

          <div className="flex justify-between mt-4 sm:mt-5 md:mt-6 lg:mt-8 xl:mt-8">
            <div className="cursor-pointer flex items-center gap-1.5 xl:gap-2.5">
              <img
                src={lessthanVector}
                alt=""
                className="w-2 h-2 sm:w-3 sm:h-3 md:w-3.5 md:h-3.5 xl:w-4 xl:h-4"
              />
              <p
                onClick={goHome}
                className="font-light text-[#0E8ED3] text-xs sm:text-sm md:text-base lg:text-base xl:text-lg transition-transform active:scale-95"
              >
                Go to Home
              </p>
            </div>

            <div className="cursor-pointer flex items-center gap-1.5 xl:gap-2.5">
              <p className="font-light text-[#0E8ED3] text-xs sm:text-sm md:text-base lg:text-base xl:text-lg transition-transform active:scale-95">
                <a href="/Booking">Book New Appointment</a>
              </p>
              <img
                src={greaterthanVector}
                alt=""
                className="w-2 h-2 sm:w-3 sm:h-3 md:w-3.5 md:h-3.5 xl:w-4 xl:h-4"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default CancelledAppointmentNotice;
