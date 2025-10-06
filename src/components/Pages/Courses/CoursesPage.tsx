import CourseCard from "../../Courses/CourseCard/CourseCard";
import CustomSlider from "../../Events/Slider/CustomSlider";
import styles from "./CoursesPage.module.css";

const CoursesPage = () => {
  const courseList = [
    {
      title: "Nurture",
      content: "A modern system of Islamic Madrasa for children",
      imageName: "nurture.jpeg",
      link: "nurture",
    },
    {
      title: "Bloom",
      content: "2 years Diploma course for girls",
      imageName: "bloom.jpeg",
      link: "bloom",
    },
    {
      title: "Sparkle",
      content: "3 years Shareeath course for girls",
      imageName: "sparkle.jpeg",
      link: "sparkle",
    },
    {
      title: "Thrive",
      content: "Advanced Islamic Learning for boys",
      imageName: "thrive.jpeg",
      link: "thrive",
    },
    {
      title: "Empowher",
      content: "Weekend Diploma course for women",
      imageName: "empowher.jpeg",
      link: "empowher",
    },
    {
      title: "Navigate",
      content: "Daily Islamic knowledge for youngsters",
      imageName: "navigate.jpeg",
      link: "navigate",
    },
  ];
  return (
    <div className={`${styles.coursesContainer} `}>
      <div className={styles.banner}>
        <div className={styles.textHighlight}>
          <div className={styles.heroText}>
            <h1>
              EMBARK ON YOUR{" "}
              <span className={styles.secondaryColor}>LEARNING</span> JOURNEY!
            </h1>
          </div>
          <div className={styles.featureTextContainer}>
            <div className={styles.featureText}>
              <span className={styles.secondaryColor}>300+</span> STUDENTS
            </div>
            <div className={styles.featureText}>
              <span className={styles.secondaryColor}>15+</span> TEACHERS
            </div>
          </div>
        </div>
        <div className={styles.imageContainer}></div>
      </div>

      <div className={styles.pickACourseSection}>
        <h2>PICK A COURSE TODAY!</h2>
        <CustomSlider>
          {courseList.map((course) => {
            return <CourseCard course={course} />;
          })}
        </CustomSlider>
      </div>
    </div>
  );
};

export default CoursesPage;
