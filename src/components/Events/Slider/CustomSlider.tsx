import Slider from "react-slick";
import styles from "./CustomSlider.module.css";
import React, { useEffect, useState } from "react";

const CustomSlider = ({ className, children, slidesPerPage }: any) => {
  const [slidesToShow, setSlidesToShow] = useState(calculateSlidesToShow());

  function calculateSlidesToShow() {
    // Customize the number of slidesToShow based on the screen width
    if (slidesPerPage) {
      return slidesPerPage;
    }
    const screenWidth = window.innerWidth;
    if (screenWidth >= 1200) {
      return 4;
    } else if (screenWidth >= 992) {
      return 3;
    } else if (screenWidth >= 768) {
      return 2;
    } else {
      return 1;
    }
  }

  function handleResize() {
    const slides = calculateSlidesToShow();
    if (slides !== slidesToShow) {
      setSlidesToShow(slides);
    }
  }

  useEffect(() => {
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  var settings = {
    dots: true,
    infinite: true,
    speed: 1000,
    slidesToShow: slidesToShow,
    slidesToScroll: 1,
    // autoplay: true,
    // autoplaySpeed: 3000,
  };
  return (
    <div className={`${className} ${styles.container}`}>
      <Slider {...settings}>
        {React.Children.map(children, (child, index) => (
          <div key={index}>{child}</div>
        ))}
      </Slider>
    </div>
  );
};

export default CustomSlider;
