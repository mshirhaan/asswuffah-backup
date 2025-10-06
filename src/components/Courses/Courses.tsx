import { useRef } from "react";
import styles from "./Courses.module.css";
import useSlideInAnimation from "../../hooks/useSlideInAnimation";
import CustomSlider from "../Events/Slider/CustomSlider";
import CourseCard from "./CourseCard/CourseCard";

const Courses = () => {
  const containerRef = useRef(null);
  const isVisible = useSlideInAnimation(containerRef);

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
      <div ref={containerRef} className={isVisible ? "" : ""}>
        <h2>OUR COURSES</h2>
        <p>
          As-Swuffah Foundation fosters an environment of intellectual
          exploration and spiritual growth, inviting seekers to immerse
          themselves in the richness of Islamic teachings, and thereby,
          nurturing a deeper connection with the divine and a broader
          appreciation of the world's spiritual heritage.
        </p>
      </div>

      <CustomSlider>
        {courseList.map((course) => {
          return <CourseCard course={course} />;
        })}
      </CustomSlider>
    </div>
  );
};

export default Courses;
