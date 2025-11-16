import ConsultCard from "../ConsultationTypeCard/ConsultationTypeCard";
import { db } from "../../../firebase-configuration";
import { get, ref } from "firebase/database";
import { useEffect, useState } from "react";
import PageLoader from "../../PageLoader/PageLoader";

function SelectConsultType({ setSched, sched, setConsultTypeId }) {
  const [data, setData] = useState();
  async function getConsultType() {
    try {
      const consultTypeRef = ref(db, `/consultationType`);
      const snapshot = await get(consultTypeRef);

      if (snapshot.exists()) {
        const raw = snapshot.val();
        const data = Object.entries(raw).map(([id, value]) => ({
          id,
          image: value.image,
          type: value.type,
          description: value.description,
        }));
        return data;
      } else {
        return null;
      }
    } catch (error) {
      console.error("Error getting appointment:", error);
    }
  }
  useEffect(() => {
    getConsultType().then(setData);
  }, []);
  useEffect(() => {}, [data]);
  return (
    <>
      <div className="max-w-7xl mt-12 mx-auto min-h-screen flex flex-col  items-center bg-linear-to-b from-[#0288D0] to-[#88CAE9] rounded-2xl md:rounded-4xl px-3.5 md:px-[25px] lg:px-8.5 xl:px-12">
        <div className="my-[30px] xl:my-[60px] text-white text-center">
          <h1 className=" font-extrabold text-[24px] md:text-[36px] xl:text-[48px]">
            Select Type of Consultation
          </h1>
          <h1 className="font-normal text-[12px] md:text-[16px] xl:text-[24px]">
            Choose the medical specialty that best fits your needs
          </h1>
        </div>
        <div className="w-full h-full grid grid-cols-1 sm:grid-cols-2 mx-auto gap-y-5 gap-x-5 lg:gap-y-10 lg:gap-x-10 px-5 sm:px-10 md:px-20 lg:px-50 xl:px-55">
          {data ? (
            data.map((data) => {
              return (
                <ConsultCard
                  key={data.id}
                  data={data}
                  setSched={setSched}
                  sched={sched}
                  setConsultTypeId={setConsultTypeId}
                />
              );
            })
          ) : (
            <PageLoader />
          )}
        </div>
        <div className="flex mt-auto justify-center text-center h-[50px] xl:h-[105px]">
          <p className="xl:text-[20px] text-black my-auto">Step 1 of 5</p>
        </div>
      </div>
    </>
  );
}
export default SelectConsultType;
