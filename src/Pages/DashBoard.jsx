import { useState } from "react";
import Sidebar from "../components/SideBar";
import Header from "../components/Header";
import Footer from "../components/Footer";
import HomeCard from "../components/HomeCard";
import Courses from "../components/Courses";

import { stats } from "../assets/StatsHome";

import "./DashBoard.css";

import coursesData from "../Data/StudentsData.json";

function Dashboard({ user }) {
  const [active, setActive] = useState("Dashboard");

  const studentSemester = user?.semester;
  const filteredCourses = coursesData.courses.filter(
    (course) => course.semester === Number(studentSemester)
  );
  return (
    <div>
      <div className="dashboard-container">
        <Sidebar active={active} setActive={setActive} user={user} />
        <div className="main-content">
          <Header />
          {active === "Courses" ? (
            <Courses user={user} />
          ) : (
            <>
              {/* Hero Section */}
              <div className="hero-section">
                <div className="hero-left">
                  <h1>Welcome to LCWU</h1>
                  <p>Your advanced learning center offering diverse courses and academic excellence.</p>
                </div>
                <div className="hero-right"></div>
              </div>

              <div className="stats-grid" style={{ 
                display: "grid", 
                gridTemplateColumns: "repeat(3, 1fr)", 
                gap: "20px", 
                padding: "25px 30px",
                maxWidth: "1200px",
                margin: "0 auto"
              }}>
                {stats.map((item, index) => (
                  <HomeCard
                    key={index}
                    icon={stats[index].icon}
                    value={stats[index].value}
                    title={stats[index].title}
                    subtitle={stats[index].subtitle}
                    bgColor={stats[index].bgColor}
                    iconColor={stats[index].iconColor}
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
