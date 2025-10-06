import { useRef } from "react";
import styles from "./Library.module.css";
import useSlideInAnimation from "../../hooks/useSlideInAnimation";
import { Link } from "react-router-dom";

const Library = () => {
  const containerRef = useRef(null);
  const isVisible = useSlideInAnimation(containerRef);

  return (
    <div className={`${styles.library} `}>
      <div
        ref={containerRef}
        className={` ${isVisible ? "slideInFromBottom" : ""}`}
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div className={styles.leftSection}>
          <h2>Digital Library</h2>
          <p>
            Explore a vast library of E-Books written by esteemed scholars of
            Ahlus Sunnah wal Jama'ah, where you can seamlessly read them
            directly on the website.
          </p>
          <Link to="digital-library">
            <button className="btn-primary">Explore Library</button>
          </Link>
        </div>
        <div className={styles.rightSection}>
          <div className={styles.imageContainer}> </div>
        </div>
      </div>
    </div>
  );
};

export default Library;
