import styles from "./SocialMedia.module.css";
import { FaFacebook, FaYoutube, FaInstagram } from "react-icons/fa";

const SocialMedia = ({ title, content }: any) => {
  return (
    <div className={styles.socialMedia}>
      <h2>{title}</h2>
      <div className={styles.icons}>
        {/* <a href="https://www.youtube.com/@as-swuffahfoundation8817"> */}
          <FaFacebook />
        {/* </a> */}
        <a href="https://www.youtube.com/@as-swuffahfoundation8817">
          <FaYoutube />
        </a>
        <a href="https://www.instagram.com/as.swuffah_foundation">
          <FaInstagram />
        </a>
      </div>
    </div>
  );
};

export default SocialMedia;
