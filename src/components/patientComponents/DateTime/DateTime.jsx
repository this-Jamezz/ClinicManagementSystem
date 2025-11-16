import { useEffect, useState } from "react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/style.css";
import "./date-time.css";
import AppointmentTime from "../../common/AppointmentTime/AppointmentTime";
import { ref, get, update } from "firebase/database";
import { db } from "../../../firebase-configuration";
function DateTime({
  sched,
  setSched,
  setDateId,
  isUpdate,
  prevSchedule,
  prevDoc,
  docId,
  branchId,
  consultTypeId,
}) {
  const [selected, setSelected] = useState(null);
  const today = new Date();
  const [data, setData] = useState();
  const [time, setTime] = useState();
  const [dateId, setDId] = useState();
  const [availableDates, setAvailableDates] = useState([
    new Date("2025-11-05"),
    new Date("2025-11-06"),
    new Date("2025-11-7"),
  ]);
  const [act, setAct] = useState();
  const date = new Date(selected?.toLocaleDateString());
  const [timeSched, setTimeSched] = useState("");
  const formatted = date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
  function formatDateToYYYYMMDD(date) {
    if (!date) return "";
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, "0");
    const dd = String(date.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  }
  const formattedDateNumeric = formatDateToYYYYMMDD(date);
  function handleDateTime() {
    let tempDate = date;
    let tempTime = timeSched;
    setSched((prev) => [...prev, tempDate]);
    setSched((prev) => [...prev, tempTime]);
    setDateId(dateId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  useEffect(() => {
    const fetchDates = async () => {
      try {
        const snapshot = await get(
          ref(
            db,
            `/consultationType/${consultTypeId}/branches/${branchId}/doctors/${docId}/dates`
          )
        );
        const dates = [];
        if (snapshot.exists()) {
          setData(Object.values(snapshot.val()));
          snapshot.forEach((dateSnapshot) => {
            setAvailableDates((prev) => [...prev, new Date(dateSnapshot.key)]);
            dates.push(dateSnapshot.key);
          });
        }
      } catch (error) {
        console.error("Error fetching dates:", error);
      }
    };

    fetchDates();
  }, []);
  useEffect(() => {
    let today = new Date();
    today.setHours(0, 0, 0, 0);

    const futureDates = availableDates.filter(
      (date) => date.setHours(0, 0, 0, 0) >= today.getTime()
    );

    if (futureDates.length > 0) {
      let nearest = futureDates[0];
      let minDiff = futureDates[0].getTime() - today.getTime();

      futureDates.forEach((date) => {
        const diff = date.getTime() - today.getTime();
        if (diff < minDiff) {
          nearest = date;
          minDiff = diff;
        }
      });

      setSelected(nearest);
    }
  }, [availableDates]);

  useEffect(() => {
    const fetchTimes = async () => {
      if (!selected) return;

      let dateId = selected.toLocaleDateString("en-CA");
      setDId(dateId);
      const dbRef = ref(
        db,
        `/consultationType/${consultTypeId}/branches/${branchId}/doctors/${docId}/dates/${dateId}`
      );
      const snapshot = await get(dbRef);

      if (snapshot.exists()) {
        setTime(snapshot.val());
      } else {
        setTime({});
      }
    };
    setAct("");
    setTimeSched("");
    fetchTimes();
  }, [selected]);
  function timeToMinutes(timeStr) {
    const match = timeStr.match(/^(\d{1,2}):(\d{2})(AM|PM)$/i);
    if (!match) return 0;

    let [, hourStr, minuteStr, ampm] = match;
    let hour = parseInt(hourStr, 10);
    const minutes = parseInt(minuteStr, 10);

    ampm = ampm.toUpperCase();

    // convert to 24h
    if (ampm === "AM") {
      if (hour === 12) hour = 0;
    } else {
      if (hour !== 12) hour += 12;
    }

    return hour * 60 + minutes;
  }

  useEffect(() => {}, [time]);

  return (
    <>
      <div className="w-full h-fit grid lg:grid-cols-1  xl:grid-cols-2 xl:grid-rows-1 items-stretch gap-x-[26px]">
        <div className="w-full h-full flex flex-col">
          <p className="lg:text-[20px] xl:text-[24px] mb-5">Choose Date</p>
          <div className="flex justify-center w-fit md:self-center  items-center  xl:w-full  xl:h-full bg-[#F6F8F7] rounded-4xl p-[25px]">
            <DayPicker
              animate
              mode="single"
              required
              selected={selected}
              onSelect={setSelected}
              disabled={[
                { before: today },
                (date) =>
                  !availableDates.some(
                    (d) => d.toDateString() === date.toDateString()
                  ),
              ]}
              modifiersStyles={{
                disabled: { opacity: 0.1 },
              }}
            />
          </div>
        </div>
        <div className="w-full h-fit">
          <p className="lg:text-[20px] xl:text-[24px] mb-5">Available Times</p>
          <div className="flex flex-col h-[449px] w-full border-black/30 rounded-4xl border px-8 py-[21px]">
            <div className="mb-5">
              <p className="font-bold text-[24px]">
                {selected ? formatted : "Select a Date"}
              </p>
              <p className="text-[18]">Time Zone: Manila (GMT+08:00)</p>
            </div>
            {time &&
            typeof time === "object" &&
            Object.keys(time).length > 0 ? (
              <div className="m-auto grid grid-cols-4 grid-rows-4 gap-x-6 gap-y-5 self-center max-h-[300px] w-[600px] xl:max-w-full">
                {Object.entries(time || {})
                  .sort(
                    ([labelA], [labelB]) =>
                      timeToMinutes(labelA) - timeToMinutes(labelB)
                  )
                  .map(([label, isAvailable], timeIndex) => (
                    <AppointmentTime
                      key={label}
                      label={label}
                      onClick={() => {
                        setAct((prev) =>
                          prev === timeIndex ? null : timeIndex
                        );
                        setTimeSched((prev) => (prev === label ? null : label));
                      }}
                      isActive={timeIndex === act}
                      isAvailable={isAvailable}
                    />
                  ))}
              </div>
            ) : (
              <p className="text-center">
                No times available for {formattedDateNumeric} kindly choose
                another date that suit your time
              </p>
            )}
          </div>
        </div>
      </div>
      <div className="flex items-center justify-end h-[105px] w-full">
        {/* <div
                    onClick={prevSchedule}
                    className={`${isUpdate==false &&  "hidden" || isUpdate==false || prevDoc==false && "hidden"} z-10 active:scale-[0.98] cursor-pointer text-[#0288D0] text-sm sm:text-base md:text-lg self-center hover:underline transition-all mr-5`}

               >
                <p>
                    Continue with Previous Date and Time
                    </p>
                </div> */}
        {!isNaN(date) && timeSched ? (
          <button
            onClick={handleDateTime}
            className=" z-10 active:scale-[0.98] md:mt-0 bg-[#0A4C6F] rounded-[100px] text-white text-[14px] md:text-[16px] lg:text-[17px] xl:text-[18px] px-6 md:px-[30px] lg:px-[35px] xl:px-10 h-9 md:h-10 lg:h-[42px] xl:h-[45px] cursor-pointer transition-all ease-in-out duration-100"
          >
            Next
          </button>
        ) : (
          <button
            className=" z-10 md:mt-0 bg-[#0A4C6F] rounded-[100px] text-white text-[14px] md:text-[16px] lg:text-[17px] xl:text-[18px] px-6 md:px-[30px] lg:px-[35px] xl:px-10 h-9 md:h-10 lg:h-[42px] xl:h-[45px] cursor-pointer disabled:bg-gray-400/30"
            disabled
          >
            Next
          </button>
        )}
      </div>
    </>
  );
}

export default DateTime;
