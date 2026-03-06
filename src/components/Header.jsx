import { useState } from "react";
import { Sun, Moon } from "lucide-react";
import logo from "../assets/universityLogo.jpg";


function Header() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleMode = () => {
    setDarkMode(!darkMode);

    // Optional: Add dark class to body
    document.body.classList.toggle("dark");
  };

  return (
    <nav className="navbar">
      <div className="nav-left">
        <img src={logo} alt="University Logo" className="logo" />
        <h2 className="university-name">Lahore College for Women University</h2>
      </div>

      <div className="nav-right">
        <button onClick={toggleMode} className="icon-btn">
          {darkMode ? (
            <Sun size={20} />
          ) : (
            <Moon size={20} />
          )}
        </button>

        <button className="logOut">Log Out</button>
      </div>
    </nav>
  );
}

export default Header;
