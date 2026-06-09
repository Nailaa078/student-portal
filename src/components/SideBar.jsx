import {
  LayoutDashboard,
  BookOpen,
  Calendar,
  UserCog,
  BarChart3,
  User,
  HelpCircle,
  DollarSign
} from "lucide-react";

// Helper function to get correct image path
const getProfileImage = (profilePath) => {
  if (!profilePath) return null;
  // If path starts with ../, resolve it correctly for browser
  if (profilePath.startsWith("../")) {
    return new URL(profilePath, import.meta.url).href;
  }
  return profilePath;
};

function Sidebar({ active, setActive, user }) {

const menuItems = [
    {name: "Dashboard", icon: LayoutDashboard},
    {name: "Courses", icon: BookOpen},
    {name: "Time Table", icon: Calendar},
    {name: "Teachers", icon: UserCog},
    {name: "Transcript", icon: BarChart3},
    {name: "Finance", icon: DollarSign},
    {name: "CourseRegister", icon: User},
    {name: "Help", icon: HelpCircle},
];

  return (
    <div className="sidebar">

      {/* University Name */}
      <div className="uni-name">
        Lahore University
      </div>
      {/* Student Profile */}
      <div className="student-profile" onClick={() => setActive("My Profile")}>
        <div className="profile-circle">
          {user?.studentProfile ? (
            <img
              src={getProfileImage(user.studentProfile)}
              alt={user?.name || "Student Profile"}
              className="profile-image"
            />
          ) : (
            <User size={28}/>
          )}
        </div>
        <div className="student-info">
          <span className="student-name">{user?.name || "Student"}</span>
        </div>
      </div>

      {/* Menu */}
      <ul className="menu">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <li
              key={item.name}
              className={active === item.name ? "active" : ""}
              onClick={() => setActive(item.name)}
            >
              <Icon size={22} />
              <p>{item.name}</p>
            </li>
          );
        })}

      </ul>

    </div>
  );
}

export default Sidebar;