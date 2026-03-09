import { useState } from "react";
import Sidebar from "../components/SideBar";
import Header from "../components/Header";
import Footer from "../components/Footer";
import HomeCard from "../components/HomeCard";
import Courses from "../components/Courses";
import { BookOpen, Users, User, Trophy,} from "lucide-react";
import "./Dashboard.css";

import coursesData from "../Data/StudentsData.json";

function Dashboard({ user }) {
  const [active, setActive] = useState("Dashboard");
   const stats = [
    {
      icon: BookOpen,
      value: 6,
      title: "Enrolled Courses",
      subtitle: "Current Semester",
      bgColor: "#E6EEFF",
      iconColor: "#2563EB",
    },
    {
      icon: Users,
      value: 18,
      title: "Weekly Classes",
      subtitle: "Total lecture hours",
      bgColor: "#F3E8FF",
      iconColor: "#9333EA",
    },
    {
      icon: User,
      value: 5,
      title: "My Instructors",
      subtitle: "Active this term",
      bgColor: "#E8F8F1",
      iconColor: "#16A34A",
    },
    {
      icon: Trophy,
      value: "3.82",
      title: "Current GPA",
      subtitle: "Last semester result",
      bgColor: "#FFF4E0",
      iconColor: "#F59E0B",
    },
  ];

  const studentSemester = user?.semester;       // my change
  const filteredCourses = coursesData.courses.filter(
  (course) => course.semester === Number(studentSemester)
);  // my change
  return (
    <div>
      <div className="dashboard-container">
        <Sidebar active={active} setActive={setActive} />
        <div className="main-content">
          <Header />
          {active === "Courses" ? (
            <Courses user={user} />
          ) : (
            <>
              {/* Hero Section */}
              <div className="hero-section">
                <div className="hero-left">
                  <h1>Welcome,----</h1>
                  <h3>Welcome to LCWU</h3>
                  <p>
                    Your advanced learning center offering diverse courses
                    and academic excellence.
                  </p>
                </div>
                <div className="hero-right"></div>
              </div>

              <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
                {stats.map((item, index) => (
                  <HomeCard
                    key={index}
                    icon={item.icon}
                    value={item.value}
                    title={item.title}
                    subtitle={item.subtitle}
                    bgColor={item.bgColor}
                    iconColor={item.iconColor}
                  />
                ))}
              </div>
            </>
          )}

          <Footer />
        </div>
      </div>
    </div>


  );
}

export default Dashboard;