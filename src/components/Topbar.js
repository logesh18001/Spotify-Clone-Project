import { useNavigate } from "react-router-dom";

function Topbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
    window.location.reload();
  };

  return (
    <div className="topbar">
      <div className="nav-buttons">
        <button onClick={() => navigate(-1)}>❮</button>
        <button onClick={() => navigate(1)}>❯</button>
      </div>

      <div className="profile">
        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
}

export default Topbar;
