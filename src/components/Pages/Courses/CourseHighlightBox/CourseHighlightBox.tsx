import styles from "./CourseHighlightBox.module.css";

const CourseHighlightBox = ({ className, content }: any) => {
  return (
    <div className={`${styles.container} ${className}`}>
      <div className={styles.text}>
        <h2>{content}</h2>
      </div>
    </div>
  );
};

export default CourseHighlightBox;
