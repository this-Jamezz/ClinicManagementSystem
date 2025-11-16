import lessthanVector from "@/assets/bookingImages/lessthan.png";
import greaterthanVector from "@/assets/bookingImages/greaterthan.png";
import { useNavigate } from "react-router";

function Confirmation({ setCreated, setSched, setEdit }) {
  const navigate = useNavigate();
  function goHome() {
    setCreated(false);
    setSched([]);
    navigate("/");
  }
  function viewAppointment() {
    setCreated(false);
    setEdit(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  return (
    <>
      <div className="max-w-6xl mx-auto min-h-screen flex flex-col items-center bg-linear-to-b from-[#0288D0] to-[#88CAE9] rounded-2xl md:rounded-4xl px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        <div className="w-full bg-white shadow-2xl mt-[12%] px-5 py-5 rounded-2xl max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-lg xl:px-10">
          <div className="flex flex-col items-center gap-4 sm:gap-5 md:gap-6 lg:gap-7 xl:gap-5 xl:p-2">
            <i className="fas fa-clock text-[#0E8ED3] text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-8xl"></i>

            <div className="flex flex-col justify-center text-center">
              <p className="font-bold text-lg sm:text-xl md:text-2xl lg:text-2xl xl:text-2xl">
                Appointment Booked!
              </p>

              <p className="text-[#6C757D] text-sm sm:text-base md:text-lg lg:text-xl xl:text-xl">
                Waiting for Approval
              </p>
            </div>

            <p className="font-light text-xs sm:text-sm md:text-base lg:text-base xl:text-base text-justify">
              We'll send you an in-app notification once the doctor reviews your
              request. You can check the current status anytime via the button
              below.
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
              <p
                onClick={viewAppointment}
                className="font-light text-[#0E8ED3] text-xs sm:text-sm md:text-base lg:text-base xl:text-lg transition-transform active:scale-95"
              >
                View Appointment Details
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
export default Confirmation;
