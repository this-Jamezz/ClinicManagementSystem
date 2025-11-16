function CancelAppointmentPopUp({
  setCancelAppointment,
  setAppointmentCancel,
}) {
  return (
    <>
      <div className="fixed inset-0 z-50 flex justify-center items-center bg-black/20 modal-overlay">
        <div className="mx-auto flex flex-col bg-white rounded-2xl pb-4 w-[90%] max-w-104 modal-content">
          <div className="flex flex-col items-center gap-3 px-4 py-4 sm:gap-4 sm:px-5 sm:py-5 md:gap-5 md:px-6 lg:px-8">
            <i
              className="
          fas fa-circle-question text-[#0E8ED3]
          text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl
        "
            ></i>

            <p
              className="
          text-center
          text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl
        "
            >
              Are you sure you want to cancel your appointment?
            </p>
          </div>

          <div className=" w-full mt-auto flex justify-center gap-5 pb-3 sm:gap-4 sm:pb-4 xl:gap-10">
            <button
              onClick={setAppointmentCancel}
              className="
          cursor-pointer transition-transform active:scale-[0.98] bg-[#0288D0] text-white rounded-lg
          px-4 py-2
          text-sm sm:text-base md:text-lg xl:w-20
        "
            >
              Yes
            </button>

            <button
              onClick={() => setCancelAppointment(!true)}
              className="
          cursor-pointer transition-transform active:scale-[0.98] bg-[#BB3030] text-white rounded-lg
          px-4 py-2
          text-sm sm:text-base md:text-lg xl:w-20
        "
            >
              No
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default CancelAppointmentPopUp;
