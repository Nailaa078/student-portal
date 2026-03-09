import StudentsData from "../Data/StudentsData.json";
import './extra.css';

function Courses({ user }) {
  const studentSemester = Number(user?.semester);

  // filter courses by semester
  const filteredCourses = StudentsData.courses.filter(
    (course) => course.semester === studentSemester
  );

  return (
    <div className="courses-container">
      <h2>My Courses - Semester {studentSemester}</h2>

      <div className="courses-grid">
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => (
            <div key={course.courseId} className="course-card">
              <h3>{course.name}</h3>

              <p>
                <strong>Course ID:</strong> {course.courseId}
              </p>

              <p>
                <strong>Credit Hours:</strong> {course.creditHours}
              </p>

              <p>
                <strong>Teacher ID:</strong> {course.teacherId}
              </p>
            </div>
          ))
        ) : (
          <p>No courses found for this semester</p>
        )}
      </div>
    </div>
  );
}

export default Courses;