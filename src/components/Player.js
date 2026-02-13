import React, { useRef, useState, useEffect } from "react";
import songs from "../data/songs";
import "./Player.css";

const Player = () => {
  const audioRef = useRef(null);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(1);
  const [likedSongs, setLikedSongs] = useState([]);
  const [showPlaylist, setShowPlaylist] = useState(false);

  const currentSong = songs[currentIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.load();
      if (isPlaying) {
        audioRef.current.play();
      }
    }
  }, [currentIndex]);

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }

    setIsPlaying(!isPlaying);
  };

  const nextSong = () => {
    setCurrentIndex((prev) => (prev + 1) % songs.length);
    setIsPlaying(true);
  };

  const prevSong = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? songs.length - 1 : prev - 1
    );
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (!audioRef.current) return;

    const percent =
      (audioRef.current.currentTime /
        audioRef.current.duration) *
      100;

    setProgress(percent || 0);
  };

  const handleSeek = (e) => {
    const seekTime =
      (e.target.value / 100) *
      audioRef.current.duration;

    audioRef.current.currentTime = seekTime;
    setProgress(e.target.value);
  };

  const handleVolume = (e) => {
    setVolume(e.target.value);
    audioRef.current.volume = e.target.value;
  };

  // ❤️ LIKE FUNCTION
  const toggleLike = () => {
    if (likedSongs.includes(currentIndex)) {
      setLikedSongs(
        likedSongs.filter((id) => id !== currentIndex)
      );
    } else {
      setLikedSongs([...likedSongs, currentIndex]);
    }
  };

  return (
    <div className="player">

      {/* LEFT SECTION */}
      <div className="player-left">
        <img
          src={currentSong.image}
          alt=""
          width="60"
        />
        <div>
          <h4>{currentSong.title}</h4>
          <p>{currentSong.artist}</p>
        </div>

        {/* LIKE BUTTON */}
        <button
          className="like-btn"
          onClick={toggleLike}
        >
          {likedSongs.includes(currentIndex)
            ? "❤️"
            : "🤍"}
        </button>
      </div>

      {/* CENTER SECTION */}
      <div className="player-center">

        <div className="controls">
          <button onClick={prevSong}>⏮</button>

          <button
            className="play-btn"
            onClick={togglePlay}
          >
            {isPlaying ? "⏸" : "▶"}
          </button>

          <button onClick={nextSong}>⏭</button>
        </div>

        <div className="progress-bar">
          <input
            type="range"
            value={progress}
            onChange={handleSeek}
          />
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="player-right">
        {/* PLAYLIST BUTTON */}
        <button
          className="playlist-btn"
          onClick={() =>
            setShowPlaylist(!showPlaylist)
          }
        >
          📃
        </button>

        🔊
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={handleVolume}
        />
      </div>

      {/* PLAYLIST POPUP */}
      {showPlaylist && (
        <div className="playlist-popup">
          {songs.map((song, index) => (
            <div
              key={index}
              className="playlist-item"
              onClick={() =>
                setCurrentIndex(index)
              }
            >
              {song.title}
            </div>
          ))}
        </div>
      )}

      <audio
        ref={audioRef}
        src={currentSong.audio}
        onTimeUpdate={handleTimeUpdate}
        onEnded={nextSong}
      />
    </div>
  );
};

export default Player;
