// React
import { useState } from "react";

// Custom Hooks & Components
import { useTheme } from "../contexts/ThemeContext";
import CourseCard, { CourseDetailsDialog } from "../components/Cart";
import Button from "../components/Button";

// Data
import StudentsData from "../Data/StudentsData.json";

// MUI Components
import {
  Box,
  Typography,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Chip,
  Snackbar,
  Alert,
  Card,
  CardContent,
  Divider,
  Tooltip,
  IconButton,
} from "@mui/material";

// MUI Icons
import InfoIcon from "@mui/icons-material/Info";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import LockIcon from "@mui/icons-material/Lock";

// Styles
import "../components/extra.css";

const lightenColor = (color, percent) => {
  if (!color) return "#cccccc";
  const num = parseInt(color.replace("#", ""), 16);
  const amt = Math.round(2.55 * percent);
  const R = (num >> 16) + amt;
  const G = ((num >> 8) & 0x00ff) + amt;
  const B = (num & 0x0000ff) + amt;
  return (
    "#" +
    (
      0x1000000 +
      (R < 255 ? (R < 1 ? 0 : R) : 255) * 0x10000 +
      (G < 255 ? (G < 1 ? 0 : G) : 255) * 0x100 +
      (B < 255 ? (B < 1 ? 0 : B) : 255)
    )
      .toString(16)
      .slice(1)
  );
};

