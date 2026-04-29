// External Libraries
import { Sun, Moon } from "lucide-react";

// Assets
import logo from "../assets/universityLogo.jpg";

// Custom Hooks & Components
import { useTheme } from "../contexts/ThemeContext";
import Button from "./Button";


function Header({ onLogout }) {
  const { darkMode, toggleMode } = useTheme();

  return (
    <nav className="navbar">
      <div className="nav-left">
        <img src={logo} alt="University Logo" className="logo" />
        <h2 className="university-name">Lahore College for Women University</h2>
      </div>

      <div className="nav-right">
        <Button onClick={toggleMode} className="icon-btn">
          {darkMode ? (
            <Sun size={20} />
          ) : (
            <Moon size={20} />
          )}
        </Button>

        <Button className="logOut" onClick={onLogout}>Log Out</Button>
      </div>
    </nav>
  );
}

export default Header;
