import { useRef } from "react";
import styles from "./BaithPara.module.css";
import { FaPlay } from "react-icons/fa";
import useSlideInAnimation from "../../../../hooks/useSlideInAnimation";

const BaithPara = ({ line, setPlaybackTime, togglePlay, currentTime }: any) => {
  const containerRef = useRef(null);
  const isVisible = useSlideInAnimation(containerRef);

  const isHighlighted =
    currentTime >= line.audioStart && currentTime <= line.audioEnd;

  return (
    <div
      ref={containerRef}
      className={`${styles.container} ${
        isHighlighted ? styles.highlighted : ""
      } ${isVisible ? "slideInFromBottom" : ""}`}
    >
      <button
        onClick={() => {
          console.log(line.audioStart);
          togglePlay(true);
          setPlaybackTime(line.audioStart);
        }}
      >
        <span>{line.id}</span>
        <FaPlay />
      </button>
      {line.arabic.split("\n").map((str: string) => (
        <p className={styles.arabic}>{str}</p>
      ))}
      {line.english.split("\n").map((str: string) => (
        <p className={styles.english}>{str}</p>
      ))}
    </div>
  );
};

export default BaithPara;
