import CourseHighlightBox from "../CourseHighlightBox/CourseHighlightBox";
import styles from "./Course.module.css";
import nurtureStudentCartoon from "../../../../../public/images/nurture-student-cartoon.png";
import bloomStudentCartoon from "../../../../../public/images/Bloom Icons/bloom-student-cartoon.svg";
import empowherStudentCartoon from "../../../../../public/images/empowher-student-cartoon.svg";
import sparkleStudentCartoon from "../../../../../public/images/sparkle-cartoon-cartoon.svg";
import thriveStudentCartoon from "../../../../../public/images/thrive-student-cartoon.svg";

import { useLocation } from "react-router-dom";
import nurtureImg1 from "../../../../../public/images/Nurture Icons/1.svg";
import nurtureImg2 from "../../../../../public/images/Nurture Icons/2.svg";
import nurtureImg3 from "../../../../../public/images/Nurture Icons/3.svg";
import nurtureImg4 from "../../../../../public/images/Nurture Icons/4.svg";
import nurtureImg5 from "../../../../../public/images/Nurture Icons/5.svg";
import nurtureImg6 from "../../../../../public/images/Nurture Icons/6.svg";
import nurtureImg7 from "../../../../../public/images/Nurture Icons/7.svg";
import nurtureImg8 from "../../../../../public/images/Nurture Icons/8.svg";
import nurtureImg9 from "../../../../../public/images/Nurture Icons/9.svg";
import nurtureImg10 from "../../../../../public/images/Nurture Icons/10.svg";
import nurtureImg11 from "../../../../../public/images/Nurture Icons/11.svg";
import nurtureImg12 from "../../../../../public/images/Nurture Icons/12.svg";

import bloomImg1 from "../../../../../public/images/Bloom Icons/1.svg";
import bloomImg2 from "../../../../../public/images/Bloom Icons/2.svg";
import bloomImg3 from "../../../../../public/images/Bloom Icons/3.svg";
import bloomImg4 from "../../../../../public/images/Bloom Icons/4.svg";
import bloomImg5 from "../../../../../public/images/Bloom Icons/5.svg";
import bloomImg6 from "../../../../../public/images/Bloom Icons/6.svg";
import bloomImg7 from "../../../../../public/images/Bloom Icons/7.svg";
import bloomImg8 from "../../../../../public/images/Bloom Icons/8.svg";
import bloomImg9 from "../../../../../public/images/Bloom Icons/9.svg";
import bloomImg10 from "../../../../../public/images/Bloom Icons/10.svg";
import bloomImg11 from "../../../../../public/images/Bloom Icons/11.svg";

import cornerImg1 from "../../../../../public/images/courses-corner-1.svg";
import cornerImg2 from "../../../../../public/images/courses-corner-2.svg";
import PageNotFound from "../../PageNotFound/PageNotFound";
import Accordion from "../Accordian/Accordian";

interface CourseDetails {
  iconImg: any;
  title: string;
}

interface ICourse {
  title: string;
  overview: string;
  highlights: string[];
  details: CourseDetails[];
  subjectEmphasis: CourseDetails[];
  mainIcon: any;
}

const CourseIcon = ({ icon, title }: any) => {
  return (
    <div className={styles.iconContainer}>
      <img src={icon} />
      <h2>{title}</h2>
    </div>
  );
};

