import { BrowserRouter, Route, Routes, useLocation } from "react-router";
import { Navigate } from "react-router";
import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase-config";
import SignUp from "./pages/Signup/Signup";
import Home from "./pages/Home/Home";
import Login from "./pages/LogIn/Login";
import Footer from "./components/common/Footer";
import AboutUs from "./pages/AboutUs/AboutUs";
import Booking from "./pages/Booking/Booking";
import NavigationBar from "./components/common/NavigationBar";
import AccountSetting from "./pages/AccountSetting/AccountSetting";
import ForgotPassword from "./pages/LogIn/ForgotPassword";
import EditAppointment from "./pages/EditAppointment/EditAppointment";

function AppContent() {
  const [user, setUser] = useState(null);
  const location = useLocation();
  const [loading, setLoading] = useState(true);
  const noFooterAndNavigationRoutes = ["/login", "/signup", "/forgotpassword"];

  const showFooterAndNavigationRoutes = !noFooterAndNavigationRoutes.includes(
    location.pathname
  );

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  if (loading) {
    return <p>Loading...</p>; // Or show a spinner component
  }
  return (
    <>
      {showFooterAndNavigationRoutes && <NavigationBar currentUser={user} />}
      <Routes>
        {/*Accessible Anywhere */}
        <Route path="/AboutUs" element={<AboutUs />} />
        {!user ? (
          <>
            {/*PUBLIC ROUTES */}
            <Route path="/" element={<Home currentUser={user} />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/forgotpassword" element={<ForgotPassword />} />
            <Route path="*" element={<Navigate to="/" />} />
          </>
        ) : (
          <>
            {/*PRIVATE ROUTES */}

            <Route path="/" element={<Home currentUser={user} />} />
            <Route path="/Booking" element={<Booking />} />
            <Route path="/AccountSetting" element={<AccountSetting />} />
            <Route
              path="/Booking/:appID/:userID/:step"
              element={<EditAppointment />}
            />
            <Route path="*" element={<Navigate to="/" />} />
          </>
        )}
      </Routes>
      {showFooterAndNavigationRoutes && <Footer />}
    </>
  );
}
function App() {
  return (
    <>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </>
  );
}

export default App;
