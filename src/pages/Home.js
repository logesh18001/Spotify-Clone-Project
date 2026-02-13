import songs from "../data/songs";
import SongCard from "../components/SongCard";
import Topbar from "../components/Topbar";

function Home({ setCurrentSong }) {
  return (
    <>
      <Topbar />
      <div className="main">
        <h2>Good Morning</h2>

        <div className="song-grid">
          {songs.map((song) => (
            <SongCard
              key={song.id}
              song={song}
              setCurrentSong={setCurrentSong}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default Home;
