import { useState } from "react";

function SongCard({ song, setCurrentSong }) {
  const [liked, setLiked] = useState(false);

  return (
    <div className="song-card">
      <div className="image-container">
        <div
          className="play-btn"
          onClick={() => setCurrentSong(song)}
        >
          ▶
        </div>
      </div>

      <h4>{song.title}</h4>
      <p>{song.artist}</p>

      <button
        className="like-btn"
        onClick={() => setLiked(!liked)}
      >
        {liked ? "❤️" : "🤍"}
      </button>
    </div>
  );
}

export default SongCard;
