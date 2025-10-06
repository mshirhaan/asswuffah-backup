import { useLayoutEffect, useState } from "react";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Backdrop from "./components/Layout/Backdrop/Backdrop";
import Youtube from "./components/Youtube/Youtube";
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
import Home from "./components/Home/Home";
import SwalathHomePage from "./components/Swalath/SwalathHomePage/SwalathHomePage";
import ContactUs from "./components/Pages/ContactUs/ContactUs.js";
import AboutUs from "./components/Pages/AboutUs/AboutUs";
import Login from "./components/Pages/Auth/Login/Login";
import Course from "./components/Pages/Courses/Course/Course";
import PageNotFound from "./components/Pages/PageNotFound/PageNotFound";
import Signup from "./components/Pages/Auth/Signup/Signup";
import Courses from "./components/Courses/Courses";
import CoursesPage from "./components/Pages/Courses/CoursesPage";
import BaithContainer from "./components/Library/Baith/BaithContainer/BaithContainer";
import AshraqaBaith from "./components/Library/AshraqaBaith";
import DigitalLibrary from "./components/Pages/DigitalLibrary/DigitalLibrary";
import AlamSwalath from "./components/Library/AlamSwalath";

const ScrollToTop = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [location, navigate]);

  return null;
};

function App() {
  const [showBackdrop, setShowBackdrop] = useState(false);
  const location = useLocation();

  const showBackDropHandler = (show: any) => {
    setShowBackdrop(show);
  };

  const showHeaderFooter = location.pathname !== "/swalath";

  return (
    <>
      <ScrollToTop />
      {showHeaderFooter && (
        <Header
          showBackdrop={showBackdrop}
          setShowBackdrop={showBackDropHandler}
        />
      )}
      {showBackdrop ? <Backdrop setShowBackdrop={showBackDropHandler} /> : null}
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="about-us" element={<AboutUs />}></Route>
        <Route path="signup" element={<Signup />}></Route>
        <Route path="login" element={<Login />}></Route>
        <Route path="watch" element={<Youtube />}></Route>
        <Route path="swalath" element={<SwalathHomePage />}></Route>
        <Route path="contact-us" element={<ContactUs />}></Route>
        <Route path="courses" element={<CoursesPage />}></Route>
        <Route path="digital-library" element={<DigitalLibrary />}></Route>
        <Route path="ashraqa-baith" element={<AshraqaBaith />}></Route>
        <Route path="alam-swalath" element={<AlamSwalath />}></Route>
        <Route path="courses" element={<Course />}>
          <Route path=":courseName" element={<Course />} />
        </Route>
        <Route path="*" element={<PageNotFound />}></Route>
      </Routes>

      {showHeaderFooter && <Footer />}
    </>
  );
}

export default App;