const Course = () => {
  const courseName = useLocation().pathname.split("/courses/")[1];

  const courses: Record<string, ICourse> = {
    nurture: {
      title: "NURTURE",
      overview:
        "This course is an innovative initiative in the realm of Islamic education, a pioneering learning forum designed exclusively for children. It serves as a holistic nurturing course not only religious knowledge but also the overall growth of each child emphasizing personality development. It aspires to mold the future generation into well-rounded individuals poised for success in all facets of life.",
      highlights: [
        "kg-8th grade",
        "Digital learning",
        "Modern teaching",
        "DUAL BATCH",
      ],
      mainIcon: nurtureStudentCartoon,
      details: [
        { iconImg: nurtureImg1, title: "Well qualified faculties" },
        { iconImg: nurtureImg2, title: "Classes kg-8th standard" },
        { iconImg: nurtureImg3, title: "Digital learning" },
        { iconImg: nurtureImg4, title: "Modern Approach" },
        { iconImg: nurtureImg5, title: "Annual fee -7000/- rupees*" },
        {
          iconImg: nurtureImg6,
          title: "Morning & evening batches for convenience",
        },
        {
          iconImg: nurtureImg7,
          title: "Holistic growth & Personality development",
        },
        { iconImg: nurtureImg8, title: "Practical teaching methods" },
      ],
      subjectEmphasis: [
        { iconImg: nurtureImg9, title: "Tajweed" },
        { iconImg: nurtureImg10, title: "Practical Namaz" },
        { iconImg: nurtureImg11, title: "Daily Adhkar" },
        { iconImg: nurtureImg12, title: "Behavioral training" },
      ],
    },

    bloom: {
      mainIcon: bloomStudentCartoon,
      title: "BLOOM",
      overview:
        "This meticulously structured two-year diploma course in Islamic Shariah tailored for young women features a curriculum that places paramount importance on hands-on learning experiences. It focuses on advanced learning of the Quran and Hadith.",
      highlights: [
        "for girls",
        "Digital learning",
        "2 year diploma",
        "evening BATCH",
      ],
      details: [
        { iconImg: bloomImg1, title: "Well qualified faculties" },
        { iconImg: bloomImg2, title: "Detailed explanations" },
        { iconImg: bloomImg3, title: "Digital learning" },
        { iconImg: bloomImg4, title: "Practical teaching methods" },
      ],
      subjectEmphasis: [
        { iconImg: bloomImg5, title: "Tafsir" },
        { iconImg: bloomImg6, title: "Quran" },
        { iconImg: bloomImg7, title: "Hadith" },
        { iconImg: bloomImg8, title: "Tajweed" },
        { iconImg: bloomImg9, title: "Islamic history" },
        { iconImg: bloomImg10, title: "Islamic jurisprudence" },
        { iconImg: bloomImg11, title: "Practical Training" },
      ],
    },

    sparkle: {
      mainIcon: sparkleStudentCartoon,
      title: "SPARKLE",
      overview:
        "This meticulously structured three-year course in Islamic Shariah tailored for women is a detailed study enabling students to accumulate deep knowledge of Islam and equip them to train and educate others.",
      highlights: [
        "for women",
        "Digital learning",
        "3 years program",
        "morning BATCH",
      ],
      details: [
        { iconImg: bloomImg1, title: "Well qualified faculties" },
        { iconImg: bloomImg2, title: "Detailed explanations" },
        { iconImg: bloomImg3, title: "Digital learning" },
        { iconImg: bloomImg4, title: "Practical teaching methods" },
      ],
      subjectEmphasis: [
        { iconImg: bloomImg5, title: "Tafsir" },
        { iconImg: bloomImg6, title: "Quran" },
        { iconImg: bloomImg7, title: "Hadith" },
        { iconImg: bloomImg8, title: "Tajweed" },
        { iconImg: bloomImg9, title: "Islamic history" },
        { iconImg: bloomImg10, title: "Fiqh-jurisprudence" },
        { iconImg: bloomImg11, title: "Women under the shade of Islam" },
      ],
    },

    empowher: {
      mainIcon: empowherStudentCartoon,
      title: " EMPOWHER",
      overview:
        "This course serves as a weekend knowledge bridge program specifically designed for women, encompassing essential foundational aspects of Islam. The curriculum's strategic scheduling over weekends is aimed at facilitating seamless and accessible learning.",
      highlights: [
        "for women",
        "Digital learning",
        "Bridge course",
        "weekend schedule",
      ],
      details: [
        { iconImg: bloomImg1, title: "Well qualified faculties" },
        { iconImg: bloomImg2, title: "Detailed explanations" },
        { iconImg: bloomImg3, title: "Digital learning" },
        { iconImg: bloomImg4, title: "Practical teaching methods" },
      ],
      subjectEmphasis: [
        { iconImg: bloomImg5, title: "Tafsir" },
        { iconImg: bloomImg6, title: "Quran" },
        { iconImg: bloomImg7, title: "Hadith" },
        { iconImg: bloomImg8, title: "Tajweed" },
        { iconImg: bloomImg9, title: "Islamic history" },
        { iconImg: bloomImg10, title: "Fiqh-jurisprudence" },
        { iconImg: bloomImg11, title: "Women under the shade of Islam" },
      ],
    },

    thrive: {
      mainIcon: thriveStudentCartoon,
      title: "THRIVE",
      overview:
        "This  course in Islamic Shariah, customized for young males, showcases a curriculum that prioritizes immersive learning. Its emphasis lies in the thorough comprehension of the Quran and Hadith through advanced educational methods.",
      highlights: [
        "for boys",
        "Digital learning",
        "2 year program",
        "Evening batch",
      ],
      details: [
        { iconImg: bloomImg1, title: "Well qualified faculties" },
        { iconImg: bloomImg2, title: "Detailed explanations" },
        { iconImg: bloomImg3, title: "Digital learning" },
        { iconImg: bloomImg4, title: "Practical teaching methods" },
      ],
      subjectEmphasis: [
        { iconImg: bloomImg5, title: "Tafsir" },
        { iconImg: bloomImg6, title: "Quran" },
        { iconImg: bloomImg7, title: "Hadith" },
        { iconImg: bloomImg8, title: "Tajweed" },
        { iconImg: bloomImg9, title: "Islamic history" },
        { iconImg: bloomImg10, title: "Fiqh-jurisprudence" },
        { iconImg: bloomImg11, title: "Women under the shade of Islam" },
      ],
    },
  };

  if (courses[courseName])
    return (
      <div className={styles.container}>
        <div
          style={{
            backgroundImage: `url('/images/${courseName}-background.png')`,
          }}
          className={styles.bgcontainer}
        >
          <div className={styles.highlightsContainer}>
            <div className={styles.hightlightsLeft}>
              <CourseHighlightBox
                className={styles.secondaryColor}
                content={courses[courseName].highlights[0]}
              />
              <CourseHighlightBox
                className={styles.primaryColor}
                content={courses[courseName].highlights[1]}
              />
            </div>
            <div className={styles.hightlightsRight}>
              <CourseHighlightBox
                className={styles.primaryColor}
                content={courses[courseName].highlights[2]}
              />

              <CourseHighlightBox
                className={styles.secondaryColor}
                content={courses[courseName].highlights[3]}
              />
            </div>
          </div>
          <div className={styles.courseOverviewSection}>
            <div className={styles.overviewFlex}>
              <div className={styles.overviewFlexLeft}>
                <h1 className={styles.titleText}>
                  {courses[courseName].title}
                </h1>
                <h2>Course Overview</h2>
                <p>{courses[courseName].overview}</p>
              </div>
              <img
                className={styles.image}
                src={courses[courseName].mainIcon}
              ></img>
            </div>
          </div>
        </div>
        <Accordion
          titles={[
            "Semester 1",
            "Semester 2",
            "Semester 3",
            "Semester 4",
            "Semester 5",
            "Semester 6",
            "Semester 7",
            "Semester 8",
          ]}
          content={[
            <p>This is the content for Semester 1.</p>,
            <p>This is the content for Semester 2.</p>,
            <p>This is the content for Semester 3.</p>,
            <p>This is the content for Semester 4.</p>,
            <p>This is the content for Semester 5.</p>,
            <p>This is the content for Semester 6.</p>,
            <p>This is the content for Semester 7.</p>,
            <p>This is the content for Semester 8.</p>,
          ]}
        />
        <div className={styles.detailsSection}>
          <img className={styles.cornerImg1} src={cornerImg1} />
          <h2>Further Details:</h2>
          <div className={styles.detailsIcons}>
            {courses[courseName].details.map((item) => (
              <CourseIcon icon={item.iconImg} title={item.title} />
            ))}
          </div>
          <p>*Additional cost for uniform and text books</p>
        </div>

        <div className={styles.emphasisSection}>
          <h2>Subject Emphasis:</h2>
          <div className={styles.detailsIcons}>
            {courses[courseName].subjectEmphasis.map((item) => (
              <CourseIcon icon={item.iconImg} title={item.title} />
            ))}
          </div>
          <button className={styles.btn}>Enroll Now</button>
          <img className={styles.cornerImg2} src={cornerImg2} />
        </div>
      </div>
    );
  else return <PageNotFound />;
};

export default Course;
