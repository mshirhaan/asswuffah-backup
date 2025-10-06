import styles from "./WhatWeDo.module.css";

const WhatWeDo = ({ icon, content }: any) => {
  return (
    <li className={styles.whatWeDoItem}>
      <img src={icon} className={styles.icon} /> <p>{content}</p>
    </li>
  );
};

export default WhatWeDo;
