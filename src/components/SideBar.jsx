import { useState } from "react";
import {
  LayoutDashboard,
  BookOpen,
  Calendar,
  UserCog,
  BarChart3,
  User,
  Info
} from "lucide-react";  

function Sidebar() {
  const [active, setActive] = useState("Dashboard");
const menuItems = [
    {name: "Dashboard", icon: LayoutDashboard},
    {name: "Courses", icon: BookOpen},
    {name: "Time Table", icon: Calendar},
    {name: "Teachers", icon: UserCog},
    {name: "Transcript", icon: BarChart3},
    {name: "Student Info", icon: User},
    {name: "Extra Info", icon: Info}
];

  return (
    <div className="sidebar">
      <h2>Dashboard Menu</h2>
      <ul>
        {menuItems.map((item) => {
            const Icon = item.icon;
           return (
            <li key={item.name} 
            className={active === item.name ? "active" : ""} 
            onClick={() => setActive(item.name)}
            >
                <span className="icon"><Icon size={20} /></span>
                {item.name}
            </li>
           );
        })}
      </ul>
      <button className="contact-btn">
          Contact Us
        </button>
      
    </div>
  );
}

export default Sidebar;
