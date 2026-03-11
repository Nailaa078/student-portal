import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import SchoolIcon from "@mui/icons-material/School";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import PersonIcon from "@mui/icons-material/Person";
import Box from "@mui/material/Box";

function CourseCard({ course }) {
  return (
    <Card  sx={{borderRadius: 3, boxShadow: 3,transition: "transform 0.2s, box-shadow 0.2s",
        "&:hover": {transform: "translateY(-4px)", boxShadow: 6,},
        background: "linear-gradient(135deg, #1a237e 0%, #283593 100%)", color: "#fff", }}
    >
      <CardContent >
        <Box  display="flex" alignItems="center" gap={1} mb={1}>
          <SchoolIcon sx={{ color: "#90caf9" }} />
          <Typography variant="h6" fontWeight="bold" sx={{ color: "#fff" }}>
            {course.name}
          </Typography>
        </Box>

        <Chip label={`Course ID: ${course.courseId}`} size="small" sx={{ mb: 1.5, backgroundColor: "#3949ab", color: "#fff" }}/>

        <Box display="flex" alignItems="center" gap={1} mb={0.8}>
          <AccessTimeIcon sx={{ fontSize: 18, color: "#90caf9" }} />
          <Typography variant="body2" sx={{ color: "#cfd8dc" }}>
            Credit Hours: <strong style={{ color: "#fff" }}>{course.creditHours}</strong>
          </Typography>
        </Box>

        <Box display="flex" alignItems="center" gap={1}>
          <PersonIcon sx={{ fontSize: 18, color: "#90caf9" }} />
          <Typography variant="body2" sx={{ color: "#cfd8dc" }}>
            Teacher Name: <strong style={{ color: "#fff" }}>{course.teacherName}</strong>
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}

export default CourseCard;
