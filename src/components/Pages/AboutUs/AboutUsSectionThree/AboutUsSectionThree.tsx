import styles from "./AboutUsSectionThree.module.css";
import WhatWeDo from "./WhatWeDo/WhatWeDo";

import bookImg from "../../../../../public/images/icon-book.png";
import tasbeehImg from "../../../../../public/images/icon-tasbeeh.png";
import trainingImg from "../../../../../public/images/icon-training.png";
import internationalImg from "../../../../../public/images/icon-international.png";
import awarenessImg from "../../../../../public/images/icon-awareness.png";
import knowledgeImg from "../../../../../public/images/icon-knowledge.png";
import { useRef } from "react";
import useSlideInAnimation from "../../../../hooks/useSlideInAnimation";
import CustomSlider from "../../../Events/Slider/CustomSlider";

const AboutUsSectionThree = () => {
  const containerRef = useRef(null);
  const isVisible = useSlideInAnimation(containerRef);
  const whatWeDos = [
    {
      id: 1,
      content:
        "Enhance Islamic knowledge through daily, weekly & monthly classes. Impart special classes to ladies.",
      icon: bookImg,
    },
    {
      id: 2,
      content: "Groom students through As-swuffah knowledge academy.",
      icon: knowledgeImg,
    },
    {
      id: 3,
      content:
        "Conduct lectures by international and renowned scholars. Motivate through online and personality development sessions.",
      icon: internationalImg,
    },
    {
      id: 4,
      content: "Create social awareness in the society.",
      icon: awarenessImg,
    },
    {
      id: 5,
      content: "Train children through our annual tharbiyah summer camp.",
      icon: trainingImg,
    },
    {
      id: 6,
      content: "Spiritual retreat through monthly dhikr gathering.",
      icon: tasbeehImg,
    },
  ];

  return (
    <div ref={containerRef} className={styles.aboutUsSectionThreeContainer}>
      <h1>What we do</h1>
      <div className={styles.aboutUsSectionThreeFlexContainer}>
        <div
          className={`${styles.aboutUsSectionThreeContainerLeft} ${
            isVisible ? "slideInFromLeft" : ""
          }`}
        >
          <ul className={styles.whatWeDoContainerMobile}>
            <CustomSlider slidesPerPage={1}>
              {whatWeDos.map((item) => (
                <WhatWeDo content={item.content} icon={item.icon} />
              ))}
            </CustomSlider>
          </ul>
          <ul className={styles.whatWeDoContainerDesktop}>
              {whatWeDos.map((item) => (
                <WhatWeDo content={item.content} icon={item.icon} />
              ))}
          </ul>
        </div>
        <div className={styles.aboutUsSectionThreeContainerBg}></div>
      </div>
    </div>
  );
};

export default AboutUsSectionThree;
