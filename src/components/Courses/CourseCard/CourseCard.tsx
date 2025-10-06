import { Link } from "react-router-dom";
import styles from "./CourseCard.module.css";

const CourseCard = ({ course }: any) => {
  const imagePath = "/images/";

  return (
    <div key={course.title} className={styles.slide}>
      <div
        className={styles.imageContainer}
        style={{
          backgroundImage: `url(${imagePath + course.imageName})`,
        }}
      ></div>
      <h3>{course.title}</h3>
      <p>{course.content}</p>
      <Link className={styles.btn} to={"/courses/" + course.link}>
        Learn More
      </Link>
    </div>
  );
};

export default CourseCard;
