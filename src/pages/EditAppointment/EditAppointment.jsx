import { useLocation, useParams } from "react-router";
import { db } from "../../firebase-configuration";
import { get, ref, update } from "firebase/database";
import { useEffect, useState } from "react";
import { auth } from "../../firebase-config";
import AppointmentDetails from "../../components/patientComponents/AppointmentDetails/AppointmentDetails";
import SelectBranch from "../../components/patientComponents/SelectBranch/SelectBranch";
import SelectDoctor from "../../components/patientComponents/SelectDoctor/SelectDoctor";
import SelectDateTime from "../../components/patientComponents/SelectDateTime/SelectDateTime";
import Confirmation from "../../components/patientComponents/Confirmation/Confirmation";
import CancelAppointmentPopUp from "../../components/patientComponents/CancelAppointmentPopUp/CancelAppointmentPopUp";
import CancelledAppointmentNotice from "../../components/patientComponents/CancelledAppointmentNotice/CancelledAppointmentNotice";

function EditAppointment() {
  const location = useLocation();

  const [dateId, setDateId] = useState();
  const { appID, userID, step } = useParams();
  const [isUpdate, setUpdate] = useState(true);
  const [schedule, setSchedule] = useState([]);
  const [appData, setAppData] = useState();
  const [created, setCreated] = useState(false);
  const [edit, setEdit] = useState(false);
  const [currentStep, setCurrentStep] = useState();
  const [doctorId, setDoctorId] = useState(null);
  const [prevDocId, setPrevDocId] = useState();
  const [prevDateId, setPrevDateId] = useState();
  const [prevTime, setPrevTime] = useState();
  const [consultTypeId, setConsultTypeId] = useState();
  const [branchId, setBranchId] = useState();
  const [latestAppId, setLatestAppId] = useState();
  const [cancelAppointment, setCancelAppointment] = useState(false);
  const [isCancelConfirmed, setIsCancelConfirmed] = useState(false);
  const [prevBranchId, setPrevBranchId] = useState();
  const [prevConsultTypeId, setPrevConsultTypeId] = useState();

  useEffect(() => {
    if (location.state?.reload) {
      setCurrentStep("2");
    }
  }, [location.state?.reload]);
  async function updateAppointment() {
    if (!userID || !appID) return;

    // local vars
    const currentDoctorId = doctorId || prevDocId;
    const currentPrevDocId = prevDocId;
    const currentPrevTime = prevTime;
    const currentPrevDateId = prevDateId;

    if (currentPrevTime !== schedule[7]) {
      await update(
        ref(
          db,
          `consultationType/${consultTypeId}/branches/${branchId}/doctors/${doctorId}/dates/${dateId}`
        ),
        {
          [schedule[7]]: false,
        }
      );
      await update(
        ref(
          db,
          `consultationType/${prevConsultTypeId}/branches/${prevBranchId}/doctors/${prevDocId}/dates/${currentPrevDateId}`
        ),
        {
          [currentPrevTime]: true,
        }
      );
      console.log("Time slot updated");
    }

    const date = schedule?.[6];
    const formattedDate = date?.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });

    const doctorData = {
      doctorName: schedule[3],
      speciality: schedule[4],
      dateTime: schedule[5],
    };
    if (currentDoctorId) doctorData.doctorId = currentDoctorId;

    const appointment = {
      consultationType: schedule[0],
      consultTypeId: consultTypeId,
      clinic: {
        branch: schedule[1],
        location: schedule[2],
        branchId: branchId,
      },
      doctor: doctorData,
      dateId,
      date: formattedDate,
      time: schedule[7],
      status: "pending",
      createdAt: Date.now(),
    };

    try {
      await update(
        ref(db, `users/${userID}/appointment/${appID}`),
        appointment
      );

      setPrevTime(schedule[7]);
      setPrevDocId(currentDoctorId);
      setPrevDateId(dateId);
      setDoctorId(currentDoctorId);
      setCreated(true);
    } catch (err) {
      console.error("Error updating appointment:", err);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function getAppointment(userID, appID) {
    try {
      const appointmentRef = ref(db, `users/${userID}/appointment/${appID}`);
      const snapshot = await get(appointmentRef);

      if (snapshot.exists()) {
        const data = snapshot.val();
        setAppData(snapshot.val());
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
    getAppointment(userID, appID);
  }, [userID, appID]);

  useEffect(() => {
    if (appData) {
      let time = appData?.time;
      let docId = appData?.doctor?.doctorId;
      let dateId = appData?.dateId;

      setPrevTime(time);
      setPrevDocId(docId);
      setPrevDateId(dateId);
    }
    if (step === "2" && appData) {
      setCurrentStep(step);
      const consultType = appData.consultationType;
      let cId = appData.consultTypeId;
      setConsultTypeId(cId);
      setSchedule([consultType]);
    }
    if (step === "3" && appData) {
      setCurrentStep(step);
      let consultType = appData?.consultationType;
      let branch = appData?.clinic?.branch;
      let location = appData?.clinic?.location;
      let cId = appData.consultTypeId;
      let bId = appData.clinic.branchId;
      setConsultTypeId(cId);
      setBranchId(bId);
      setSchedule([consultType, branch, location]);
    }
    if (step === "4" && appData) {
      setCurrentStep(step);
      let cId = appData.consultTypeId;
      let bId = appData.clinic.branchId;
      let docId = appData.doctor.doctorId;
      let consultType = appData?.consultationType;
      let branch = appData?.clinic?.branch;
      let location = appData?.clinic?.location;
      let dateTime = appData?.doctor?.dateTime;
      let docName = appData?.doctor?.doctorName;
      let speciality = appData?.doctor?.speciality;
      setSchedule([
        consultType,
        branch,
        location,
        docName,
        speciality,
        dateTime,
      ]);
      setConsultTypeId(cId);
      setBranchId(bId);
      setDoctorId(docId);
    }
    setPrevBranchId(appData?.clinic?.branchId);
    setPrevConsultTypeId(appData?.consultTypeId);
    setPrevDateId(appData?.dateId);
    setPrevDocId(appData?.doctor?.doctorId);
  }, [appData, step]);
  function goBackToDetails() {
    setCurrentStep("6");
    setSchedule([
      appData.consultationType,
      appData.clinic.branch,
      appData.clinic.location,
      appData.doctor.doctorName,
      appData.doctor.speciality,
      appData.doctor.dateTime,
      new Date(appData.date),
      appData.time,
    ]);
    setEdit(true);
  }
  function prevSchedule() {
    console.log(new Date(appData.date));
    let date = new Date(appData.date);
    let time = appData.time;
    let dateId = appData.dateId;
    setSchedule((prev) => [...prev, date]);
    setSchedule((prev) => [...prev, time]);
    setDateId(dateId);
  }
  async function setAppointmentCancel() {
    const uid = auth.currentUser?.uid;
    await update(ref(db, `users/${uid}/appointment/${latestAppId}`), {
      status: "cancelled",
    });
    setIsCancelConfirmed(true);
    setCancelAppointment(false);
    window.scrollTo(0, 0);
  }
  return (
    <>
      <div className="min-h-screen w-full px-2.5 md:px-4 xl:px-10 xl:pb-10">
        {currentStep === "2" && (
          <>
            {schedule?.[0] && !schedule?.[1] && !created && (
              <SelectBranch
                setSched={setSchedule}
                sched={schedule}
                update={isUpdate}
                goBackToDetails={goBackToDetails}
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
                  createAppointment={updateAppointment}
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
                createAppointment={updateAppointment}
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
          </>
        )}
        {currentStep === "3" && (
          <>
            {schedule?.[0] && !schedule?.[1] && !created && (
              <SelectBranch
                setSched={setSchedule}
                sched={schedule}
                update={isUpdate}
                goBackToDetails={goBackToDetails}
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
                  createAppointment={updateAppointment}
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
                createAppointment={updateAppointment}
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
          </>
        )}
        {currentStep === "4" && (
          <>
            {schedule?.[0] && !schedule?.[1] && !created && (
              <SelectBranch
                setSched={setSchedule}
                sched={schedule}
                update={isUpdate}
                goBackToDetails={goBackToDetails}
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
                  createAppointment={updateAppointment}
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
                createAppointment={updateAppointment}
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
          </>
        )}
        {currentStep === "6" && (
          <>
            {edit == true && created == false && isCancelConfirmed == false && (
              <AppointmentDetails
                sched={schedule}
                setSchedule={setSchedule}
                createAppointment={updateAppointment}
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
          </>
        )}
      </div>
    </>
  );
}
export default EditAppointment;
