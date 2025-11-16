import Branch from "../Branch/Branch";
import lessthanVector from "@/assets/bookingImages/lessthan.png";
import SelectedItems from "../SelectedItems/SelectedItems";
import { useState, useEffect } from "react";
import { ref, get } from "firebase/database";
import { db } from "../../../firebase-configuration";
import PageLoader from "../../PageLoader/PageLoader";
function SelectBranch({
  setSched,
  sched,
  update,
  goBackToDetails,
  consultTypeId,
  setBranchId,
}) {
  function goBackToCategory() {
    setSched((prev) => {
      const newArr = [...prev];
      newArr.pop();
      newArr.pop();
      return newArr;
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  const [data, setData] = useState();
  async function getBranches() {
    try {
      const branchesRef = ref(
        db,
        `/consultationType/${consultTypeId}/branches`
      );
      const snapshot = await get(branchesRef);

      if (snapshot.exists()) {
        const raw = snapshot.val();
        const data = Object.entries(raw).map(([id, value]) => ({
          id,
          name: value.name,
          location: value.location,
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
    getBranches().then(setData);
  }, []);
  useEffect(() => {}, [data]);
  return (
    <>
      <div className="max-w-7xl mt-12 mx-auto h-full flex flex-col items-center bg-linear-to-b from-[#0288D0] to-[#88CAE9] rounded-2xl md:rounded-3xl p-4 sm:p-6 md:p-8 lg:p-10 xl:p-12">
        <div className="my-6 sm:my-8 md:my-10 xl:my-16 text-white text-center space-y-1">
          <h1 className="font-extrabold text-2xl sm:text-3xl md:text-4xl xl:text-5xl">
            Select Clinic Branch
          </h1>
          <h2 className="font-normal text-sm sm:text-base md:text-lg xl:text-2xl">
            Choose the clinic location most convenient for you
          </h2>
        </div>

        <div className="bg-white rounded-xl w-full min-h-40 p-3 sm:p-4 md:p-6 lg:p-8 xl:p-10 mb-3 sm:mb-4 md:mb-5 lg:mb-6 shadow-md">
          <div className="flex items-center mb-4">
            {update === false ? (
              <div
                onClick={goBackToCategory}
                className="cursor-pointer flex items-center gap-1 sm:gap-2 xl:gap-3 transition-transform active:scale-[0.98]"
              >
                <img
                  src={lessthanVector}
                  alt=""
                  className="w-2 h-2 sm:w-3 sm:h-3 xl:w-4 xl:h-4"
                />
                <p className="text-[#0288D0] font-light text-sm sm:text-base xl:text-lg ">
                  Back to Category
                </p>
              </div>
            ) : (
              <div
                onClick={goBackToDetails}
                className="cursor-pointer flex items-center gap-1 sm:gap-2 xl:gap-3"
              >
                <img
                  src={lessthanVector}
                  alt=""
                  className="w-2 h-2 sm:w-3 sm:h-3 xl:w-4 xl:h-4"
                />
                <p className="text-[#0288D0] font-light text-sm sm:text-base xl:text-lg ">
                  Back to Appointment Details
                </p>
              </div>
            )}
          </div>

          <p className="font-medium text-black text-lg sm:text-xl md:text-2xl xl:text-3xl mb-3">
            Select Clinic Branch
          </p>

          <SelectedItems sched={sched} />
          {data ? (
            data.map((item) => {
              return (
                <Branch
                  key={item.id}
                  data={item}
                  sched={sched}
                  setSched={setSched}
                  setBranchId={setBranchId}
                />
              );
            })
          ) : (
            <PageLoader />
          )}
        </div>

        <div className="flex justify-center text-center h-12 md:h-16 xl:h-24">
          <p className="text-sm sm:text-base md:text-lg xl:text-2xl text-black my-auto">
            Step 2 of 5
          </p>
        </div>
      </div>
    </>
  );
}

export default SelectBranch;
