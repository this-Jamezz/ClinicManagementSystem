function SelectedItems({ sched }) {
  return (
    <>
      <div className="bg-[#E8F5FF] rounded-[10px] flex flex-wrap flex-col  gap-2.5 md:justify-between lg:items-center min-h-20 lg:flex-row md:min-h-[95px] lg:min-h-[105px] xl:min-h-[115px] mb-5 md:mb-7 lg:mb-[34px] xl:mb-10 p-3 md:p-[15px] lg:p-[18px] xl:p-5">
        {sched?.[0] ? (
          <div className="flex flex-col">
            <p className="font-light text-[14px] md:text-[20px] lg:text-[22px] xl:text-[24px]">
              Selected Consultation:
            </p>
            <p className="font-semibold text-[#0E8ED3] text-[16px] md:text-[22px] lg:text-[25px] xl:text-[28px]">
              {sched[0]}
            </p>
          </div>
        ) : (
          <div></div>
        )}
        {sched?.[1] && sched?.[2] ? (
          <div>
            <p className="font-light text-[14px] md:text-[20px] lg:text-[22px] xl:text-[24px]">
              Clinic Branch:
            </p>
            <p className="font-semibold text-[#0E8ED3] text-[16px] md:text-[22px] lg:text-[25px] xl:text-[28px]">
              {sched[1]}
            </p>
          </div>
        ) : (
          <div></div>
        )}
        {sched?.[3] ? (
          <div>
            <p className="font-light text-[14px] md:text-[20px] lg:text-[22px] xl:text-[24px]">
              Selected Doctor:
            </p>
            <p className="font-semibold text-[#0E8ED3] text-[16px   ] md:text-[22px] lg:text-[25px] xl:text-[28px]">
              {sched[3]}
            </p>
          </div>
        ) : (
          <div></div>
        )}
      </div>
      {/* <div className="bg-white rounded-[10px] w-full min-h-[160px] md:min-h-[190px] lg:min-h-[210px] xl:min-h-[236px] py-[10px] md:py-[13px] lg:py-[15px] xl:py-[17px] px-[20px] md:px-[30px] lg:px-[38px] xl:px-[47px] mb-[6px] md:mb-[7px] lg:mb-[8px] xl:mb-[9px]">
        <p className="font-extrabold text-[#0E8ED3] text-[16px] md:text-[20px] lg:text-[22px] xl:text-[24px]">Appointment</p>
       {sched?.[0] &&
        <div className="fle x gap-[4px] mb-[4px] md:mb-[5px] lg:mb-[5px] xl:mb-[5px]">
            <p className="font-semibold text-[16px] md:text-[20px] lg:text-[22px] xl:text-[24px]">Consultation:</p>
            <p className="font-normal text-[16px] md:text-[20px] lg:text-[22px] xl:text-[24px]"> {sched[0]}</p>
        </div>
        }
        {sched?.[1] && sched?.[2] &&
        <>
        <div className="flex gap-[4px] mb-[4px] md:mb-[5px] lg:mb-[5px] xl:mb-[3px]">
            <p className="font-semibold text-[16px] md:text-[20px] lg:text-[22px] xl:text-[24px]">Clinic Branch:</p>
            <p className="font-normal text-[16px] md:text-[20px] lg:text-[22px] xl:text-[24px]"> {sched[1]}PCC Malolos</p>
        </div>
        <div className="flex mb-[5px] md:mb-[5px] lg:mb-[5px] xl:mb-[5px] ml-[20px] md:ml-[60px] lg:ml-[100px] xl:ml-[150px]">
            <p className="font-normal text-[#979191] text-[14px] md:text-[18px] lg:text-[20px] xl:text-[24px]"> {sched[2]}Maxicare Primary Care Center - Eton Centris Ground Floor Eton Centris Cyberpod 5, Quezon City, 1104 Metro Manila</p>
        </div>
        </>
        }
       {sched?.[3] &&
        <div className="flex gap-[4px] mb-[4px] md:mb-[5px] lg:mb-[5px] xl:mb-[5px]">
            <p className="font-semibold text-[16px] md:text-[20px] lg:text-[22px] xl:text-[24px]">Doctor:</p>
         <p className="font-regular text-[16px] md:text-[20px] lg:text-[22px] xl:text-[24px]"> {sched[3]}Dr. Ivan Kristoffer Torres </p>
        </div>
        }
        
    </div> */}
    </>
  );
}

export default SelectedItems;
