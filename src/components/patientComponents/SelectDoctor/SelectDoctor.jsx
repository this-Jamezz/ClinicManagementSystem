import SelectedItems from "../SelectedItems/SelectedItems";
import lessthanVector from "@/assets/bookingImages/lessthan.png";
import Doctor from "../Doctor/Doctor";
import { useEffect, useState } from "react";
import { ref, get } from "firebase/database";
import { db } from "../../../firebase-configuration";
import PageLoader from "../../PageLoader/PageLoader";

function SelectDoctor({
  sched,
  setSched,
  setDoctorId,
  branchId,
  consultTypeId,
}) {
  function goBackToBranch() {
    setSched((prev) => {
      const newArr = [...prev];
      newArr.pop();
      newArr.pop();
      return newArr;
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  const [data, setData] = useState();
  async function getDoctors() {
    try {
      const doctorRef = ref(
        db,
        `/consultationType/${consultTypeId}/branches/${branchId}/doctors`
      );
      const snapshot = await get(doctorRef);

      if (snapshot.exists()) {
        const raw = snapshot.val();
        const data = Object.entries(raw).map(([id, value]) => ({
          id,
          name: value.name,
          speciality: value.speciality,
          time: value.time,
          image: value.image,
        }));
        return data;
      } else {
        console.log("No data found for this appointment.");
        return null;
      }
    } catch (error) {
      console.error("Error getting appointment:", error);
    }
  }
  useEffect(() => {
    getDoctors().then(setData);
  }, []);
  return (
    <>
      <div className="max-w-7xl mt-12  mx-auto h-full flex flex-col items-center bg-linear-to-b from-[#0288D0] to-[#88CAE9] rounded-2xl md:rounded-3xl lg:rounded-4xl px-4 md:px-6 lg:px-10 xl:px-12">
        <div className="my-8 xl:my-14 text-white text-center">
          <p className="font-extrabold text-2xl md:text-4xl xl:text-5xl">
            Select Doctor
          </p>
          <p className="font-normal text-xs md:text-base xl:text-2xl">
            Choose the clinic location most convenient for you
          </p>
        </div>

        <div className="bg-white rounded-xl w-full min-h-40 p-4 md:p-6 lg:p-8 xl:p-10 mb-3 md:mb-5 lg:mb-6 xl:mb-8 shadow-sm">
          <div className="flex items-center mb-4 xl:mb-6">
            <div
              onClick={goBackToBranch}
              className="cursor-pointer flex items-center gap-2 xl:gap-3 transition-transform active:scale-[0.98]"
            >
              <img
                src={lessthanVector}
                alt="Back"
                className="w-2 h-2 xl:w-3 xl:h-3"
              />
              <p className="font-light text-[#0288D0] text-sm xl:text-lg">
                Back to Branches
              </p>
            </div>
          </div>

          <SelectedItems sched={sched} />

          <p className="font-semibold text-black text-base md:text-2xl xl:text-3xl mb-4">
            Select Doctor
          </p>

          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-x-3 md:gap-x-5 lg:gap-x-6 xl:gap-x-8 gap-y-3 md:gap-y-5 lg:gap-y-6 xl:gap-y-8">
            {data ? (
              data.map((doctor) => {
                return (
                  <Doctor
                    data={doctor}
                    key={doctor.id}
                    docId={doctor.id}
                    setDocId={setDoctorId}
                    sched={sched}
                    setSched={setSched}
                  />
                );
              })
            ) : (
              <PageLoader />
            )}
          </div>
        </div>

        <div className="flex justify-center text-center h-12 xl:h-24">
          <p className="text-black my-auto text-sm md:text-base xl:text-xl">
            Step 3 of 5
          </p>
        </div>
      </div>
    </>
  );
}

export default SelectDoctor;
