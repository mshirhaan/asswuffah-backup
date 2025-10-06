import { useLayoutEffect, useState } from "react";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Backdrop from "./components/Layout/Backdrop/Backdrop";
import { useLocation, useNavigate } from "react-router-dom";

import "firebase/auth";
import {
  getFirestore,
  collection,
  addDoc,
  getDoc,
  doc,
} from "firebase/firestore";
import { useAuth } from "./contexts/AuthContext";
import app from "./firebase";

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
  const { currentUser } = useAuth();
  const db = getFirestore(app);
  const userDocRef = doc(db, "users", currentUser.uid);
  const [count, setCount] = useState(0);

  const showBackDropHandler = (show: any) => {
    setShowBackdrop(show);
  };

  const showFooter = location.pathname !== "/swalath";

  async function handleInc() {
    try {
      const docRef = await addDoc(collection(db, "users"), {
        userId: currentUser.uid,
        count: 1,
      });
      console.log("Document written with ID: ", docRef.id);
    } catch (e) {
      console.error("Error adding document: ", e);
    }
  }

  async function getCountFromServer() {
    try {
      const userDocSnapshot = await getDoc(userDocRef);
      if (userDocSnapshot.exists()) {
        const userData = userDocSnapshot.data();
        console.log("User Data:", userData);
      } else {
        console.log("User document not found");
      }
    } catch (error) {
      console.error("Error fetching user document:", error);
    }
  }
  getCountFromServer();

  return (
    <>
      <ScrollToTop />
      {showFooter && (
        <Header
          showBackdrop={showBackdrop}
          setShowBackdrop={showBackDropHandler}
        />
      )}
      {showBackdrop ? <Backdrop setShowBackdrop={showBackDropHandler} /> : null}
      <div style={{ paddingTop: "200px" }}>
        <button onClick={handleInc}>Count</button>
      </div>
      {showFooter && <Footer />}
    </>
  );
}

export default App;
