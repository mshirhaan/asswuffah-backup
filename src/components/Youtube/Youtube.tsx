import VideoPlaylist from "./VideoPlaylist/VideoPlaylist";
import YouTubePlayer from "./YoutubePlayer/YoutubePlayer";
import axios from "axios";

import styles from "./Youtube.module.css";
import { useEffect, useRef, useState } from "react";
import OtherPlaylists from "./OtherPlaylists/OtherPlaylists";

interface Video {
  videoId: string;
  title: string;
}

interface Playlist {
  id: string;
  snippet: {
    title: string;
    thumbnails: {
      default: Thumbnail;
      medium: Thumbnail;
      high: Thumbnail;
      // You can include other available sizes if needed
    };
  };
  videos: Video[];
}

interface Thumbnail {
  url: string;
  width: number;
  height: number;
}

const Youtube = () => {
  const videoPlayerContainerRef = useRef<HTMLDivElement | null>(null);
  const [videoId, setVideoId] = useState("pGsLmFVvoIw");
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [currentPlaylist, setCurrentPlaylist] = useState<Playlist | null>(null);

  const handleCurrentPlaylistVideoClick = (videoId: any) => {
    setVideoId(videoId); // Update the state with the new video ID when a video is clicked
  };

  const handlePlaylistClick = (playlist: Playlist) => {
    setCurrentPlaylist(playlist);

    const firstVideo = playlist.videos[0];
    console.log(playlist);
    if (firstVideo) {
      setVideoId(firstVideo.videoId);
    }

    // Scroll to the top of the video player container
    if (videoPlayerContainerRef.current) {
      videoPlayerContainerRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  useEffect(() => {
    const fetchPlaylists = async () => {
      try {
        const response = await axios.get(
          `https://www.googleapis.com/youtube/v3/playlists`,
          {
            params: {
              part: "snippet",
              channelId: "UCc5yr3AL84mCW4Yr9E7HrDQ",
              key: "AIzaSyCga48yq5WSVLtV8D_SL25RB6O7USTVPV0",
              maxResults: 100,
            },
          }
        );

        const playlistsData: Playlist[] = response.data.items.map(
          (item: any) => ({
            id: item.id,
            snippet: {
              title: item.snippet.title,
              thumbnails: item.snippet.thumbnails,
            },
            videos: [],
          })
        );

        let playlistsWithVideos = await Promise.all(
          playlistsData.map(async (playlist) => {
            const playlistId = playlist.id;
            if (!playlistId) throw new Error("Playlist id is not there");
            const videosResponse = await axios.get(
              `https://www.googleapis.com/youtube/v3/playlistItems`,
              {
                params: {
                  part: "snippet",
                  playlistId: playlistId,
                  key: "AIzaSyCga48yq5WSVLtV8D_SL25RB6O7USTVPV0",
                  maxResults: 1,
                },
              }
            );
            const videos = videosResponse.data.items.map((video: any) => ({
              videoId: video.snippet.resourceId.videoId,
              title: video.snippet.title,
            }));
            return {
              ...playlist,
              videos: videos,
            };
          })
        );

        playlistsWithVideos = playlistsWithVideos.filter(
          (playlistsWithVideo) => {
            return playlistsWithVideo.videos.length > 0;
          }
        );
        setPlaylists(playlistsWithVideos);
        setCurrentPlaylist(playlistsWithVideos[0]);
      } catch (error) {
        console.error("Error fetching playlists:", error);
      }
    };

    fetchPlaylists();
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.playerContainer}>
        <div ref={videoPlayerContainerRef} className={styles.videoPlayer}>
          <YouTubePlayer videoId={videoId} />
        </div>
        <div className={styles.playlist}>
          <VideoPlaylist
            onVideoClick={handleCurrentPlaylistVideoClick}
            playlistId={currentPlaylist?.id}
          />
        </div>
      </div>
      <div className={styles.playlists}>
        <OtherPlaylists
          playlists={playlists}
          onPlaylistClick={(playlist: any) => {
            handlePlaylistClick(playlist);
          }}
        />
      </div>
    </div>
  );
};

export default Youtube;
