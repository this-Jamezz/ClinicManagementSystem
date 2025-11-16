import { NavLink, useNavigate } from "react-router";

function EditDropDown({
  edit,
  editOption,
  setEditOption,
  latestId,
  userID,
  setCurrentStep,
}) {
  const nav = useNavigate();

  return (
    <>
      <div className="flex flex-col">
        <div className="flex justify-end mt-5 relative">
          <button
            onClick={() => {
              setEditOption(!editOption);
            }}
            className={`${
              edit == false && "hidden"
            } bg-[#0288D0] self-end rounded-full text-white text-xs sm:text-sm md:text-sm lg:text-[17px] xl:text-base px-4 md:px-7 lg:px-6 xl:px- h-8 md:h-10 lg:h-[42px] xl:h-10 cursor-pointer transition-transform active:scale-[0.98]`}
          >
            Edit Appointment
            <i className="fas fa-caret-down ml-2" />
          </button>
        </div>
        <div className={`${edit === false && "hidden"} flex justify-end`}>
          <div
            className={`${
              editOption === false && "hidden"
            } absolute w-[22%] h--fit p-3  shadow-2xl border border-black/15 bg-white mt-1 rounded-2xl origin-top transition duration-500`}
          >
            <a
              href={`/Booking/${latestId}/${userID}/2`}
              className="z-10 group flex items-center justify-between  cursor-pointer  p-2 rounded w-full hover:bg-[#DBF2FD]/80 hover:text-[#0E8ED3]"
            >
              <div className="flex items-center gap-3">
                <div className="bg-black/20 group-hover:bg-[#0E8ED3]/20 flex items-center justify-center w-fit h-fit p-2 rounded-full">
                  <i className={`fas fa-house-chimney-medical`}></i>
                </div>
                <p className="text-[19px]">Clinic Branch </p>
              </div>
              <i className="fas fa-chevron-right text-lg font-light " />
            </a>
            <a
              href={`/Booking/${latestId}/${userID}/3`}
              className="group flex items-center justify-between  cursor-pointer  p-2 rounded w-full hover:bg-[#DBF2FD]/80 hover:text-[#0E8ED3]"
            >
              <div className="flex items-center gap-3">
                <div className="bg-black/20 group-hover:bg-[#0E8ED3]/20 flex items-center justify-center w-fit h-fit p-2 rounded-full">
                  <i className={`fas fa-user-doctor`}></i>
                </div>
                <p className="text-[19px]">Doctor </p>
              </div>
              <i className="fas fa-chevron-right text-lg font-light " />
            </a>
            <a
              href={`/Booking/${latestId}/${userID}/4`}
              className="group flex items-center justify-between  cursor-pointer  p-2 rounded w-full hover:bg-[#DBF2FD]/80 hover:text-[#0E8ED3]"
            >
              <div className="flex items-center gap-3">
                <div className="bg-black/20 group-hover:bg-[#0E8ED3]/20 flex items-center justify-center w-fit h-fit p-2 rounded-full">
                  <i className={`fas fa-calendar-days`}></i>
                </div>
                <p className="text-[19px]">Date & Time </p>
              </div>
              <i className="fas fa-chevron-right text-lg font-light " />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
export default EditDropDown;
