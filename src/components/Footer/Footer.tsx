import NavLink from "./NavLink";
import styles from "./Footer.module.css";
import SocialContact from "./SocialContact/SocialContact";
import SocialMedia from "./SocialMedia/SocialMedia";
import { useState } from "react";

const Footer = () => {
  const handleMapClick = () => {
    // Replace with the latitude and longitude of your desired location
    const latitude = "12.851828307588114";
    const longitude = "74.85221247425135";

    const googleMapsUrl = `https://www.google.com/maps/place/${latitude},${longitude}`;
    const directUrl = `https://www.google.com/maps/place/As-Swuffah+foundation+Office/@12.8518126,74.8493479,17z/data=!3m1!4b1!4m12!1m5!3m4!2zMTLCsDUxJzA2LjYiTiA3NMKwNTEnMDguMCJF!8m2!3d12.8518333!4d74.8522222!3m5!1s0x3ba35ba3f1b2dc03:0xd17ae53bfd94a12e!8m2!3d12.8518074!4d74.8519228!16s%2Fg%2F11g2p5wwj_?entry=ttu`;

    window.open(directUrl, "_blank");
  };

  const [showTooltip, setShowTooltip] = useState(false);

  const handleMouseEnter = () => {
    setShowTooltip(true);
  };

  const handleMouseLeave = () => {
    setShowTooltip(false);
  };

  const navLinks = [
    { title: "Course Catalog", link: "" },
    { title: "Live Events", link: "" },
    { title: "Podcasts", link: "" },
    { title: "Ask a question", link: "" },
    { title: "Privacy Policy", link: "" },
  ];
  return (
    <div className={styles.footer}>
      <div className={styles.footerGrid}>
        <div className={styles.footerAddress}>
          <div className={styles.logo}></div>
          <div
            className={styles.address}
            onClick={handleMapClick}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <span
              className={`${styles.tooltip} ${!showTooltip ? styles.hide : ""}`}
            >
              Open on Google Maps
            </span>
            As-Swuffah Foundation & Darusswuffah Basement level, HH Diamond
            city, Jeppu, Mangalore, 575001
          </div>
        </div>
        <div className={styles.newsLetterSubscribe}>
          <h4 className={styles.heading}>
            Get free course updates and newsletters
            <br />
            in your inbox
          </h4>
          <div className={styles.email}>
            <input
              className={styles.email}
              placeholder="email address*"
              type="email"
            />
            <button className={styles.btn}>SUBSCRIBE</button>
          </div>
        </div>
        <div className={styles.socialLinks}>
          <p>LINKS</p>
          <nav>
            <ul className={styles.list}>
              {navLinks.map((navLink) => (
                <NavLink
                  key={navLink.title}
                  title={navLink.title}
                  link={navLink.link}
                  className={styles.navLink}
                />
              ))}
            </ul>
          </nav>
        </div>
      </div>
      <div className={styles.socialContact}>
        <SocialContact title="Phone" content="+91 74113 84313" type="phone" />
        <SocialContact
          title="Email"
          content="asswuffah@gmail.com"
          type="email"
        />
        <SocialMedia title="Connect with us" />
      </div>
    </div>
  );
};

export default Footer;
