// React
import { useState, useRef, useEffect } from "react";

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
import StudentsData from "../Data/StudentsData.json";

function Dashboard({ user, setUserData, setAuth }) {
  const [active, setActive] = useState("Dashboard");

  const handleLogout = () => {
    setAuth({ isAuthenticated: false, userData: null });
  };

  const studentSemester = user?.semester;

  const filteredCourses = coursesData.courses.filter(
    (course) => course.semester === Number(studentSemester)
  );

  // ─────────────────────────────────────────────────────────────
  // Shared schedule state (lifted from TimeTable)
  // ─────────────────────────────────────────────────────────────
  const sortedSemesterTerms = [...(user?.semesterTerms || [])].sort((a, b) => {
    const [termA, yearA] = a.split(" ");
    const [termB, yearB] = b.split(" ");
    if (yearA !== yearB) return parseInt(yearB) - parseInt(yearA);
    if (termA === "Fall" && termB === "Spring") return -1;
    if (termA === "Spring" && termB === "Fall") return 1;
    return 0;
  });

  const semesterOptions = sortedSemesterTerms.map((term) => ({
    term,
    semesterNumber: user.semesterTerms.indexOf(term) + 1,
  }));

  const [schedules, setSchedules] = useState(
    semesterOptions.map((option) => ({ name: option.term, term: option.term }))
  );
  const [selectedSchedule, setSelectedSchedule] = useState(null);
  const [plannedCourses, setPlannedCourses] = useState({});
  const [plannedTimetable, setPlannedTimetable] = useState({});

  const initializedSchedulesRef = useRef(new Set());

  // Initialize first schedule as selected
  useEffect(() => {
    if (!selectedSchedule && schedules.length > 0) {
      setSelectedSchedule(schedules[0]);
    }
  }, [selectedSchedule, schedules]);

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
              return (
                <TimeTable
                  user={user}
                  schedules={schedules}
                  setSchedules={setSchedules}
                  selectedSchedule={selectedSchedule}
                  setSelectedSchedule={setSelectedSchedule}
                  plannedCourses={plannedCourses}
                  setPlannedCourses={setPlannedCourses}
                  plannedTimetable={plannedTimetable}
                  setPlannedTimetable={setPlannedTimetable}
                  initializedSchedulesRef={initializedSchedulesRef}
                  semesterOptions={semesterOptions}
                />
              );
            } else if (active === "Teachers") {
              return <Instructors user={user} />;
            } else if (active === "My Profile") {
              return <StudentInfo user={user} setUserData={setUserData} />;
            } else if (active === "Transcript") {
              return <Transcript user={user} />;
            } else if (active === "Finance") {
              return <Fees user={user} />;
            } else if (active === "CourseRegister") {
              return (
                <CourseRegister
                  user={user}
                  schedules={schedules}
                  selectedSchedule={selectedSchedule}
                  setSelectedSchedule={setSelectedSchedule}
                  plannedCourses={plannedCourses}
                  plannedTimetable={plannedTimetable}
                  StudentsData={StudentsData}
                />
              );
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
