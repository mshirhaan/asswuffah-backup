import styles from "./OtherPlaylists.module.css";

const OtherPlaylists = ({ playlists, onPlaylistClick }: any) => {
  console.log(playlists);
  return (
    <div className={styles.container}>
      <h2>Other Playlists</h2>
      <ul>
        {playlists.map((playlist: any) => (
          <li key={playlist.id} onClick={() => onPlaylistClick(playlist)}>
            <img src={playlist?.snippet?.thumbnails?.medium?.url} />
            <button>{playlist.snippet.title}</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default OtherPlaylists;
