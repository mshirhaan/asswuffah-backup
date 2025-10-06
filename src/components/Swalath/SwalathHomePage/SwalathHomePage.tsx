import styles from "./SwalathHomePage.module.css";
import madinahVideo from "../../../../public/images/MadinahVideo.mp4";
import { useEffect, useRef, useState } from "react";
import app from "../../../firebase";
import {
  getFirestore,
  collection,
  addDoc,
  getDoc,
  doc,
  updateDoc,
} from "firebase/firestore";
import { useAuth } from "../../../contexts/AuthContext";

const SwalathHomePage = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [count, setCount] = useState(0);
  const db = getFirestore(app);
  const { currentUser } = useAuth();

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.25;
    }

    if (currentUser?.uid) {
      const docRef = doc(db, "users", currentUser.uid);

      getDoc(docRef).then((doc) => {
        let swalathCount = doc.data()?.count;
        if (swalathCount) {
          setCount(swalathCount);
        }
      });
    }
  }, [currentUser?.uid]);

  async function handleSubmit() {
    try {
      const docRef = doc(db, "users", currentUser.uid);
      await updateDoc(docRef, {
        count: count,
      });
      console.log("Document written with ID: ", docRef.id);
    } catch (e) {
      console.error("Error adding document: ", e);
    }
  }

  return (
    <div className={styles.container}>
      <div className={styles.overlay}></div>
      <video ref={videoRef} src={madinahVideo} autoPlay loop muted></video>
      <button className={styles.submitBtn} onClick={handleSubmit}>
        Submit
      </button>
      <h1>
        With every Durood sent, blessings upon blessings are bestowed upon you.
      </h1>
      <h1 style={{ fontSize: "5rem" }}>{count}</h1>
      <button
        className={styles.countBtn}
        onClick={() => setCount((prevCount) => prevCount + 1)}
      >
        Count
      </button>
    </div>
  );
};

export default SwalathHomePage;
