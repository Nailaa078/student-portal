import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import SchoolIcon from "@mui/icons-material/School";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import PersonIcon from "@mui/icons-material/Person";
import Box from "@mui/material/Box";
import { useTheme } from "../contexts/ThemeContext";

function CourseCard({ course }) {
  const { darkMode } = useTheme();

  const cardSx = {
    borderRadius: 3,
    boxShadow: 3,
    "&:hover": { transform: "translateY(-4px)", boxShadow: 6 },
    background: darkMode ? "#fff" : "linear-gradient(135deg, #1a237e 0%, #283593 100%)",
    color: darkMode ? "#000" : "#fff",
  };

  const iconColor = darkMode ? "#1a237e" : "#90caf9";
  const textColor = darkMode ? "#000 !important" : "#cfd8dc"; 
  const strongColor = darkMode ? "#000" : "#fff";
  const chipBg = darkMode ? "#e3f2fd" : "#3949ab";
  const chipColor = darkMode ? "#000" : "#fff";

  return (
    <Card sx={cardSx}>
      <CardContent>
        <Box display="flex" alignItems="center" gap={1} mb={1}>
          <SchoolIcon sx={{ color: iconColor }} />
          <Typography variant="h6" fontWeight="bold" sx={{ color: strongColor }}>
            {course.name}
          </Typography>
        </Box>

        <Chip label={`Course ID: ${course.courseId}`} size="small" sx={{ mb: 1.5, backgroundColor: chipBg, color: chipColor }} />

        <Box display="flex" alignItems="center" gap={1} mb={0.8}>
          <AccessTimeIcon sx={{ fontSize: 18, color: iconColor }} />
          <Typography variant="body2" sx={{ color: textColor }}>
            Credit Hours: <strong style={{ color: strongColor }}>{course.creditHours}</strong>
          </Typography>
        </Box>

        <Box display="flex" alignItems="center" gap={1}>
          <PersonIcon sx={{ fontSize: 18, color: iconColor }} />
          <Typography variant="body2" sx={{ color: textColor }}>
            Teacher Name: <strong style={{ color: strongColor }}>{course.teacherName}</strong>
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}

export default CourseCard;
