import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Player from "./components/Player";
import Home from "./pages/Home";
import Playlist from "./pages/Playlist";
import Login from "./pages/Login";
import Register from "./pages/Register";
import "./App.css";

function App() {
  const [currentSong, setCurrentSong] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loggedUser = localStorage.getItem("user");
    if (loggedUser) setUser(JSON.parse(loggedUser));
  }, []);

  return (
    <Router>
      <Routes>
        {!user ? (
          <>
            <Route path="/" element={<Login setUser={setUser} />} />
            <Route path="/register" element={<Register />} />
            <Route path="*" element={<Navigate to="/" />} />
          </>
        ) : (
          <Route
            path="/*"
            element={
              <div className="app">
                <Sidebar />
                <div className="content">
                  <Routes>
                    <Route
                      path="/"
                      element={<Home setCurrentSong={setCurrentSong} />}
                    />
                    <Route
                      path="/playlist"
                      element={<Playlist setCurrentSong={setCurrentSong} />}
                    />
                  </Routes>
                </div>
                <Player currentSong={currentSong} setCurrentSong={setCurrentSong} />
              </div>
            }
          />
        )}
      </Routes>
    </Router>
  );
}

export default App;
