import { useState, useEffect } from "react";
import axios from "axios";
import YouTubePlaylist from "@codesweetly/react-youtube-playlist";

import styles from "./VideoPlaylist.module.css";

const VideoPlaylist = ({ playlistId, onVideoClick }: any) => {
  const [playlistVideos, setPlaylistVideos] = useState([]);

  useEffect(() => {
    const fetchPlaylistVideos = async () => {
      try {
        const response = await axios.get(
          `https://www.googleapis.com/youtube/v3/playlistItems`,
          {
            params: {
              part: "snippet",
              playlistId: playlistId,
              maxResults: 50,
              key: "AIzaSyCga48yq5WSVLtV8D_SL25RB6O7USTVPV0",
            },
          }
        );

        setPlaylistVideos(response.data.items);
      } catch (error) {
        console.error("Error fetching playlist videos:", error);
      }
    };

    fetchPlaylistVideos();
  }, [playlistId]);

  return (
    <div>
      <h2>Playlist Videos</h2>
      <ul>
        {playlistVideos.map((video: any) => (
          <li
            key={video.id}
            onClick={() => {
              onVideoClick(video.snippet.resourceId.videoId);
            }}
          >
            <div className={styles.playlistCard}>
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  height: 0,
                  paddingBottom: "56.25%",
                }}
              >
                <img
                  src={
                    video.snippet.thumbnails.default
                      ? video.snippet.thumbnails.default.url
                      : "#"
                  }
                  alt={video.snippet.title}
                />
              </div>

              <h3>{video.snippet.title}</h3>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );

  // return (
  //   <YouTubePlaylist
  //     apiKey="AIzaSyCga48yq5WSVLtV8D_SL25RB6O7USTVPV0"
  //     playlistId="PLo1JCvsf8SQ-O4H3-NtLag4UaGCMOX1_P"
  //     uniqueName="THIS_PLAYLIST_INSTANCE_NAME"
  //   />
  // );
};

export default VideoPlaylist;
