import lessthanVector from "@/assets/bookingImages/lessthan.png";
import SelectedItems from "../SelectedItems/SelectedItems";
import DateTime from "../DateTime/DateTime";

function SelectDateTime({
  sched,
  setSched,
  setDateId,
  prevSchedule,
  update,
  prevDoc,
  branchId,
  consultTypeId,
  doctorId,
}) {
  function goBackToDoctor() {
    setSched((prev) => {
      const newArr = [...prev];
      newArr.pop();
      newArr.pop();
      newArr.pop();
      return newArr;
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <>
      <div className="max-w-7xl mt-12  m-auto h-full flex flex-col fitems-center bg-linear-to-b from-[#0288D0] to-[#88CAE9] rounded-2xl md:rounded-4xl px-[15px] md:px-[25px] lg:px-[35px] xl:px-12">
        <div className="my-[30px] xl:my-[60px] text-white text-center">
          <h1 className=" font-extrabold text-[24px] md:text-[36px] xl:text-[48px]">
            Select Date & Time
          </h1>
          <h1 className="font-normal text-[12px] md:text-[16px] xl:text-[24px]">
            Choose your preferred appointment schedule
          </h1>
        </div>
        <div className="bg-white rounded-[10px] w-full min-h-40 p-2.5 md:min-h-[190px] lg:min-h-[210px] xl:min-h-screen py-2.5 md:py-[13px] lg:py-[15px] xl:py-[17px] px-5 md:px-[30px] lg:px-[38px] xl:px-[47px] mb-1.5 md:mb-[7px] lg:mb-2 xl:mb-[9px] md:-[20px] lg-[20px] xl-p[40px]">
          <div className="flex xl:h-[100px] items-center justify-baseline">
            <div
              onClick={goBackToDoctor}
              className="cursor-pointer flex items-center gap-[5px] xl:gap-[9px] transition-transform active:scale-[0.98]"
            >
              <img
                src={lessthanVector}
                alt=""
                className="w-[7px] h-[7px] xl:w-3 xl:h-[13px]"
              />
              <p className="text-[#0288D0] font-light xl:text-[18px]">
                Back to Doctors
              </p>
            </div>
          </div>
          <SelectedItems sched={sched} />
          <p className="font-medium text-black text-[15px] md:text-[25px] xl:text-[36px]">
            Select Date & Time
          </p>
          <DateTime
            setSched={setSched}
            sched={sched}
            setDateId={setDateId}
            prevSchedule={prevSchedule}
            isUpdate={update}
            prevDoc={prevDoc}
            branchId={branchId}
            consultTypeId={consultTypeId}
            docId={doctorId}
          />
        </div>
        <div className="flex justify-center text-center  h-[50px] xl:h-[105px]">
          <p className="xl:text-[20px] text-black my-auto">Step 4 of 5</p>
        </div>
      </div>
    </>
  );
}
export default SelectDateTime;
