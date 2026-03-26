import StudentsData from "../Data/StudentsData.json";
import CourseCard from "./Cart";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import { useTheme } from "../contexts/ThemeContext";
import './extra.css';
function Courses({ user }) {
  const { darkMode } = useTheme();
  const studentSemester = Number(user?.semester);

  const filteredCourses = StudentsData.courses.filter(
    (course) => course.semester === studentSemester
  );

  return (
    <Box className="coursesCard" sx={{minHeight: "70vh", width: "90%", p: 4, backgroundColor: darkMode ? "#424242" : "#f5f5f5"}}>
      <Typography variant="h5" fontWeight="bold" mb={5} sx={{ color: darkMode ? "#fff" : "#1a237e" }}>
        My Courses — Semester {studentSemester}
      </Typography>

      {filteredCourses.length > 0 ? (
        <Grid container spacing={5}>
          {filteredCourses.map((course) => (
            <Grid size={{ xs: 12, sm: 3, md: 3 }} key={course.courseId}>
              <Box width="250px" height="140px" mb={5}>
                <CourseCard course={course} />
              </Box>
            </Grid>
          ))}
        </Grid>
      ) : (
        <Typography variant="body1" color="text.secondary">
          No courses found for this semester.
        </Typography>
      )}
    </Box>
  );
}

export default Courses;

