import { useNavigate } from "react-router-dom";
import "./NavigationBar.css";

const NavigationBar = ({ onToggleTheme, theme }) => {
  const navigate = useNavigate();

  function onAddUser() {
    navigate("/add-user");
  }

  function onViewUsers() {
    navigate("/view-users");
  }

  return (
    <nav className="nav-bar">
      <button type="button" className="nav-btn" onClick={onAddUser}>
        Add User
      </button>
      <button type="button" className="nav-btn" onClick={onViewUsers}>
        View Users
      </button>
      <button
        type="button"
        className="nav-btn theme-btn"
        onClick={onToggleTheme}
      >
        {theme === "light" ? "🌙" : "☀️"}
      </button>
    </nav>
  );
};

export default NavigationBar;
