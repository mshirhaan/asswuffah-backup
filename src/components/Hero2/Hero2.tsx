import styles from "./Hero.module.css"; // Import the module CSS file
import heroVideo from "../../../public/images/hero-video.mp4";

const Hero2 = () => {
  return (
    <div className={styles.hero2}>
      <video autoPlay muted loop className={styles.videoBackground}>
        <source src={heroVideo} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div className={styles.overlay}></div>
      <div className={styles.content}>
        <h1 className={`${styles.primary} ${styles.title}`}>
          IMPARTING <br /> KNOWLEDGE, <br />
          <span className="secondary">
            ILLUMINATING <br />
            HEARTS
          </span>
        </h1>
      </div>
    </div>
  );
};

export default Hero2;
