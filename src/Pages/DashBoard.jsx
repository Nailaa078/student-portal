// React
import { useState } from "react";

// Components (Layout)
import Sidebar from "../components/SideBar";
import Header from "../components/Header";
import Footer from "../components/Footer";

// Components (UI / Features)
import HomeCard from "../components/HomeCard";
import Courses from "../components/Courses";

// Pages
import StudentInfo from "./studentInfro";
import Transcript from "./Transcript";
import TimeTable from "./TimeTable";
import Instructors from "./Instructors";
import Help from "./Help";
import CourseRegister from "./CourseRegister";
import Fees from "./Fees";

// Assets
import course from "../assets/course.avif";
import schedule from "../assets/schedule.jpg";
import gpa from "../assets/result.webp";
import teacher from "../assets/instructors.avif";

// Styles
import "./DashBoard.css";
import "../components/extra.css";

import { Award, Calendar, BookOpen, Users } from "lucide-react";

import coursesData from "../Data/StudentsData.json";

function Dashboard({ user, setUserData, setAuth }) {
  const [active, setActive] = useState("Dashboard");

  const handleLogout = () => {
    setAuth({ isAuthenticated: false, userData: null });
  };

  const studentSemester = user?.semester;

  const filteredCourses = coursesData.courses.filter(
    (course) => course.semester === Number(studentSemester)
  );

  return (
    <div className="dashboard-container">

      <Sidebar active={active} setActive={setActive} user={user} />

      <div className="main-content">

        <Header onLogout={handleLogout} />

        <div className="content-area">
          {(() => {
            if (active === "Courses") {
              return <Courses user={user} />;
            } else if (active === "Time Table") {
              return <TimeTable user={user} />;
            } else if (active === "Teachers") {
              return <Instructors user={user} />;
            } else if (active === "My Profile") {
              return <StudentInfo user={user} setUserData={setUserData} />;
            } else if (active === "Transcript") {
              return <Transcript user={user} />;
            } else if (active === "Finance") {
              return <Fees user={user} />;
            } else if (active === "CourseRegister") {
              return <CourseRegister user={user} />;
            } else if (active === "Help") {
              return <Help user={user} />;
            } else {
              return (
                <>
                  {/* Hero Section */}
                  <div className="hero-section">

                    <div className="hero-left">
                      <h1>Welcome to LCWU</h1>
                      <p>
                        Your advanced learning center offering diverse courses
                        and academic excellence.
                      </p>
                    </div>

                    <div className="hero-right"></div>

                  </div>

                  {/* Cards Section */}
                  <div className="stats-grid">

                    <HomeCard
                      image={gpa}
                      title="Grades"
                      icon={<Award />}
                      subtitle="View grades and GPA of your previous semesters"
                    />

                    <HomeCard
                      image={schedule}
                      title="Schedule"
                      icon={<Calendar />}
                      subtitle="View course schedule, classroom, and instructor info"
                    />

                    <HomeCard
                      image={course}
                      title="Courses"
                      icon={<BookOpen />}
                      subtitle="View available courses and details for your semester"
                    />

                    <HomeCard
                      image={teacher}
                      title="Teachers"
                      icon={<Users />}
                      subtitle="View teacher information and contact details"
                    />

                  </div>
                </>
              );
            }
          })()}
        </div>

        <Footer />

      </div>

    </div>
  );
}

export default Dashboard;