function CourseRegister({
  user,
  schedules,
  selectedSchedule,
  setSelectedSchedule,
  plannedCourses,
  plannedTimetable,
  StudentsData,
}) {
  const { darkMode } = useTheme();

  const [selectedCourseId, setSelectedCourseId] = useState(null);
  const [selectedResultCourse, setSelectedResultCourse] = useState(null);
  const [selectedResultTimetable, setSelectedResultTimetable] = useState([]);
  const [registeredCourses, setRegisteredCourses] = useState([]);
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });

  const selectedSemester = selectedSchedule
    ? user.semesterTerms.indexOf(selectedSchedule.term) + 1
    : null;

  const currentSemesterNumber = Number(user?.semester);
  const latestSemesterNumber =
    user.semesterTerms.indexOf(schedules?.[0]?.term) + 1;
  const isCurrentOrLatestSemester =
    selectedSemester === currentSemesterNumber ||
    selectedSemester === latestSemesterNumber;

  // Get planned course IDs for the selected schedule
 const plannedCourseIds = [...new Set(plannedCourses[selectedSchedule?.name] || [])];

  // Get planned timetable entries for the selected schedule
  const plannedTimetableEntries = plannedTimetable[selectedSchedule?.name] || [];

  // Get full course objects for planned courses
  const allCourses = [...StudentsData.courses];
  const plannedFullCourses = plannedCourseIds
    .map((id) => allCourses.find((c) => c.courseId === id))
    .filter(Boolean);

  // Prerequisite check
  const checkPrerequisites = (course) => {
    if (!course.prerequisites || course.prerequisites.length === 0) {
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

  const showSnackbar = (message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
  };

  // Get semester-specific waitlist for a course
  const getSemesterWaitList = (course) => {
    const term = selectedSchedule?.term;
    if (!term) return [];
    
    // Handle both old format (flat array) and new format (object with term keys)
    if (!course.waitList) return [];
    if (Array.isArray(course.waitList)) {
      // Old format - return all entries (backward compatibility)
      return course.waitList;
    }
    // New format - return entries for the specific term
    return course.waitList[term] || [];
  };

  // Get waitlist position for current user
  const getWaitListPosition = (course) => {
    const waitList = getSemesterWaitList(course);
    const index = waitList.findIndex(
      (entry) => entry.studentId === user?.studentIdNumber
    );
    return index === -1 ? null : index + 1;
  };

  const handleRegisterCourse = (course) => {
    if (!isCurrentOrLatestSemester) {
      showSnackbar("Registration is only allowed for current/latest semester.", "error");
      return;
    }

    const prereqResult = checkPrerequisites(course);
    if (!prereqResult.passed) {
      showSnackbar(
        `Prerequisites not cleared: ${prereqResult.failedCourses
          .map((fc) => `${fc.courseName} (${fc.marks})`)
          .join(", ")}`,
        "error"
      );
      return;
    }

    if (registeredCourses.includes(course.courseId)) {
      showSnackbar("This course is already registered.", "warning");
      return;
    }

    // Check enrollment limit
    const currentEnrollment = course.registeredStudents?.length || 0;
    const maxEnrollment = course.maxEnrollment || 25;
    const term = selectedSchedule?.term;
    
    if (currentEnrollment >= maxEnrollment) {
      // Add to waitlist
      const waitListEntry = {
        studentId: user?.studentIdNumber,
        studentName: user?.name,
        date: new Date().toISOString().split('T')[0]
      };
      
      // Check if already in waitlist for this semester
      const semesterWaitList = getSemesterWaitList(course);
      const alreadyInWaitList = semesterWaitList.some(
        (entry) => entry.studentId === user?.studentIdNumber
      );
      
      if (alreadyInWaitList) {
        showSnackbar("You are already in the waitlist for this course.", "info");
        return;
      }
      
      // Add to semester-specific waitlist in the course data
      const courseIndex = StudentsData.courses.findIndex(c => c.courseId === course.courseId);
      if (courseIndex !== -1) {
        const currentWaitList = StudentsData.courses[courseIndex].waitList;
        if (Array.isArray(currentWaitList)) {
          // Convert old flat array to new semester-specific format
          StudentsData.courses[courseIndex].waitList = {
            [term]: [...currentWaitList, waitListEntry]
          };
        } else {
          // Add to existing semester-specific waitlist
          StudentsData.courses[courseIndex].waitList = {
            ...currentWaitList,
            [term]: [...(currentWaitList[term] || []), waitListEntry]
          };
        }
      }
      
      setRegisteredCourses((prev) => [...prev, course.courseId]);
      const position = getWaitListPosition(course) + 1;
      showSnackbar(
        `Course is full! You have been added to the waitlist for ${course.name} (${course.courseId}). Your position: #${position}`,
        "warning"
      );
      return;
    }

    // Register for the course
    const courseIndex = StudentsData.courses.findIndex(c => c.courseId === course.courseId);
    if (courseIndex !== -1) {
      StudentsData.courses[courseIndex].registeredStudents = [
        ...(StudentsData.courses[courseIndex].registeredStudents || []),
        user?.studentIdNumber
      ];
    }
    
    setRegisteredCourses((prev) => [...prev, course.courseId]);
    showSnackbar(`Successfully registered for ${course.name} (${course.courseId})!`, "success");
  };

  const handleUnregisterCourse = (courseId) => {
    const courseIndex = StudentsData.courses.findIndex(c => c.courseId === courseId);
    const course = allCourses.find((c) => c.courseId === courseId);
    const term = selectedSchedule?.term;
    
    if (courseIndex !== -1) {
      // Check if user is in waitlist for this semester
      const semesterWaitList = getSemesterWaitList(StudentsData.courses[courseIndex]);
      const isOnWaitList = semesterWaitList.some(
        (entry) => entry.studentId === user?.studentIdNumber
      );
      
      if (isOnWaitList) {
        // Remove from semester-specific waitlist
        const currentWaitList = StudentsData.courses[courseIndex].waitList;
        if (Array.isArray(currentWaitList)) {
          // Old format
          StudentsData.courses[courseIndex].waitList =
            currentWaitList.filter(
              (entry) => entry.studentId !== user?.studentIdNumber
            );
        } else {
          // New format - remove from specific term
          StudentsData.courses[courseIndex].waitList = {
            ...currentWaitList,
            [term]: (currentWaitList[term] || []).filter(
              (entry) => entry.studentId !== user?.studentIdNumber
            )
          };
        }
        showSnackbar(
          `Removed from waitlist for ${course?.name || courseId}.`,
          "info"
        );
      } else {
        // Remove from registered students
        StudentsData.courses[courseIndex].registeredStudents =
          StudentsData.courses[courseIndex].registeredStudents?.filter(
            (id) => id !== user?.studentIdNumber
          ) || [];
        
        // Auto-enroll first person from waitlist for this semester
        const semesterWaitList = getSemesterWaitList(StudentsData.courses[courseIndex]);
        if (semesterWaitList.length > 0) {
          const nextStudent = semesterWaitList[0];
          StudentsData.courses[courseIndex].registeredStudents = [
            ...(StudentsData.courses[courseIndex].registeredStudents || []),
            nextStudent.studentId
          ];
          
          // Remove from waitlist
          const currentWaitList = StudentsData.courses[courseIndex].waitList;
          if (Array.isArray(currentWaitList)) {
            StudentsData.courses[courseIndex].waitList =
              currentWaitList.filter(
                (entry) => entry.studentId !== nextStudent.studentId
              );
          } else {
            StudentsData.courses[courseIndex].waitList = {
              ...currentWaitList,
              [term]: (currentWaitList[term] || []).filter(
                (entry) => entry.studentId !== nextStudent.studentId
              )
            };
          }
          
          showSnackbar(
            `Unregistered from ${course?.name || courseId}. ${nextStudent.studentName} has been auto-enrolled from waitlist.`,
            "success"
          );
        } else {
          showSnackbar(
            `Unregistered from ${course?.name || courseId}.`,
            "info"
          );
        }
      }
    }
    
    // Remove from registered courses state
    setRegisteredCourses((prev) => prev.filter((id) => id !== courseId));
  };

  const openCourseDetails = (course) => {
    const tt = plannedTimetableEntries.filter((e) => e.subjectId === course.courseId);
    setSelectedResultCourse(course);
    setSelectedResultTimetable(tt);
  };

  const subjectColors = {};
  const colorPalette = [
    "#FF5733", "#33FF57", "#3357FF", "#F033FF",
    "#FF8C33", "#33FFF8", "#8C33FF", "#FF338C",
  ];
  plannedFullCourses.forEach((course, index) => {
    if (!subjectColors[course.courseId]) {
      subjectColors[course.courseId] = colorPalette[index % colorPalette.length];
    }
  });

  const totalCreditHours = plannedFullCourses.reduce(
    (sum, c) => sum + (c.creditHours || 0),
    0
  );

  return (
    <>
      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          variant="filled"
          sx={{ width: "100%", fontFamily: "inherit" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>

      {/* Course Details Dialog */}
      <CourseDetailsDialog
        open={!!selectedResultCourse}
        onClose={() => setSelectedResultCourse(null)}
        course={selectedResultCourse}
        timetable={selectedResultTimetable}
        department={user.department}
        user={user}
        StudentsData={StudentsData}
        selectedSchedule={selectedSchedule}
      />

      <Box
        sx={{
          minHeight: "70vh",
          width: "97%",
          padding: "32px 5px 32px 32px",
          backgroundColor: darkMode ? "#1976d2" : "#f5f5f5",
        }}
      >
        <Typography
          variant="h5"
          mb={3}
          sx={{
            color: darkMode ? "#fff" : "#1a237e",
            fontWeight: "bold",
            fontSize: "22px",
          }}
        >
          Course Registration
        </Typography>

        {/* Semester Selector */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            mb: 3,
            color: darkMode ? "#fff" : "#1a237e",
            fontSize: "14px",
            fontWeight: "bold",
          }}
        >
          <span>Registering for:</span>
          <FormControl sx={{ minWidth: 200, height: 36 }} size="small">
            <InputLabel
              id="register-semester-label"
              style={{ color: darkMode ? "#fff" : "#1a237e" }}
            >
              Select Schedule
            </InputLabel>
            <Select
              style={{ color: darkMode ? "#fff" : "#1a237e" }}
              labelId="register-semester-label"
              value={selectedSchedule?.name || ""}
              label="Select Schedule"
              IconComponent={() => null}
              onChange={(e) => {
                const selectedName = e.target.value;
                const schedule = schedules.find((s) => s.name === selectedName);
                setSelectedSchedule(schedule);
              }}
            >
              {schedules.map((s) => (
                <MenuItem key={s.name} value={s.name}>
                  {s.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          {selectedSchedule && (
            <Chip
              label={`${plannedFullCourses.length} courses | ${totalCreditHours} credit hours`}
              size="small"
              sx={{
                backgroundColor: "#1a237e",
                color: "white",
                fontWeight: 600,
              }}
            />
          )}
        </Box>

        {!selectedSchedule ? (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "300px",
              backgroundColor: "white",
              borderRadius: 2,
            }}
          >
            <Typography sx={{ color: "#888", fontSize: "16px" }}>
              Please select a schedule to view and register for courses.
            </Typography>
          </Box>
        ) : plannedFullCourses.length === 0 ? (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "300px",
              backgroundColor: "white",
              borderRadius: 2,
            }}
          >
            <Typography sx={{ color: "#888", fontSize: "16px" }}>
              No courses planned for this schedule. Go to Time Table to plan your schedule first.
            </Typography>
          </Box>
        ) : (
          <Box sx={{ display: "flex", gap: 3, flexWrap: "wrap" }}>
            {/* Left: Course Cards */}
            <Box sx={{ flex: 2, minWidth: 0 }}>
              <Box
                sx={{
                  backgroundColor: "white",
                  borderRadius: 2,
                  p: 2,
                }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: "bold",
                    color: "#1a237e",
                    mb: 2,
                    fontSize: "16px",
                  }}
                >
                  Planned Courses — {selectedSchedule?.term}
                </Typography>

                <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                   {plannedFullCourses.map((course) => {
                      const prereqResult = checkPrerequisites(course);
                      const prereqOk = prereqResult.passed;
                      const isRegistered = registeredCourses.includes(course.courseId);
                      const currentEnrollment = course.registeredStudents?.length || 0;
                      const maxEnrollment = course.maxEnrollment || 25;
                      const isFull = currentEnrollment >= maxEnrollment;
                      const semesterWaitList = getSemesterWaitList(course);
                      const isOnWaitList = semesterWaitList.some(
                        (entry) => entry.studentId === user?.studentIdNumber
                      );
                      const waitListPosition = getWaitListPosition(course);
                      const timetable = plannedTimetableEntries.filter(
                        (e) => e.subjectId === course.courseId
                      );

                     return (
                       <Card
                         key={course.courseId}
                         sx={{
                           display: "flex",
                           flexDirection: "row",
                           alignItems: "center",
                           borderRadius: 2,
                           boxShadow: 2,
                           border: isRegistered
                             ? "2px solid #4caf50"
                             : isOnWaitList
                             ? "2px solid #ff9800"
                             : "1px solid #e0e0e0",
                           transition: "all 0.2s",
                           "&:hover": {
                             boxShadow: 4,
                           },
                         }}
                       >
                        {/* Color indicator */}
                        <Box
                          sx={{
                            width: 8,
                            height: "100%",
                            minHeight: 80,
                            backgroundColor:
                              subjectColors[course.courseId] || "#ccc",
                            borderRadius: "2px 0 0 2px",
                          }}
                        />

                        <CardContent sx={{ flex: 1, py: 1.5, px: 2 }}>
                          <Box
                            display="flex"
                            alignItems="center"
                            gap={1}
                            mb={0.5}
                          >
                            <Typography
                              variant="subtitle1"
                              fontWeight="bold"
                              sx={{ color: "#1a237e", fontSize: "15px" }}
                            >
                              {course.name}
                            </Typography>
                            <Chip
                              label={course.courseId}
                              size="small"
                              sx={{
                                backgroundColor: "#f0f0f0",
                                color: "#555",
                                fontSize: "11px",
                                height: "20px",
                              }}
                            />
                            {course.compulsory && (
                              <Chip
                                label="Compulsory"
                                size="small"
                                sx={{
                                  backgroundColor: "#1a237e",
                                  color: "white",
                                  fontSize: "10px",
                                  height: "18px",
                                }}
                              />
                            )}
                            {isRegistered && !isOnWaitList && (
                               <Chip
                                 icon={<CheckCircleIcon sx={{ fontSize: 14 }} />}
                                 label="Registered"
                                 size="small"
                                 sx={{
                                   backgroundColor: "#e8f5e9",
                                   color: "#2e7d32",
                                   fontSize: "10px",
                                   height: "18px",
                                 }}
                               />
                             )}
                             {isOnWaitList && (
                                <Chip
                                  label={`Waitlisted #${waitListPosition}`}
                                  size="small"
                                  sx={{
                                    backgroundColor: "#fff3e0",
                                    color: "#ff9800",
                                    fontSize: "10px",
                                    height: "18px",
                                  }}
                                />
                              )}
                            {!prereqOk && !isRegistered && (
                              <Tooltip
                                title={`Prerequisites not cleared: ${prereqResult.failedCourses
                                  .map((fc) => `${fc.courseName} (${fc.marks})`)
                                  .join(", ")}`}
                                arrow
                              >
                                <LockIcon
                                  sx={{ color: "#ff9800", fontSize: 18, ml: "auto" }}
                                />
                              </Tooltip>
                            )}
                          </Box>

                          <Box
                             display="flex"
                             alignItems="center"
                             gap={3}
                             sx={{ fontSize: "13px", color: "#555" }}
                           >
                             <Box display="flex" alignItems="center" gap={0.5}>
                               <Typography sx={{ fontSize: "13px" }}>
                                 <strong>Instructor:</strong> {course.teacherName}
                               </Typography>
                             </Box>
                             <Box display="flex" alignItems="center" gap={0.5}>
                               <Typography sx={{ fontSize: "13px" }}>
                                 <strong>Credits:</strong> {course.creditHours}
                               </Typography>
                             </Box>
                             <Box display="flex" alignItems="center" gap={0.5}>
                               <Typography sx={{ fontSize: "13px" }}>
                                 <strong>Type:</strong>{" "}
                                 {course.compulsory ? "Compulsory" : "Elective"}
                               </Typography>
                             </Box>
                             <Box display="flex" alignItems="center" gap={0.5}>
                               <Typography sx={{ fontSize: "13px" }}>
                                 <strong>Enrollment:</strong>{" "}
                                 <span style={{ color: isFull ? "#f44336" : "#333" }}>
                                   {currentEnrollment}/{maxEnrollment}
                                 </span>
                                 {isFull && (
                                   <span style={{ color: "#ff9800", marginLeft: "4px" }}>
                                     ({semesterWaitList.length} waitlisted)
                                   </span>
                                 )}
                               </Typography>
                             </Box>
                           </Box>

                          {timetable.length > 0 && (
                            <Box
                              sx={{
                                mt: 0.5,
                                fontSize: "12px",
                                color: "#777",
                              }}
                            >
                              <strong>Schedule:</strong>{" "}
                              {timetable
                                .map((e) => `${e.day} ${e.time}`)
                                .join(", ")}
                            </Box>
                          )}
                        </CardContent>

                        {/* Action Buttons */}
                        <Box
                          sx={{
                            display: "flex",
                            flexDirection: "column",
                            gap: 0.5,
                            p: 1.5,
                            justifyContent: "center",
                          }}
                        >
                          <Tooltip title="View Details" arrow>
                            <IconButton
                              size="small"
                              onClick={() => openCourseDetails(course)}
                              sx={{
                                color: "#1a237e",
                                "&:hover": { backgroundColor: "#e8eaf6" },
                              }}
                            >
                              <InfoIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>

                          {isRegistered && !isOnWaitList ? (
                             <Button
                               onClick={() => handleUnregisterCourse(course.courseId)}
                               style={{
                                 color: "white",
                                 backgroundColor: "#b71313ff",
                                 padding: "4px 12px",
                                 fontSize: "11px",
                                 borderRadius: "4px",
                                 border: "none",
                                 cursor: "pointer",
                                 whiteSpace: "nowrap",
                               }}
                             >
                               Unregister
                             </Button>
                           ) : isOnWaitList ? (
                             <Button
                               onClick={() => handleUnregisterCourse(course.courseId)}
                               style={{
                                 color: "white",
                                 backgroundColor: "#ff9800",
                                 padding: "4px 12px",
                                 fontSize: "11px",
                                 borderRadius: "4px",
                                 border: "none",
                                 cursor: "pointer",
                                 whiteSpace: "nowrap",
                               }}
                             >
                               Leave Waitlist
                             </Button>
                           ) : (
                             <Button
                               onClick={() => handleRegisterCourse(course)}
                               disabled={!prereqOk || !isCurrentOrLatestSemester}
                               style={{
                                 color: "white",
                                 backgroundColor: prereqOk && isCurrentOrLatestSemester
                                   ? "#1a237e"
                                   : "#bdbdbd",
                                 padding: "4px 12px",
                                 fontSize: "11px",
                                 borderRadius: "4px",
                                 border: "none",
                                 cursor:
                                   prereqOk && isCurrentOrLatestSemester
                                     ? "pointer"
                                     : "not-allowed",
                                 whiteSpace: "nowrap",
                                }}
                             >
                               {!isCurrentOrLatestSemester
                                 ? "Not Available"
                                 : !prereqOk
                                 ? "Locked"
                                 : isFull
                                 ? "Join Waitlist"
                                 : "Register"}
                             </Button>
                           )
                           }
                         </Box>
                      </Card>
                    );
                  })}
                </Box>
              </Box>
            </Box>

            {/* Right: Summary Panel */}
            <Box sx={{ flex: 1, minWidth: 280 }}>
              <Card
                sx={{
                  borderRadius: 2,
                  boxShadow: 2,
                  position: "sticky",
                  top: 20,
                }}
              >
                <CardContent sx={{ p: 2 }}>
                  <Typography
                    variant="h6"
                    fontWeight="bold"
                    sx={{ color: "#1a237e", mb: 1.5, fontSize: "15px" }}
                  >
                    Registration Summary
                  </Typography>

                  <Divider sx={{ mb: 1.5 }} />

                  <Box sx={{ mb: 1.5 }}>
                    <Typography sx={{ fontSize: "13px", color: "#555", mb: 0.5 }}>
                      <strong>Schedule:</strong> {selectedSchedule?.term}
                    </Typography>
                    <Typography sx={{ fontSize: "13px", color: "#555", mb: 0.5 }}>
                      <strong>Total Courses:</strong> {plannedFullCourses.length}
                    </Typography>
                    <Typography sx={{ fontSize: "13px", color: "#555", mb: 0.5 }}>
                      <strong>Total Credit Hours:</strong> {totalCreditHours}
                    </Typography>
                    <Typography sx={{ fontSize: "13px", color: "#555", mb: 0.5 }}>
                      <strong>Registered:</strong> {registeredCourses.length} / {plannedFullCourses.length}
                    </Typography>
                  </Box>

                  {/* Progress bar */}
                  <Box
                    sx={{
                      width: "100%",
                      height: 8,
                      backgroundColor: "#e0e0e0",
                      borderRadius: 4,
                      mb: 1.5,
                      overflow: "hidden",
                    }}
                  >
                    <Box
                      sx={{
                        width: `${plannedFullCourses.length > 0 ? (registeredCourses.length / plannedFullCourses.length) * 100 : 0}%`,
                        height: "100%",
                        backgroundColor: "#4caf50",
                        borderRadius: 4,
                        transition: "width 0.3s ease",
                      }}
                    />
                  </Box>

                  <Divider sx={{ mb: 1.5 }} />

                  {/* Registered courses list */}
                  <Typography
                    variant="subtitle2"
                    fontWeight="bold"
                    sx={{ color: "#1a237e", mb: 1, fontSize: "13px" }}
                  >
                    Registered Courses
                  </Typography>

                  {registeredCourses.length === 0 ? (
                     <Typography sx={{ fontSize: "12px", color: "#888", fontStyle: "italic" }}>
                       No courses registered yet.
                     </Typography>
                   ) : (
                     <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
                       {registeredCourses.map((courseId) => {
                           const course = allCourses.find((c) => c.courseId === courseId);
                           if (!course) return null;
                           const semesterWaitList = getSemesterWaitList(course);
                           const isOnWaitList = semesterWaitList.some(
                             (entry) => entry.studentId === user?.studentIdNumber
                           );
                           const waitListPosition = getWaitListPosition(course);
                           return (
                             <Box
                               key={courseId}
                               sx={{
                                 display: "flex",
                                 alignItems: "center",
                                 gap: 1,
                                 p: 0.75,
                                 backgroundColor: isOnWaitList ? "#fff3e0" : "#e8f5e9",
                                 borderRadius: 1,
                               }}
                             >
                               {isOnWaitList ? (
                                 <CancelIcon sx={{ color: "#ff9800", fontSize: 16 }} />
                               ) : (
                                 <CheckCircleIcon
                                   sx={{ color: "#4caf50", fontSize: 16 }}
                                 />
                               )}
                               <Box sx={{ flex: 1 }}>
                                 <Typography sx={{ fontSize: "12px", fontWeight: 600, color: "#1a237e" }}>
                                   {course.name}
                                 </Typography>
                                 <Typography sx={{ fontSize: "11px", color: "#555" }}>
                                   {courseId} | {course.creditHours} CR
                                   {isOnWaitList && ` (Waitlisted #${waitListPosition})`}
                                 </Typography>
                               </Box>
                             </Box>
                           );
                         })}
                     </Box>
                   )}

                  {/* Unregistered courses list */}
                  {registeredCourses.length < plannedFullCourses.length && (
                    <>
                      <Typography
                        variant="subtitle2"
                        fontWeight="bold"
                        sx={{ color: "#b71313ff", mb: 1, mt: 1.5, fontSize: "13px" }}
                      >
                        Pending Registration
                      </Typography>
                      <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
                        {plannedFullCourses
                          .filter((c) => !registeredCourses.includes(c.courseId))
                          .map((course) => {
                            const prereqResult = checkPrerequisites(course);
                            const prereqOk = prereqResult.passed;
                            return (
                              <Box
                                key={course.courseId}
                                sx={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 1,
                                  p: 0.75,
                                  backgroundColor: prereqOk ? "#fff3e0" : "#ffebee",
                                  borderRadius: 1,
                                }}
                              >
                                {prereqOk ? (
                                  <CancelIcon sx={{ color: "#ff9800", fontSize: 16 }} />
                                ) : (
                                  <LockIcon sx={{ color: "#f44336", fontSize: 16 }} />
                                )}
                                <Box sx={{ flex: 1 }}>
                                  <Typography sx={{ fontSize: "12px", fontWeight: 600, color: "#1a237e" }}>
                                    {course.name}
                                  </Typography>
                                  <Typography sx={{ fontSize: "11px", color: "#555" }}>
                                    {course.courseId} | {course.creditHours} CR
                                  </Typography>
                                </Box>
                              </Box>
                            );
                          })}
                      </Box>
                    </>
                  )}
                </CardContent>
              </Card>
            </Box>
          </Box>
        )}
      </Box>
    </>
  );
}

export default CourseRegister;