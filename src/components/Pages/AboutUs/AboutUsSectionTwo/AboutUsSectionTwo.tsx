import { useRef } from "react";
import styles from "./AboutUsSectionTwo.module.css";
import useSlideInAnimation from "../../../../hooks/useSlideInAnimation";

const AboutUsSectionTwo = () => {
  const containerRef = useRef(null);
  const isVisible = useSlideInAnimation(containerRef);
  return (
    <div ref={containerRef} className={styles.aboutUsSectionTwoContainer}>
      <div className={styles.sectionCardContainer}>
        <div
          className={`${styles.sectionCardOne} ${
            isVisible ? "slideInFromLeft" : ""
          }`}
        >
          <h2>Mission</h2>
          <p>
            to establish an inclusive and spiritual haven. welcoming all
            individuals to embark upon a transformative journey along the sacred
            path of knowledge and enlightenment.
          </p>
        </div>
        <div className={styles.sectionCardTwo}></div>
        <div
          className={`${styles.sectionCardThree} ${
            isVisible ? "slideInFromRight" : ""
          }`}
        >
          <h2>Vision</h2>
          <p>
            to naturally cultivate a vibrant Muslim populace while establishing
            a milieu that fosters the holistic welfare of our community in terms
            of spirituality, mental acuity, and physical vitality.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutUsSectionTwo;
