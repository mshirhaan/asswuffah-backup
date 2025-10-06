import YouTube from "react-youtube";
import styles from "./YoutubePlayer.module.css";

const YouTubePlayer = ({ videoId }: any) => {
  const opts = {
    height: "300",
    width: "540",
    playerVars: {
      autoplay: 0,
    },
  };

  return (
    <YouTube className={styles.videoPlayer} videoId={videoId} opts={opts} />
  );
};

export default YouTubePlayer;
