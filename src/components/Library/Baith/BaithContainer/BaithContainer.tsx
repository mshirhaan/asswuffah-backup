import styles from "./BaithContainer.module.css";

import BaithPara from "../BaithPara/BaithPara";
import BaithPlayer from "../BaithPlayer/BaithPlayer";
import { useRef, useState } from "react";

const BaithContainer = ({ lines, title, audioUrl }: any) => {
  const [audioTime, setAudioTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleSetAudioTime = (timeInSeconds: number) => {
    setAudioTime(timeInSeconds);
  };

  const handleSetAudioRefTime = (timeInSeconds: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = timeInSeconds;
    }
  };

  const togglePlay = (flag: boolean) => {
    if (audioRef.current) {
      if (flag == true) {
        audioRef.current.play();
        setIsPlaying(true);
        return;
      }
      if (audioRef.current.paused) {
        audioRef.current.play();
      } else {
        audioRef.current.pause();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className={styles.container}>
      <h1>{title}</h1>
      {lines.map((line: any) => (
        <BaithPara
          line={line}
          setPlaybackTime={handleSetAudioRefTime}
          togglePlay={togglePlay}
          isPlaying={isPlaying}
          currentTime={audioTime}
        />
      ))}
      <BaithPlayer
        setPlaybackTime={handleSetAudioTime}
        currentTime={audioTime}
        audioRef={audioRef}
        togglePlay={togglePlay}
        isPlaying={isPlaying}
        audioUrl={audioUrl}
      />
    </div>
  );
};

export default BaithContainer;
