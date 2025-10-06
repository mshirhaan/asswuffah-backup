import styles from "./AboutUs.module.css";
import AboutUsSectionOne from "./AboutUsSectionOne/AboutUsSectionOne";
import AboutUsSectionThree from "./AboutUsSectionThree/AboutUsSectionThree";
import AboutUsSectionTwo from "./AboutUsSectionTwo/AboutUsSectionTwo";
import AboutUsBanner from "./Banner/AboutUsBanner";
import LeadershipSection from "./LeadershipSection/LeadershipSection";

const AboutUs = () => {
  return (
    <div className={styles.aboutUsContainer}>
      <AboutUsBanner />
      <AboutUsSectionOne />
      <AboutUsSectionTwo />
      <AboutUsSectionThree />
      <LeadershipSection />
    </div>
  );
};

export default AboutUs;
