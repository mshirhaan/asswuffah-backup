import styles from "./AboutUsBanner.module.css";

const AboutUsBanner = () => {
  return (
    <div className={styles.aboutUsBannerContainer}>
      <div className={styles.banner}>
        <div className={styles.bannerText}>
          <h1>
            About
            <br />
            <span className="secondary">As-Swuffah</span>
          </h1>
          <p className="primary">
            Our endeavor is dedicated to spearheading innovative, contemporary,
            and pioneering Islamic studies within the modern landscape.
          </p>
        </div>
        <div className={styles.bannerImage}></div>
      </div>
    </div>
  );
};

export default AboutUsBanner;
