import tamilSongs from "../data/songs.js";
import Topbar from "../components/Topbar";

function Playlist({ setCurrentSong }) {
  return (
    <>
      <Topbar />

      <div className="playlist-header">
        <img
          src="https://picsum.photos/300?random=20"
          alt="playlist"
        />
        <div>
          <h1>Tamil Hits Playlist</h1>
          <p>{tamilSongs.length} Songs</p>
        </div>
      </div>

      {tamilSongs.map((song) => (
        <div
          key={song.id}
          className="playlist-song"
          onClick={() => setCurrentSong(song)}
        >
          <img src={song.image} alt="" />
          <div>
            <h4>{song.title}</h4>
            <p>{song.artist}</p>
          </div>
        </div>
      ))}
    </>
  );
}

export default Playlist;
