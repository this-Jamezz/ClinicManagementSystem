import lessthanVector from "@/assets/bookingImages/lessthan.png";
import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router";
import EditDropDown from "../EditDropDown/EditDropDown";
import { ref, query, orderByChild, limitToLast, get } from "firebase/database";
import { auth } from "../../../firebase-config";
import { db } from "../../../firebase-configuration";
import PageLoader from "../../PageLoader/PageLoader";
import { p } from "framer-motion/client";

function AppointmentDetails({
  sched,
  createAppointment,
  edit,
  setEdit,
  setSched,
  setCurrentStep,
  setCancelAppointment,
  setLatestAppId,
}) {
  const navigate = useNavigate();
  const [latest, setLatest] = useState(null);
  const [editOption, setEditOption] = useState(false);
  const [userData, setUserData] = useState();
  const [userID, setUserID] = useState();
  const date = sched?.[6];
  const formattedDate = date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  function goBackToDateAndTime() {
    setSched((prev) => {
      const newArr = [...prev];
      newArr.pop();
      newArr.pop();
      return newArr;
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function goHome() {
    navigate("/");
    setSched([]);
  }
  async function getUserDeatils(userId) {
    const userDetailsRef = ref(db, `users/${userId}`);
    const snapshot = await get(userDetailsRef);

    if (snapshot.exists()) {
      const data = snapshot.val();
      return data;
    } else {
      console.log("No data found");
      return null;
    }
  }
  async function getLatestConsultation(userId) {
    const userAppointmentRef = ref(db, `users/${userId}/appointment`);
    const latestQuery = query(
      userAppointmentRef,
      orderByChild("createdAt"),
      limitToLast(1)
    );
    const snapshot = await get(latestQuery);

    if (snapshot.exists()) {
      const data = snapshot.val();
      const key = Object.keys(data)[0];
      setLatestAppId(key);
      return key;
    } else {
      console.log("No data found");
      return null;
    }
  }
  useEffect(() => {
    const user = auth.currentUser;
    if (!user) return;
    getUserDeatils(user.uid).then(setUserData);
  }, []);
  useEffect(() => {
    if (edit == true) {
      const user = auth.currentUser;
      if (!user) return;
      setUserID(user?.uid);
      getLatestConsultation(user.uid).then(setLatest);
      setLatestAppId(latest);
    }
  }, []);

  return (
    <div className="max-w-7xl mt-12  mx-auto h-full flex flex-col fitems-center bg-linear-to-b from-[#0288D0] to-[#88CAE9] rounded-2xl md:rounded-4xl px-4 md:px-6 lg:px-8 xl:px-10">
      <div className="my-8 xl:my-12 text-white text-center">
        <h1 className="font-extrabold text-xl md:text-3xl xl:text-4xl">
          Confirm Your Appointment
        </h1>
        <h1 className="font-normal text-sm md:text-base xl:text-lg">
          Review your appointment details before confirming
        </h1>
      </div>

      <div className="bg-white rounded-lg w-full min-h-40 p-3 md:min-h-48 lg:min-h-52 xl:min-h-56 py-3 md:py-4 lg:py-5 xl:py-6 px-4 md:px-6 lg:px-8 xl:px-10 mb-2 md:mb-3 lg:mb-4 xl:mb-5">
        <div className="flex xl:h-24 items-center justify-between">
          <div
            onClick={goBackToDateAndTime}
            className={`${
              edit == true && "hidden"
            } z-10 cursor-pointer flex items-center gap-1 xl:gap-2 transition-transform active:scale-[0.98]`}
          >
            <img
              src={lessthanVector}
              alt=""
              className="w-2 h-2 xl:w-3 xl:h-3"
            />
            <p className="text-[#0288D0] font-light xl:text-base">
              Back to Date & Time
            </p>
          </div>
          <div
            onClick={goHome}
            className={`${
              edit == false && "hidden"
            } cursor-pointer flex items-center gap-1 xl:gap-2`}
          >
            <img
              src={lessthanVector}
              alt=""
              className="w-2 h-2 xl:w-3 xl:h-3"
            />
            <p className="text-[#0288D0] font-light xl:text-base">Go Home</p>
          </div>
        </div>

        <div className="w-full space-y-4 md:space-y-5 xl:space-y-6">
          <div className="w-full min-h-fit grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5 xl:gap-6">
            <div className="w-full h-full">
              <p className="text-base font-semibold mb-2 md:mb-3 xl:text-xl xl:mb-4">
                Consultee Information
              </p>
              <div className="w-full h-full flex flex-col gap-2 md:gap-3">
                <div className="flex flex-col gap-3 md:gap-5">
                  {userData ? (
                    <>
                      <div className="flex flex-col gap-1 md:gap-2">
                        <p className="text-xs md:text-sm xl:text-base">
                          Full Name
                        </p>
                        <div className="flex items-center border border-[#ADADAD] rounded-md h-10 md:h-12 xl:h-14 px-2 md:px-3 xl:px-4 text-xs md:text-sm xl:text-base">
                          <p>
                            {userData?.fullName?.firstName}{" "}
                            {userData?.fullName?.middleName !== "N/A"
                              ? userData?.fullName?.middleName
                              : ""}{" "}
                            {userData?.fullName?.lastName}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col gap-1 md:gap-2">
                        <p className="text-xs md:text-sm xl:text-base">
                          Gender
                        </p>
                        <div className="flex items-center border border-[#ADADAD] rounded-md h-10 md:h-12 xl:h-14 px-2 md:px-3 xl:px-4 text-xs md:text-sm xl:text-base">
                          <p>{userData?.gender ?? "—"}</p>
                        </div>
                      </div>

                      <div className="flex flex-col gap-1 md:gap-2">
                        <p className="text-xs md:text-sm xl:text-base">
                          Date of Birth
                        </p>
                        <div className="flex items-center border border-[#ADADAD] rounded-md h-10 md:h-12 xl:h-14 px-2 md:px-3 xl:px-4 text-xs md:text-sm xl:text-base">
                          <p>{userData?.birthday ?? "—"}</p>
                        </div>
                      </div>

                      <div className="flex flex-col gap-1 md:gap-2">
                        <p className="text-xs md:text-sm xl:text-base">
                          Contact Number
                        </p>
                        <div className="flex items-center border border-[#ADADAD] rounded-md h-10 md:h-12 xl:h-14 px-2 md:px-3 xl:px-4 text-xs md:text-sm xl:text-base">
                          <p>{userData?.contact ?? "—"}</p>
                        </div>
                      </div>

                      <div className="flex flex-col gap-1 md:gap-2">
                        <p className="text-xs md:text-sm xl:text-base">
                          Email Address
                        </p>
                        <div className="flex items-center border border-[#ADADAD] rounded-md h-10 md:h-12 xl:h-14 px-2 md:px-3 xl:px-4 text-xs md:text-sm xl:text-base">
                          <p>{userData?.email ?? "—"}</p>
                        </div>
                      </div>
                    </>
                  ) : (
                    <PageLoader />
                  )}
                </div>
              </div>
            </div>

            <div className="w-full h-full">
              <p className="text-base font-semibold mb-2 md:mb-3 xl:text-xl xl:mb-4">
                Appointment Summary
              </p>
              <div className="flex flex-col bg-[#B3E5FC]/30 w-full rounded-lg p-4 sm:p-5 md:p-6 xl:rounded-[20px] xl:p-8 space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-xs md:text-sm xl:text-base">
                    Consultation Type:
                  </p>
                  <p className="text-xs md:text-sm xl:text-base text-[#0E8ED3] font-medium">
                    {sched?.[0] ?? "—"}
                  </p>
                </div>
                <hr className="border-[#1591D3]/60 my-2 md:my-3 xl:my-4" />

                <div className="flex items-start justify-between gap-2">
                  <p className="text-xs md:text-sm xl:text-base">
                    Clinic Branch:
                  </p>
                  <div className="flex flex-col max-w-[70%] md:max-w-[60%] xl:max-w-[80%]">
                    <p className="text-right text-xs md:text-sm xl:text-base text-[#0E8ED3] mb-1 md:mb-2 xl:mb-3">
                      {sched?.[1] ?? "—"}
                    </p>
                    <p className="text-right text-[10px] md:text-xs xl:text-sm font-light text-[#0E8ED3]">
                      {sched?.[2] ?? ""}
                    </p>
                  </div>
                </div>
                <hr className="border-[#1591D3]/60 my-2 md:my-3 xl:my-4" />

                <div className="flex items-start justify-between gap-2">
                  <p className="text-xs md:text-sm xl:text-base">Doctor:</p>
                  <p className="text-xs md:text-sm xl:text-base text-[#0E8ED3] font-medium">
                    {sched?.[3] ?? "—"}
                  </p>
                </div>
                <hr className="border-[#1591D3]/60 my-2 md:my-3 xl:my-4" />

                <div className="flex items-start justify-between gap-2">
                  <p className="text-xs md:text-sm xl:text-base">Date:</p>
                  <p className="text-xs md:text-sm xl:text-base text-[#0E8ED3] font-medium">
                    {formattedDate}
                  </p>
                </div>
                <hr className="border-[#1591D3]/60 my-2 md:my-3 xl:my-4" />

                <div className="flex items-start justify-between gap-2">
                  <p className="text-xs md:text-sm xl:text-base">Time:</p>
                  <p className="text-xs md:text-sm xl:text-base text-[#0E8ED3] font-medium">
                    {sched?.[7] ?? "—"}
                  </p>
                </div>
              </div>

              <EditDropDown
                edit={edit}
                editOption={editOption}
                setEditOption={setEditOption}
                latestId={latest}
                userID={userID}
                setCurrentStep={setCurrentStep}
              />
            </div>
          </div>

          <div className="w-full border border-[#9ACD32] bg-[#FFFF00]/10 rounded-lg p-3 md:p-4 xl:p-5">
            <div className="flex items-start gap-2">
              <i className="fas fa-circle-info text-[#BB3030] text-sm md:text-lg xl:text-xl" />
              <div>
                <p className="font-semibold text-xs md:text-sm xl:text-base text-[#BB3030]">
                  Important Note:
                </p>
                <p className="font-light text-xs md:text-sm xl:text-base text-[#BB3030]">
                  If you are unable to attend your scheduled appointment, please
                  inform the clinic at least 1 day in advance and arrive 10–15
                  minutes early for verification and preparation.
                </p>
              </div>
            </div>
          </div>

          <div
            className={`${
              edit === true && "hidden"
            } flex items-center justify-center md:justify-end w-full h-20`}
          >
            <button
              onClick={createAppointment}
              className="bg-[#0A4C6F] rounded-full text-white text-xs md:text-sm lg:text-base xl:text-base px-4 md:px-6 lg:px-8 xl:px-9 h-8 md:h-10 lg:h-12 xl:h-12 cursor-pointer transition-transform active:scale-[0.98]"
            >
              <i className="fas fa-check mr-2" /> Confirm Appointment
            </button>
          </div>

          <div
            className={`${
              edit === false && "hidden"
            } flex items-center justify-center md:justify-end w-full h-20`}
          >
            <div className="flex gap-5">
              <button
                onClick={() => {
                  setCancelAppointment(!false);
                }}
                className="bg-[#BB3030] rounded-full text-white text-xs md:text-sm lg:text-base xl:text-base px-4 md:px-6 lg:px-8 xl:px-9 h-8 md:h-10 lg:h-12 xl:h-12 cursor-pointer transition-transform active:scale-[0.98]"
              >
                Cancel Appointment
              </button>
              <div className="flex justify-center items-center bg-[#0A4C6F] text-center rounded-full text-white text-xs md:text-sm lg:text-base xl:text-base px-4 md:px-6 lg:px-8 xl:px-9 h-8 md:h-10 lg:h-12 xl:h-12 cursor-pointer transition-transform active:scale-[0.98] ">
                <a href="/Booking" className="">
                  Book Another Appointment{" "}
                  <i className="fas fa-arrow-right ml-1" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center text-center h-12 xl:h-24">
        <p
          className={`text-sm md:text-base xl:text-lg text-black my-auto ${
            edit == true && "hidden"
          }`}
        >
          Step 5 of 5
        </p>
      </div>
    </div>
  );
}
export default AppointmentDetails;
