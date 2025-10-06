import { FaQuoteRight } from "react-icons/fa";
import styles from "./LeadershipSection.module.css";

const LeadershipSection = () => {
  return (
    <div className={styles.leadershipSectionContainer}>
      <h1>Our Leadership</h1>
      <div className={styles.leadershipCardContainer}>
        <div className={styles.leadershipCardLeft}></div>
        <div className={styles.leadershipCardRight}>
          <FaQuoteRight
            className={styles.quoteIcon}
            style={{ paddingLeft: "80%", fontSize: "4rem" }}
          />
          <p>
            Islam religion emphasizes on knowledge and education. Root cause to
            most of the issues is due to lack of knowledge. At AS-SWUFFAH
            foundation, our activities are aimed to bring in overall islamic
            awareness in the society.
          </p>

          <div className={styles.leadershipDetails}>
            <span className={styles.leadershipName}>
              Imam Muhammad Rasheed Sa'adi
            </span>
            <span className={styles.leadershipTitle}>
              Chairman, As-swuffah foundation
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeadershipSection;
