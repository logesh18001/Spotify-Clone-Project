import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2>Spotify</h2>
      <Link to="/">Home</Link>
      <Link to="/playlist">Playlist</Link>
    </div>
  );
}

export default Sidebar;
