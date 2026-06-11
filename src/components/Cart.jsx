// React & Custom
import { useState } from "react";
import { useTheme } from "../contexts/ThemeContext";

// MUI Components
import {
  Card,
  CardContent,
  Typography,
  Chip,
  IconButton,
  Box,
  Collapse,
  Dialog,
  DialogContent,
  DialogActions,
  DialogTitle,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Tooltip,
  Divider,
  Avatar,
} from "@mui/material";

// MUI Icons
import SchoolIcon from "@mui/icons-material/School";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import PersonIcon from "@mui/icons-material/Person";
import InfoIcon from "@mui/icons-material/Info";
import CloseIcon from "@mui/icons-material/Close";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import LockIcon from "@mui/icons-material/Lock";

// Assets
import teacherMale from "../assets/teacherMale.jpg";
import teacherFemale from "../assets/teacher.avif";
import Button from "./Button.jsx";

// ─────────────────────────────────────────────────────────────
// Shared exported component — used in CourseCard & TimeTable
// ─────────────────────────────────────────────────────────────
export function CourseDetailsDialog({ course, timetable = [], department, open, onClose, user, StudentsData, onAdd, onPrereqFail }) {
  if (!course) return null;

  const checkPrerequisites = () => {
    if (!course.prerequisites || course.prerequisites.length === 0) {
      return { passed: true };
    }

    if (!user || !StudentsData?.results) {
      return { passed: true };
    }

    const studentResult = StudentsData.results.find(
      (r) => r.studentId === user?.studentIdNumber || r.name === user?.name
    );

    if (!studentResult) return { passed: true };

    const allCompletedSubjects = studentResult.semesters.flatMap(
      (sem) => sem.subjects || []
    );
    const failedCourses = [];

    for (const prereqId of course.prerequisites) {
      const prereqCourse = StudentsData.courses.find((c) => c.courseId === prereqId);
      if (!prereqCourse) continue;
      const subjectResult = allCompletedSubjects.find(
        (s) => s.subject === prereqCourse.name
      );
      if (
        !subjectResult ||
        subjectResult.marks === "-" ||
        Number(subjectResult.marks) < 50
      ) {
        failedCourses.push({
          courseId: prereqId,
          courseName: prereqCourse.name,
          marks:
            subjectResult && subjectResult.marks !== "-"
              ? subjectResult.marks
              : "N/A",
        });
      }
    }

    if (failedCourses.length > 0) return { passed: false, failedCourses };
    return { passed: true };
  };

  const prereqResult = checkPrerequisites();
  const hasPrerequisites = course.prerequisites && course.prerequisites.length > 0;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle sx={{ pb: 0 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography>
            Course Details - {course.courseId} {course.name}
          </Typography>
          <IconButton onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent>
        {/* Match banner */}
        <Box
          sx={{
            bgcolor: "rgba(0,255,0,0.1)",
            p: 1,
            mb: 1,
            borderRadius: 1,
            display: "flex",
            alignItems: "center",
          }}
        >
          <CheckCircleIcon sx={{ color: "green", mr: 1 }} />
          <Typography sx={{ fontSize: "0.85rem" }}>1 match found</Typography>
        </Box>

        {/* Details table */}
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell sx={{ p: 1 }}>Department</TableCell>
                <TableCell sx={{ p: 1 }}>Instructor</TableCell>
                <TableCell sx={{ p: 1 }}>Delivery Mode</TableCell>
                <TableCell sx={{ p: 1 }}>Special Permission</TableCell>
                <TableCell sx={{ p: 1 }}>Max-Enroll</TableCell>
                <TableCell sx={{ p: 1 }}>Wait List</TableCell>
                <TableCell sx={{ p: 1 }}>Credit Hours</TableCell>
                <TableCell sx={{ p: 1 }}>A.D.W</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow>
                <TableCell sx={{ p: 1 }}>{department}</TableCell>
                <TableCell sx={{ p: 1 }}>{course.teacherName}</TableCell>
                <TableCell sx={{ p: 1 }}>IRP</TableCell>
                <TableCell sx={{ p: 1 }}>{course.specialPermission ? "Yes" : "No"}</TableCell>
                <TableCell sx={{ p: 1 }}>{course.maxEnrollment}</TableCell>
                <TableCell sx={{ p: 1 }}>{course.waitList?.length ?? 0}</TableCell>
                <TableCell sx={{ p: 1 }}>{course.creditHours}</TableCell>
                <TableCell sx={{ p: 1 }}>
                  <Tooltip
                    arrow
                    placement="bottom-start"
                    componentsProps={{
                      tooltip: {
                        sx: {
                          bgcolor: "background.paper",
                          color: "text.primary",
                          border: "1px solid",
                          borderColor: "divider",
                          borderRadius: 2,
                          p: 1.5,
                          boxShadow: 3,
                          minWidth: 320,
                        },
                      },
                      arrow: {
                        sx: {
                          color: "background.paper",
                          "&::before": {
                            border: "1px solid",
                            borderColor: "divider",
                          },
                        },
                      },
                    }}
                    title={
                      <Box>
                        <Typography
                          variant="subtitle2"
                          sx={{ fontWeight: 600, color: "text.primary", mb: 0.5 }}
                        >
                          Registration Period
                        </Typography>
                        <Divider sx={{ mb: 1 }} />
                        <Box sx={{ display: "flex", flexDirection: "column", gap: 0.75 }}>
                          <Box sx={{ display: "flex", justifyContent: "space-between", gap: 2 }}>
                            <Typography
                              variant="body2"
                              sx={{ color: "text.secondary", whiteSpace: "nowrap" }}
                            >
                              Course Add Period:
                            </Typography>
                            <Typography variant="body2" sx={{ color: "text.primary" }}>
                              {course.courseAddPeriod}
                            </Typography>
                          </Box>
                          <Box sx={{ display: "flex", justifyContent: "space-between", gap: 2 }}>
                            <Typography
                              variant="body2"
                              sx={{ color: "text.secondary", whiteSpace: "nowrap" }}
                            >
                              Course Drop Period:
                            </Typography>
                            <Typography variant="body2" sx={{ color: "text.primary" }}>
                              {course.courseDropPeriod}
                            </Typography>
                          </Box>
                          <Divider sx={{ my: 0.5 }} />
                          <Box sx={{ display: "flex", justifyContent: "space-between", gap: 2 }}>
                            <Typography
                              variant="body2"
                              sx={{ color: "text.secondary", whiteSpace: "nowrap" }}
                            >
                              Course Withdrawal Deadline:
                            </Typography>
                            <Typography variant="body2" sx={{ color: "text.primary" }}>
                              {course.courseWithdrawalDeadline}
                            </Typography>
                          </Box>
                        </Box>
                      </Box>
                    }
                  >
                    <InfoIcon sx={{ color: "action.active", cursor: "pointer" }} />
                  </Tooltip>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>

        {/* Prerequisites banner */}
        {hasPrerequisites ? (
          <Box
            sx={{
              bgcolor: prereqResult.passed ? "rgba(0,255,0,0.1)" : "rgba(255,0,0,0.1)",
              p: 1,
              mb: 1,
              borderRadius: 1,
              display: "flex",
              alignItems: "center",
              mt: 2,
            }}
          >
            {prereqResult.passed ? (
              <CheckCircleIcon sx={{ color: "green", mr: 1 }} />
            ) : (
              <CancelIcon sx={{ color: "red", mr: 1 }} />
            )}
            <Typography sx={{ fontSize: "0.85rem" }}>
              {prereqResult.passed
                ? "You have completed the necessary prerequisites."
                : `Prerequisites not cleared: ${prereqResult.failedCourses?.map(fc => `${fc.courseName} (${fc.marks})`).join(", ")}`}
            </Typography>
          </Box>
        ) : (
          <Box
            sx={{
              bgcolor: "rgba(0,255,0,0.1)",
              p: 1,
              mb: 1,
              borderRadius: 1,
              display: "flex",
              alignItems: "center",
              mt: 2,
            }}
          >
            <CheckCircleIcon sx={{ color: "green", mr: 1 }} />
            <Typography sx={{ fontSize: "0.85rem" }}>
              No prerequisites required for this course.
            </Typography>
          </Box>
        )}

        {/* Description */}
        <Box display="flex" flexDirection="row" sx={{ mb: 2 }}>
          <Typography variant="h6" sx={{ mb: 1, mr: 2 }}>
            Description
          </Typography>
          <Typography variant="body1" sx={{ ml: 1, mb: 1, fontSize: "0.875rem" }}>
            {course.description}
          </Typography>
        </Box>

        {/* Course profile */}
        <Box sx={{ m: 1 }}>
          <Typography variant="body2">Course Level: Undergraduate</Typography>
          <Typography variant="body2" sx={{ fontWeight: "bold" }}>
            Course Profile:
          </Typography>
          <Typography variant="body2">Key Topic: _ _ _</Typography>
          <Typography variant="body2">
            Prerequest:{" "}
            {hasPrerequisites
              ? course.prerequisites
                .map((prereqId) => {
                  const prereqCourse = StudentsData?.courses?.find(
                    (c) => c.courseId === prereqId
                  );
                  return prereqCourse ? prereqCourse.name : prereqId;
                })
                .join(", ")
              : "None"}
          </Typography>
          <Typography variant="body2">Knowledge: _ _ _</Typography>
          <Typography variant="body2">Course Relevance: _ _ _</Typography>
          <Typography variant="body2">Course Goal: _ _ _</Typography>
          <Typography variant="body2">Assessment: _ _ _</Typography>
          <Typography variant="body2">Structure: _ _ _</Typography>
          <Typography variant="body2">Learning: _ _ _</Typography>
          <Typography variant="body2">Resource: _ _ _</Typography>
          <Typography variant="body2">Extra Time: _ _ _</Typography>
          <Typography variant="body2">Commitment: _ _ _</Typography>
        </Box>
      </DialogContent>

      <DialogActions sx={{ borderTop: "1px solid #e0e0e0", px: 2, py: 1.5, gap: 1 }}>
        {/* ✅ Add/Locked button — prereq check k saath */}
        <Button
          onClick={() => {
            if (!prereqResult.passed) {
              onPrereqFail?.(prereqResult.failedCourses);
              onClose();
            } else {
              onAdd?.();
            }
          }}
          style={{
            color: "white",
            backgroundColor: prereqResult.passed ? "#1a237e" : "#b81313ff",
            padding: "4px 16px",
            borderRadius: "4px",
            fontSize: "13px",
            border: "none",
            cursor: "pointer",
          }}
        >
          {prereqResult.passed ? "Add" : "Locked"}
        </Button>
        <Button
          onClick={onClose}
          style={{
            color: "#1a237e",
            border: "1px solid #1a237e",
            padding: "4px 16px",
            borderRadius: "4px",
            backgroundColor: "transparent",
            fontSize: "13px",
          }}
        >
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
}

// ─────────────────────────────────────────────────────────────
// CourseCard
// ─────────────────────────────────────────────────────────────
function CourseCard({ course, color, selected, timetable, onAdd, isAdded, onSelect, department, user, StudentsData, isLockedOverride = false }) {
  const { darkMode } = useTheme();
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const isLocked = isLockedOverride || (!isAdded && onAdd === null && !course.compulsory);

  const cardSx = {
    borderRadius: 3,
    boxShadow: 3,
    cursor: isLocked ? "not-allowed" : "pointer",
    opacity: isLocked ? 0.75 : 1,
    "&:hover": { transform: isLocked ? "none" : "translateY(-4px)", boxShadow: isLocked ? 3 : 6 },
    background: color
      ? color
      : darkMode
        ? "rgba(255,255,255,0.9)"
        : "linear-gradient(135deg, #1a237e 0%, rgba(255,255,255,0.3) 100%)",
    color: color ? "#fff" : darkMode ? "#000" : "#fff",
  };

  const iconColor = "white";
  const textColor = "white";
  const strongColor = "white";
  const chipBg = "white";
  const chipColor = "black";

  return (
    <>
      <Card
        sx={cardSx}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => {
          if (isLocked) return;
          if (!isAdded && onAdd) onAdd();
          onSelect();
        }}
      >
        <CardContent sx={{ pt: 1, pb: 0 }}>
          <Box display="flex" alignItems="center" gap={1} mb={0.5} pt={0}>
            <SchoolIcon sx={{ color: iconColor }} />
            <Typography variant="h6" fontWeight="bold" sx={{ color: strongColor }}>
              {course.name}
            </Typography>
            {course.compulsory && (
              <Chip
                label="Compulsory"
                size="small"
                sx={{
                  backgroundColor: "#1a237e",
                  color: "white",
                  fontSize: "0.65rem",
                  height: "20px",
                }}
              />
            )}
            {isLocked && (
              <Tooltip title="Prerequisites is not cleared (50+ marks required)" arrow>
                <LockIcon sx={{ color: "#ffcc00", fontSize: 18, ml: "auto" }} />
              </Tooltip>
            )}
          </Box>

          <Collapse in={isHovered}>
            <Box display="flex" alignItems="center" gap={1} mb={0.3}>
              <Chip
                label={`Course ID: ${course.courseId}`}
                size="small"
                sx={{ backgroundColor: chipBg, color: chipColor }}
              />
              <IconButton
                size="small"
                sx={{ color: iconColor, borderRadius: "50%", padding: "1px" }}
                onClick={(e) => {
                  e.stopPropagation();
                  setOpen(true);
                }}
              >
                <InfoIcon fontSize="small" />
              </IconButton>
            </Box>

            <Box display="flex" alignItems="center" gap={2} mb={0.5}>
              <Box display="flex" alignItems="center" gap={1}>
                <AccessTimeIcon sx={{ fontSize: 18, color: iconColor }} />
                <Typography variant="body2" sx={{ color: textColor }}>
                  Credit Hours:{" "}
                  <strong style={{ color: strongColor }}>{course.creditHours}</strong>
                </Typography>
              </Box>
              <Box display="flex" alignItems="center" gap={1}>
                <PersonIcon sx={{ fontSize: 18, color: iconColor }} />
                <Typography variant="body2" sx={{ color: textColor }}>
                  Teacher Name:{" "}
                  <strong style={{ color: strongColor }}>{course.teacherName}</strong>
                </Typography>
              </Box>
            </Box>

            <Box
              display="flex"
              alignItems="center"
              gap={1}
              onMouseEnter={() => setExpanded(true)}
              onMouseLeave={() => setExpanded(false)}
            >
              <AccessTimeIcon sx={{ fontSize: 18, color: iconColor }} />
              <Typography component="div" variant="body2" sx={{ color: textColor }}>
                Time:{" "}
                <strong style={{ color: strongColor }}>
                  {timetable.length > 0 ? timetable.map((e) => e.time).join(", ") : "N/A"}
                </strong>

                <Collapse in={expanded}>
                  <Typography variant="body2" sx={{ color: textColor, mt: 0.5 }}>
                    Days:{" "}
                    <strong style={{ color: strongColor }}>
                      {timetable.map((e) => `${e.day} ${e.time}`).join(", ")}
                    </strong>
                  </Typography>
                </Collapse>
              </Typography>
            </Box>

            {isLocked && (
              <Box
                sx={{
                  mt: 0.5,
                  backgroundColor: "rgba(255,50,50,0.2)",
                  borderRadius: 1,
                  px: 1,
                  py: 0.3,
                }}
              >
                <Typography variant="caption" sx={{ color: "#ffeeee" }}>
                  Prerequisites not cleared
                </Typography>
              </Box>
            )}
          </Collapse>
        </CardContent>
      </Card>

      {/* Reusing the shared CourseDetailsDialog */}
      <CourseDetailsDialog
        open={open}
        onClose={() => setOpen(false)}
        course={course}
        timetable={timetable}
        department={department}
        user={user}
        StudentsData={StudentsData}
      />
    </>
  );
}

// ─────────────────────────────────────────────────────────────
// TeacherCard
// ─────────────────────────────────────────────────────────────
function TeacherCard({ teacher }) {
  const { darkMode } = useTheme();

  const cardSx = {
    borderRadius: 3,
    boxShadow: 3,
    "&:hover": { transform: "translateY(-4px)", boxShadow: 6 },
    background: darkMode ? "rgba(255,255,255,0.9)" : "#1a237e",
    color: darkMode ? "#000" : "#fff",
    width: 340,
  };

  const imageMap = {
    "../assets/teacherMale.jpg": teacherMale,
    "../assets/teacher.avif": teacherFemale,
  };

  return (
    <Card sx={cardSx}>
      <CardContent>
        <Box display="flex" alignItems="center" gap={3}>
          <Avatar
            src={imageMap[teacher.teacherProfile]}
            alt={teacher.name}
            sx={{ width: 90, height: 90 }}
          />
          <Box flex={1}>
            <Typography
              variant="h6"
              fontWeight="bold"
              sx={{ color: darkMode ? "#000" : "#fff", mb: 1 }}
            >
              {teacher.name}
            </Typography>
            <Typography variant="body2" sx={{ color: darkMode ? "#000" : "#fff", mb: 1 }}>
              <strong>Email: </strong> {teacher.email}
            </Typography>
            <Box>
              <Typography variant="body2" sx={{ color: darkMode ? "#000" : "#fff", mb: 0.5 }}>
                <strong>Subjects: </strong>
              </Typography>
              <Box>
                {teacher.subjects.map((subject, index) => (
                  <Typography
                    key={index}
                    variant="body2"
                    sx={{ color: darkMode ? "#000" : "#fff" }}
                  >
                    • {subject}
                  </Typography>
                ))}
              </Box>
            </Box>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}

export { TeacherCard };
export default CourseCard;