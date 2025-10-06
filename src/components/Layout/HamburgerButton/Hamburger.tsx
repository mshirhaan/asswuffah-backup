import { useLocation } from "react-router-dom";
import styles from "./Hamburger.module.css";

const Hamburger = ({ showBackdrop, setShowBackdrop }: any) => {
  const location = useLocation();
  const toggleHandler = () => {
    setShowBackdrop(!showBackdrop);
  };
  return (
    <div className={styles.hamburger}>
      <button onClick={toggleHandler} className={styles.toggleButton}>
        <span
          className={`${styles.toggleButtonBar} ${
            showBackdrop ? styles.leftCrossBar : ""
          } ${location.pathname != "/" ? styles.toggleButtonBarDark : ""}`}
        ></span>
        <span
          className={`${styles.toggleButtonBar} ${
            showBackdrop ? styles.hide : ""
          } ${location.pathname != "/" ? styles.toggleButtonBarDark : ""}`}
        ></span>
        <span
          className={`${styles.toggleButtonBar} ${
            showBackdrop ? styles.rightCrossBar : ""
          } ${location.pathname != "/" ? styles.toggleButtonBarDark : ""}`}
        ></span>
      </button>
    </div>
  );
};

export default Hamburger;
