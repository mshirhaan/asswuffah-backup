import { useState } from "react";
import styles from "./Accordian.module.css";

import { FaPlus, FaTimes } from "react-icons/fa";

interface AccordionProps {
  titles: string[];
  content: React.ReactNode[];
}

const Accordion: React.FC<AccordionProps> = ({ titles, content }) => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    if (expandedIndex === index) {
      setExpandedIndex(null);
    } else {
      setExpandedIndex(index);
    }
  };

  return (
    <div className={styles.accordion}>
      {titles.map((title, index) => (
        <div
          key={index}
          className={`${styles["accordion-item"]} ${
            expandedIndex === index ? styles.expanded : ""
          }`}
          onClick={() => toggleAccordion(index)}
        >
          <div className={styles["accordion-title"]}>
            {title} {expandedIndex === index ? <FaTimes /> : <FaPlus />}
          </div>
          {expandedIndex === index && (
            <div className={styles["accordion-content"]}>{content[index]}</div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Accordion;
