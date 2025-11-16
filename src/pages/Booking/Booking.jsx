import { useEffect, useState } from "react";
import AppointmentDetails from "../../components/patientComponents/AppointmentDetails/AppointmentDetails";
import SelectConsultType from "../../components/patientComponents/SelectConsultTypr/SelectConsultType";
import SelectBranch from "../../components/patientComponents/SelectBranch/SelectBranch";
import SelectDoctor from "../../components/patientComponents/SelectDoctor/SelectDoctor";
import SelectDateTime from "../../components/patientComponents/SelectDateTime/SelectDateTime";
import { ref, push, update } from "firebase/database";
import { db } from "../../firebase-configuration";
import { auth } from "../../firebase-config";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import Confirmation from "../../components/patientComponents/Confirmation/Confirmation";
import CancelAppointmentPopUp from "../../components/patientComponents/CancelAppointmentPopUp/CancelAppointmentPopUp";
import CancelledAppointmentNotice from "../../components/patientComponents/CancelledAppointmentNotice/CancelledAppointmentNotice";
function Booking() {
  const [dateId, setDateId] = useState();
  const [consultTypeId, setConsultTypeId] = useState(false);
  const [branchId, setBranchId] = useState(false);
  const [doctorId, setDoctorId] = useState();
  const [schedule, setSchedule] = useState([]);
  const [created, setCreated] = useState(false);
  const [uid, setUid] = useState(null);
  const [edit, setEdit] = useState(false);
  const [isUpdate, setUpdate] = useState(false);
  const [latestAppId, setLatestAppId] = useState();
  const [cancelAppointment, setCancelAppointment] = useState(false);
  const [isCancelConfirmed, setIsCancelConfirmed] = useState(false);
  const date = schedule[6];
  const formatted = date?.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
  useEffect(() => {
    const auth = getAuth();
    onAuthStateChanged(auth, (user) => {
      if (user) {
        setUid(user.uid);
      } else {
        console.log("No user is logged in");
      }
    });
  }, []);
  async function createAppointment() {
    if (uid != null) {
      let appointment = {
        consultationType: schedule[0],
        consultTypeId: consultTypeId,
        clinic: {
          branchId: branchId,
          branch: schedule[1],
          location: schedule[2],
        },
        doctor: {
          doctorId: doctorId,
          doctorName: schedule[3],
          speciality: schedule[4],
          dateTime: schedule[5],
        },
        dateId: dateId,
        date: formatted,
        time: schedule[7],
        status: "pending",
        createdAt: Date.now(),
      };
      await push(ref(db, `/users/${uid}/appointment`), appointment);
      await update(
        ref(
          db,
          `consultationType/${consultTypeId}/branches/${branchId}/doctors/${doctorId}/dates/${dateId}`
        ),
        {
          [schedule[7]]: false,
        }
      );
      setCreated(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  async function setAppointmentCancel() {
    const uid = auth.currentUser?.uid;
    await update(ref(db, `users/${uid}/appointment/${latestAppId}`), {
      status: "cancelled",
    });
    setIsCancelConfirmed(true);
    setCancelAppointment(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <>
      <div className="min-h-screen w-full px-2.5 md:px-4 xl:px-10 xl:pb-10">
        {!schedule?.[0] && created == false && edit == false && (
          <SelectConsultType
            setSched={setSchedule}
            sched={schedule}
            setConsultTypeId={setConsultTypeId}
          />
        )}
        {schedule?.[0] && !schedule?.[1] && !created && (
          <SelectBranch
            setSched={setSchedule}
            sched={schedule}
            update={isUpdate}
            consultTypeId={consultTypeId}
            setBranchId={setBranchId}
          />
        )}
        {schedule?.[1] && !schedule?.[3] && !created && (
          <SelectDoctor
            setSched={setSchedule}
            sched={schedule}
            setDoctorId={setDoctorId}
            branchId={branchId}
            consultTypeId={consultTypeId}
          />
        )}
        {schedule?.[3] && !schedule?.[7] && !created && (
          <SelectDateTime
            sched={schedule}
            setSched={setSchedule}
            setDateId={setDateId}
            doctorId={doctorId}
            update={isUpdate}
            branchId={branchId}
            consultTypeId={consultTypeId}
          />
        )}
        {schedule?.[7] &&
          !schedule?.[8] &&
          created == false &&
          edit == false && (
            <AppointmentDetails
              sched={schedule}
              setSched={setSchedule}
              createAppointment={createAppointment}
              edit={edit}
              setEdit={setEdit}
              setCancelAppointment={setCancelAppointment}
              setLatestAppId={setLatestAppId}
            />
          )}
        {created == true && schedule?.[7] && edit == false && (
          <Confirmation
            setCreated={setCreated}
            setSched={setSchedule}
            setEdit={setEdit}
          />
        )}
        {edit == true && created == false && isCancelConfirmed == false && (
          <AppointmentDetails
            sched={schedule}
            setSchedule={setSchedule}
            createAppointment={createAppointment}
            edit={edit}
            setEdit={setEdit}
            setCancelAppointment={setCancelAppointment}
            setLatestAppId={setLatestAppId}
          />
        )}
        {cancelAppointment == true && (
          <CancelAppointmentPopUp
            setCancelAppointment={setCancelAppointment}
            setAppointmentCancel={setAppointmentCancel}
          />
        )}
        {isCancelConfirmed == true && <CancelledAppointmentNotice />}
      </div>
    </>
  );
}
export default Booking;
