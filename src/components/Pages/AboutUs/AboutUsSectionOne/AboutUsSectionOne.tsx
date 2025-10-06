import HeartAnimation from "../../../Layout/HeartAnimation/HeartAnimation";
import styles from "./AboutUsSectionOne.module.css";
import { FaPlay } from "react-icons/fa";

const AboutUsSectionOne = () => {
  return (
    <div className={styles.aboutUsSectionOneContainer}>
      <h1>
        What is <span className="secondary">As-Swuffah?</span>
      </h1>
      <p>
        The concept AS-SWUFFAH emerged during <br />{" "}
        <HeartAnimation>
          Prophet Muhammad's
          <span className="arabic"> (صَلَّى اللّٰهُ عَلَيْهِ وَسَلَّم) </span>
        </HeartAnimation>
        era which translates to <br /> 'The Shade' referred to an area in the
        rare side of Masjid al Nabawi. Migrants to Madinah were provided shelter
        and were entrusted in learning Quran & Sunnah and were called as'haba al
        swuffah translates to swuffah fraternity
      </p>
      <p>
        The name AS-SWUFFAH foundation Mangalore termed with above reference
        initiated it's trail in 2013 with imparting knowledge as it's primary
        agenda. Comprising mainly students and graduates, We have been
        instrumental in carving a balanced equation of islamic awareness amidst
        rapidly developing costal city of Mangalore. Abiding on the principle
        "Start small think big" We are set to be an epitome with knowledge based
        overall change.
      </p>
      <button className={styles.btn}>
        <FaPlay />
        &nbsp; Watch the film
      </button>
    </div>
  );
};

export default AboutUsSectionOne;
