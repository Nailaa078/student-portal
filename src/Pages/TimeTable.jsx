// React
import { useState, useEffect, useRef } from "react";

// Custom Hooks & Components
import { useTheme } from "../contexts/ThemeContext";
import CourseCard from "../components/Cart";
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
  TextField,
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
  Checkbox,
  FormControlLabel,
  Card,
  CardContent,
  Link,
  Chip,
  Snackbar,
  Alert,
  IconButton,
  Divider,
  Tooltip,
} from "@mui/material";

// MUI Icons
import CloseIcon from "@mui/icons-material/Close";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import InfoIcon from "@mui/icons-material/Info";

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

function TimeTable({ user }) {
  const { darkMode } = useTheme();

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
  const [courseNumber, setCourseNumber] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalSemester, setModalSemester] = useState(semesterOptions[0]?.term || "");
  const [scheduleName, setScheduleName] = useState("");
  const [isSearchDialogOpen, setIsSearchDialogOpen] = useState(false);
  const [courseCode, setCourseCode] = useState("");
  const [courseName, setCourseName] = useState("");
  const [instructorName, setInstructorName] = useState("");
  const [selectedDays, setSelectedDays] = useState([]);
  const [fromHour, setFromHour] = useState("");
  const [fromMin, setFromMin] = useState("");
  const [fromAmpm, setFromAmpm] = useState("AM");
  const [toHour, setToHour] = useState("");
  const [toMin, setToMin] = useState("");
  const [toAmpm, setToAmpm] = useState("AM");
  const [plannedCourses, setPlannedCourses] = useState({});
  const [plannedTimetable, setPlannedTimetable] = useState({});
  const [selectedCourseId, setSelectedCourseId] = useState(null);
  const [isPlanningNew, setIsPlanningNew] = useState(false);
  const [additionalCourses, setAdditionalCourses] = useState([]);
  const [additionalTimetable, setAdditionalTimetable] = useState([]);

  // Main search results dialog
  const [searchResults, setSearchResults] = useState([]);
  const [isResultsDialogOpen, setIsResultsDialogOpen] = useState(false);

  // Instructor search dialog states
  const [isInstructorSearchDialogOpen, setIsInstructorSearchDialogOpen] = useState(false);
  const [instructorSearchTerm, setInstructorSearchTerm] = useState("");
  const [instructorSearchResults, setInstructorSearchResults] = useState([]);

  // Snackbar / alert state for prerequisite errors
  const [prereqAlert, setPrereqAlert] = useState({ open: false, message: "" });

  // ── NEW: Course Details dialog (opened by clicking a result row) ──
  const [selectedResultCourse, setSelectedResultCourse] = useState(null);
  const [selectedResultTimetable, setSelectedResultTimetable] = useState([]);

  // ─────────────────────────────────────────────────────────────
  // Prerequisites check
  // ─────────────────────────────────────────────────────────────
  const checkPrerequisites = (course) => {
    if (!course.prerequisites || course.prerequisites.length === 0) {
      return { passed: true };
    }
    const studentResult = StudentsData.results.find(
      (r) => r.studentId === user?.studentId || r.name === user?.name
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

  const showPrereqAlert = (failedCourses) => {
    const courseList = failedCourses
      .map((fc) => `• ${fc.courseName} (${fc.courseId}) — Marks: ${fc.marks}`)
      .join("\n");
    setPrereqAlert({
      open: true,
      message: `Prerequisites are not cleared (50+ marks required)\n${courseList}`,
    });
  };

  const selectedSemester = selectedSchedule
    ? user.semesterTerms.indexOf(selectedSchedule.term) + 1
    : null;

  const latestSemesterNumber =
    user.semesterTerms.indexOf(semesterOptions[0]?.term) + 1;
  const currentSemesterNumber = Number(user?.semester);
  const isCurrentOrLatestSemester =
    selectedSemester === currentSemesterNumber ||
    selectedSemester === latestSemesterNumber;

  const allCourses = [...StudentsData.courses, ...additionalCourses];
  const filteredCourses = allCourses.filter(
    (course) => course.semester === selectedSemester
  );

  const compulsoryCourses = filteredCourses.filter((c) => c.compulsory === true);
  const nonCompulsoryCourses = filteredCourses.filter((c) => c.compulsory === false);

  const baseTimetable = [...StudentsData.timetable, ...additionalTimetable];

  const compulsoryCourseIds = compulsoryCourses.map((c) => c.courseId);
  const compulsoryTimetableEntries = baseTimetable.filter((entry) =>
    compulsoryCourseIds.includes(entry.subjectId)
  );

  const filteredTimetable =
    selectedSchedule?.name === selectedSchedule?.term
      ? selectedSemester === latestSemesterNumber
        ? [
            ...compulsoryTimetableEntries,
            ...(plannedTimetable[selectedSchedule?.name] || []),
          ]
        : baseTimetable.filter((entry) =>
            filteredCourses.some((course) => course.courseId === entry.subjectId)
          )
      : plannedTimetable[selectedSchedule?.name] || [];

  const initializedSchedulesRef = useRef(new Set());

  useEffect(() => {
    if (!selectedSchedule) return;
    const scheduleKey = selectedSchedule.name;
    if (initializedSchedulesRef.current.has(scheduleKey)) return;
    initializedSchedulesRef.current.add(scheduleKey);

    if (isCurrentOrLatestSemester) {
      const cIds = compulsoryCourses.map((c) => c.courseId);
      const cEntries = baseTimetable.filter((entry) =>
        cIds.includes(entry.subjectId)
      );
      setPlannedCourses((prev) => ({
        ...prev,
        [scheduleKey]: [...(prev[scheduleKey] || []), ...cIds],
      }));
      setPlannedTimetable((prev) => ({
        ...prev,
        [scheduleKey]: [...(prev[scheduleKey] || []), ...cEntries],
      }));
    } else {
      setPlannedCourses((prev) => ({
        ...prev,
        [scheduleKey]: filteredCourses.map((c) => c.courseId),
      }));
    }
  }, [
    selectedSchedule,
    isCurrentOrLatestSemester,
    compulsoryCourses,
    baseTimetable,
    filteredCourses,
  ]);

  const times = [
    "08:00-09:00",
    "09:00-10:00",
    "10:00-11:00",
    "11:00-12:00",
    "12:00-13:00",
  ];
  const uniqueDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  const dayMap = {
    M: "Monday",
    T: "Tuesday",
    W: "Wednesday",
    Th: "Thursday",
    Fri: "Friday",
  };

  const timesOverlap = (time1, time2) => {
    const parseTime = (t) => {
      const [start, end] = t.split("-");
      const [sH, sM] = start.split(":").map(Number);
      const [eH, eM] = end.split(":").map(Number);
      return { start: sH * 60 + sM, end: eH * 60 + eM };
    };
    const t1 = parseTime(time1);
    const t2 = parseTime(time2);
    return t1.start < t2.end && t2.start < t1.end;
  };

  const subjectColors = {};
  const colorPalette = [
    "#FF5733", "#33FF57", "#3357FF", "#F033FF",
    "#FF8C33", "#33FFF8", "#8C33FF", "#FF338C",
  ];
  filteredCourses.forEach((course, index) => {
    if (!subjectColors[course.courseId]) {
      subjectColors[course.courseId] = colorPalette[index % colorPalette.length];
    }
  });

  const resetSearchFields = () => {
    setCourseCode("");
    setCourseName("");
    setInstructorName("");
    setSelectedDays([]);
    setFromHour("");
    setFromMin("");
    setFromAmpm("AM");
    setToHour("");
    setToMin("");
    setToAmpm("AM");
  };

  const formatTime = (hour, min, ampm) => {
    let h = parseInt(hour);
    if (ampm === "PM" && h !== 12) h += 12;
    if (ampm === "AM" && h === 12) h = 0;
    return `${h.toString().padStart(2, "0")}:${(min || "00").padStart(2, "0")}`;
  };

  const addCourseFromSearch = (course) => {
    const prereqResult = checkPrerequisites(course);
    if (!prereqResult.passed) {
      showPrereqAlert(prereqResult.failedCourses);
      setIsSearchDialogOpen(false);
      setIsResultsDialogOpen(false);
      return;
    }

    const startTime = formatTime(fromHour, fromMin, fromAmpm);
    const endTime = formatTime(toHour, toMin, toAmpm);
    const timeString = `${startTime}-${endTime}`;

    setPlannedCourses((prev) => ({
      ...prev,
      [selectedSchedule.name]: [
        ...(prev[selectedSchedule.name] || []),
        course.courseId,
      ],
    }));

    const newEntries = selectedDays.map((day) => ({
      subjectId: course.courseId,
      subject: course.name,
      teacher: course.teacherName,
      day: dayMap[day],
      time: timeString,
    }));

    setPlannedTimetable((prev) => ({
      ...prev,
      [selectedSchedule.name]: [
        ...(prev[selectedSchedule.name] || []),
        ...newEntries,
      ],
    }));

    resetSearchFields();
    setIsSearchDialogOpen(false);
    setIsResultsDialogOpen(false);
  };

  // Instructor search — partial match
  const handleInstructorSearch = () => {
    const term = instructorSearchTerm.trim().toLowerCase();
    if (!term) {
      alert("Please enter an instructor name to search.");
      return;
    }
    const results = filteredCourses.filter((c) =>
      c.teacherName.toLowerCase().includes(term)
    );
    setInstructorSearchResults(results);
    if (results.length === 0) {
      alert("No courses found for this instructor. Please refine your search.");
    }
  };

  // Instructor result select — fill main search fields
  const handleInstructorResultSelect = (course) => {
    setCourseCode(course.courseId);
    setCourseName(course.name);
    setInstructorName(course.teacherName);
    setInstructorSearchResults([]);
    setInstructorSearchTerm("");
    setIsInstructorSearchDialogOpen(false);
  };

  // ── Helper: open course details dialog from a result row ──
  const openCourseDetails = (course) => {
    const tt = baseTimetable.filter((e) => e.subjectId === course.courseId);
    setSelectedResultCourse(course);
    setSelectedResultTimetable(tt);
  };

  return (
    <>
      {/* Prerequisite Alert Snackbar */}
      <Snackbar
        open={prereqAlert.open}
        autoHideDuration={6000}
        onClose={() => setPrereqAlert({ open: false, message: "" })}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={() => setPrereqAlert({ open: false, message: "" })}
          severity="error"
          variant="filled"
          sx={{ width: "100%", whiteSpace: "pre-line", fontFamily: "inherit" }}
        >
          {prereqAlert.message}
        </Alert>
      </Snackbar>

      <Box
        className="coursesCard"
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
          sx={{ color: darkMode ? "#fff" : "#1a237e", fontWeight: "bold", fontSize: "22px" }}
        >
          Plan Course Schedule
        </Typography>

        <Box sx={{ display: "flex", gap: 2 }}>
          {/* Left: Timetable Grid */}
          <Box flex={2}>
            <div style={{ backgroundColor: "white" }}>
              <Box
                sx={{
                  padding: "8px",
                  border: darkMode ? "1px solid white" : "1px solid #1a237e",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 1,
                    padding: "4px",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                      color: "#1a237e !important",
                      fontSize: "14px",
                      fontWeight: "bold",
                    }}
                  >
                    Viewing plan for {selectedSchedule?.term || "no selection"}:
                    <FormControl sx={{ minWidth: 150, height: 30 }} size="small">
                      <InputLabel id="semester-label" style={{ color: "#1a237e" }}>
                        Select Semester
                      </InputLabel>
                      <Select
                        style={{ color: "#1a237e" }}
                        labelId="semester-label"
                        value={selectedSchedule?.name || ""}
                        label="Select Semester"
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
                  </Box>

                  <Box sx={{ display: "flex" }}>
                    <Button
                      disabled={!isCurrentOrLatestSemester}
                      onClick={() => {
                        setIsPlanningNew(true);
                        setIsModalOpen(true);
                      }}
                      style={{
                        color: !isCurrentOrLatestSemester ? "#fe3434ff" : "red",
                        opacity: !isCurrentOrLatestSemester ? 0.5 : 1,
                        textDecoration: "underline",
                        border: "none",
                        backgroundColor: "transparent",
                      }}
                    >
                      Plan new schedule
                    </Button>

                    <Button
                      disabled={
                        !isCurrentOrLatestSemester ||
                        !selectedSchedule ||
                        selectedSchedule.name === selectedSchedule.term
                      }
                      onClick={() => {
                        if (
                          selectedSchedule &&
                          selectedSchedule.name !== selectedSchedule.term
                        ) {
                          const newSchedules = schedules.filter(
                            (s) => s.name !== selectedSchedule.name
                          );
                          setSchedules(newSchedules);
                          setSelectedSchedule(newSchedules[0] || null);
                          setPlannedCourses((prev) => {
                            const updated = { ...prev };
                            delete updated[selectedSchedule.name];
                            return updated;
                          });
                          setPlannedTimetable((prev) => {
                            const updated = { ...prev };
                            delete updated[selectedSchedule.name];
                            return updated;
                          });
                        }
                      }}
                      style={{
                        color:
                          !isCurrentOrLatestSemester ||
                          !selectedSchedule ||
                          selectedSchedule.name === selectedSchedule.term
                            ? "#fe3434ff"
                            : "red",
                        opacity:
                          !isCurrentOrLatestSemester ||
                          !selectedSchedule ||
                          selectedSchedule.name === selectedSchedule.term
                            ? 0.5
                            : 1,
                        textDecoration: "underline",
                        border: "none",
                        backgroundColor: "transparent",
                      }}
                    >
                      Delete this planned schedule
                    </Button>
                  </Box>
                </Box>

                <hr style={{ border: "0.5px solid #1a237e" }} />

                <TableContainer component={Paper}>
                  <Table className="courses-table">
                    <TableHead>
                      <TableRow>
                        <TableCell
                          sx={{
                            border: "1px solid #ccc",
                            width: "16.67%",
                            textAlign: "center",
                            padding: "8px",
                          }}
                        >
                          {" "}
                        </TableCell>
                        {uniqueDays.map((day) => (
                          <TableCell
                            key={day}
                            sx={{
                              border: "1px solid #ccc",
                              width: "16.67%",
                              textAlign: "center",
                              padding: "8px",
                            }}
                          >
                            {day}
                          </TableCell>
                        ))}
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {times.map((time) => (
                        <TableRow key={time}>
                          <TableCell
                            sx={{
                              border: "1px solid #ccc",
                              textAlign: "center",
                              padding: "8px",
                            }}
                          >
                            {time}
                          </TableCell>
                          {uniqueDays.map((day) => {
                            const entry = filteredTimetable.find(
                              (e) => timesOverlap(e.time, time) && e.day === day
                            );
                            return (
                              <TableCell
                                key={day}
                                sx={{
                                  border: "1px solid #ccc",
                                  textAlign: "center",
                                  padding: "10px",
                                }}
                              >
                                {entry ? (
                                  <Box
                                    sx={{
                                      backgroundColor: subjectColors[entry.subjectId],
                                      p: "10px",
                                      borderRadius: 1,
                                      color: "white",
                                      textAlign: "center",
                                      ...(entry.subjectId === selectedCourseId
                                        ? { border: "2px dashed black" }
                                        : {}),
                                    }}
                                  >
                                    {entry.subject}
                                    <br />({entry.subjectId})
                                  </Box>
                                ) : null}
                              </TableCell>
                            );
                          })}
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Box>
            </div>
          </Box>

          {/* Right: Course Cards / Add Card */}
          <Box flex={1} key={selectedSchedule?.term}>
            {(() => {
              const showAddCard =
                isPlanningNew ||
                (selectedSchedule &&
                  selectedSchedule.name !== selectedSchedule.term);
              return selectedSchedule && !showAddCard ? (
                <Box
                  sx={{
                    maxWidth: 400,
                    mr: 2,
                    ml: 2,
                    mb: 2,
                    maxHeight: "400px",
                    overflowY: "auto",
                  }}
                >
                  {/* Compulsory Courses */}
                  {compulsoryCourses.length > 0 && (
                    <>
                      <Typography
                        variant="subtitle2"
                        sx={{ color: "#1a237e", fontWeight: "bold", mb: 1, mt: 1 }}
                      >
                        Compulsory Courses
                      </Typography>
                      {compulsoryCourses.map((course) => {
                        const timetable = baseTimetable.filter(
                          (entry) => entry.subjectId === course.courseId
                        );
                        return (
                          <div key={course.courseId} style={{ marginBottom: "8px" }}>
                            <CourseCard
                              course={course}
                              color={
                                selectedCourseId === course.courseId
                                  ? subjectColors[course.courseId]
                                  : lightenColor(subjectColors[course.courseId], 40)
                              }
                              selected={selectedCourseId === course.courseId}
                              timetable={timetable}
                              onAdd={null}
                              isAdded={true}
                              onSelect={() => setSelectedCourseId(course.courseId)}
                              department={user.department}
                            />
                          </div>
                        );
                      })}
                    </>
                  )}

                  {/* Elective Courses */}
                  {nonCompulsoryCourses.length > 0 && (
                    <>
                      <Typography
                        variant="subtitle2"
                        sx={{ color: "#1a237e", fontWeight: "bold", mb: 1, mt: 1 }}
                      >
                        Elective Courses
                      </Typography>
                      {nonCompulsoryCourses.map((course) => {
                        const timetable = baseTimetable.filter(
                          (entry) => entry.subjectId === course.courseId
                        );
                        const isAdded = plannedCourses[selectedSchedule.name]?.includes(
                          course.courseId
                        );
                        const prereqResult = checkPrerequisites(course);
                        const prereqPassed = prereqResult.passed;

                        return (
                          <div key={course.courseId} style={{ marginBottom: "8px" }}>
                            <CourseCard
                              course={course}
                              color={
                                selectedCourseId === course.courseId
                                  ? subjectColors[course.courseId]
                                  : lightenColor(subjectColors[course.courseId], 40)
                              }
                              selected={selectedCourseId === course.courseId}
                              timetable={timetable}
                              onAdd={
                                isCurrentOrLatestSemester && prereqPassed
                                  ? () => {
                                      setPlannedCourses((prev) => ({
                                        ...prev,
                                        [selectedSchedule.name]: [
                                          ...(prev[selectedSchedule.name] || []),
                                          course.courseId,
                                        ],
                                      }));
                                      const timetableEntries = baseTimetable.filter(
                                        (entry) => entry.subjectId === course.courseId
                                      );
                                      setPlannedTimetable((prev) => ({
                                        ...prev,
                                        [selectedSchedule.name]: [
                                          ...(prev[selectedSchedule.name] || []),
                                          ...timetableEntries,
                                        ],
                                      }));
                                    }
                                  : isCurrentOrLatestSemester && !prereqPassed
                                  ? () => {
                                      showPrereqAlert(prereqResult.failedCourses);
                                    }
                                  : null
                              }
                              isAdded={isAdded}
                              onSelect={() => setSelectedCourseId(course.courseId)}
                              department={user.department}
                            />
                          </div>
                        );
                      })}
                    </>
                  )}
                </Box>
              ) : (
                <Card sx={{ maxWidth: 400, mr: 2, ml: 2, mb: 2 }}>
                  <CardContent sx={{ p: 0 }}>
                    <Typography
                      variant="h6"
                      component="div"
                      fontWeight="bold"
                      backgroundColor="#dbd8d8"
                      color="black"
                      fontSize="15px"
                      sx={{ m: 0, p: 1.5 }}
                    >
                      Add course to planned schedule
                    </Typography>
                    <Box sx={{ p: 1.5, fontSize: "13px" }}>
                      <Button
                        onClick={() => setIsSearchDialogOpen(true)}
                        style={{
                          color: "red",
                          textDecoration: "underline",
                          border: "none",
                          padding: 0,
                          backgroundColor: "transparent",
                          fontSize: "13px",
                        }}
                      >
                        Search for a course to add
                      </Button>
                      , or type the course number below and click 'Add'
                    </Box>
                    <TextField
                      value={courseNumber}
                      onChange={(e) => setCourseNumber(e.target.value)}
                      sx={{
                        width: "50%",
                        "& .MuiInputBase-root": { height: "32px" },
                        ml: 1,
                      }}
                    />
                    <Button
                      onClick={() => {
                        const course = StudentsData.courses.find(
                          (c) => c.courseId === courseNumber.trim()
                        );
                        if (course && course.semester === selectedSemester) {
                          const prereqResult = checkPrerequisites(course);
                          if (!prereqResult.passed) {
                            showPrereqAlert(prereqResult.failedCourses);
                            return;
                          }
                          setPlannedCourses((prev) => ({
                            ...prev,
                            [selectedSchedule.name]: [
                              ...(prev[selectedSchedule.name] || []),
                              course.courseId,
                            ],
                          }));
                          const timetableEntries = baseTimetable.filter(
                            (entry) => entry.subjectId === course.courseId
                          );
                          setPlannedTimetable((prev) => ({
                            ...prev,
                            [selectedSchedule.name]: [
                              ...(prev[selectedSchedule.name] || []),
                              ...timetableEntries,
                            ],
                          }));
                          setCourseNumber("");
                        } else {
                          alert(
                            "Course not available in selected semester or invalid course code."
                          );
                        }
                      }}
                      style={{ padding: "3px 6px", height: "32px", borderRadius: "0" }}
                    >
                      Add
                    </Button>
                  </CardContent>
                </Card>
              );
            })()}

            <Box sx={{ maxWidth: 345, mr: 1, ml: 2, mt: 2 }}>
              <Typography
                variant="h6"
                component="div"
                fontWeight="bold"
                color="black"
                fontSize="15px"
              >
                Course Delivery Modes
              </Typography>
              <Typography variant="body2" sx={{ color: "black", fontSize: "13px" }}>
                Course delivery modalities can be viewed in SIO in a number of ways.
              </Typography>
              <Typography
                component="a"
                href="#"
                color="red"
                fontSize="13px"
                sx={{ display: "block", textDecoration: "underline" }}
              >
                Learn More
              </Typography>
              <Typography
                variant="h6"
                component="div"
                fontWeight="bold"
                color="black"
                fontSize="15px"
              >
                Courses With Pre-Requisites
              </Typography>
              <Typography variant="body2" sx={{ color: "black", fontSize: "13px" }}>
                You may plan to take a course with a pre-requisite if you are currently
                taking the pre-requisite. If you do not successfully complete the
                pre-requisite (with the required minimum grade), you will be removed from
                the upcoming course by the teaching department after final grades are
                available.
              </Typography>
              <Typography
                variant="h6"
                component="div"
                fontWeight="bold"
                color="black"
                fontSize="15px"
              >
                Planned Schedules
              </Typography>
              <Typography variant="body2" sx={{ color: "black", fontSize: "13px" }}>
                This is a planning tool ONLY and will not register you for courses. You
                must still meet course requirements when registering, and are subject to
                space availability.
              </Typography>
              <Typography variant="body2" sx={{ color: "black", fontSize: "13px" }}>
                You can create several planned schedules to explore multiple possibilities.
                This can be especially useful if you are on a waitlist for a course and
                want to have a backup plan.
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* ── New Plan Schedule Modal ── */}
      <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <DialogTitle>New plan schedule</DialogTitle>
        <DialogContent sx={{ pb: 0 }}>
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <Typography>Semester: {modalSemester}</Typography>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
            <Typography>Schedule name:</Typography>
            <TextField
              value={scheduleName}
              onChange={(e) => setScheduleName(e.target.value)}
              sx={{ ml: 2, height: 30 }}
              size="small"
            />
          </Box>
          <hr />
        </DialogContent>
        <DialogActions sx={{ mt: 0 }}>
          <Button
            onClick={() => {
              if (scheduleName.trim()) {
                const newSchedule = { name: scheduleName, term: modalSemester };
                setSchedules((prev) => {
                  const newSchedules = [...prev];
                  const schedulesForTerm = newSchedules
                    .map((s, i) => ({ s, i }))
                    .filter(({ s }) => s.term === modalSemester);
                  const lastIndex =
                    schedulesForTerm.length > 0
                      ? schedulesForTerm[schedulesForTerm.length - 1].i
                      : -1;
                  if (lastIndex === -1) {
                    newSchedules.push(newSchedule);
                  } else {
                    newSchedules.splice(lastIndex + 1, 0, newSchedule);
                  }
                  return newSchedules;
                });
                setSelectedSchedule(newSchedule);
                setIsPlanningNew(false);
              }
              setIsModalOpen(false);
              setScheduleName("");
            }}
          >
            Save
          </Button>
          <Button
            onClick={() => {
              setIsModalOpen(false);
              setIsPlanningNew(false);
            }}
          >
            Cancel
          </Button>
        </DialogActions>
      </Dialog>

      {/* ── Search for Course Dialog ── */}
      <Dialog
        open={isSearchDialogOpen}
        onClose={() => setIsSearchDialogOpen(false)}
        maxWidth="md"
      >
        <DialogTitle sx={{ fontWeight: 700 }}>
          Search for courses in {selectedSchedule?.term}
        </DialogTitle>

        <DialogContent sx={{ pb: 0 }}>
          <Box sx={{ display: "flex", gap: 2 }}>
            <Box>
              <Typography sx={{ fontSize: "0.875rem", fontWeight: 600, mb: 0.5 }}>
                Course Code# (%)
              </Typography>
              <TextField
                value={courseCode}
                onChange={(e) => setCourseCode(e.target.value)}
                size="small"
                sx={{ width: 150 }}
              />
            </Box>
            <Box>
              <Typography sx={{ fontSize: "0.875rem", fontWeight: 600, mb: 0.5 }}>
                Course Name (%)
              </Typography>
              <TextField
                value={courseName}
                onChange={(e) => setCourseName(e.target.value)}
                size="small"
                sx={{ width: 150 }}
              />
            </Box>
            <Box>
              <Typography sx={{ fontSize: "0.875rem", fontWeight: 600, mb: 0.5 }}>
                Instructor Name (%)
              </Typography>
              <TextField
                value={instructorName}
                onChange={(e) => setInstructorName(e.target.value)}
                size="small"
                sx={{ width: 150 }}
              />
            </Box>
          </Box>

          {/* Search button */}
          <DialogActions>
            <Button
              onClick={() => {
                const codeFilter = courseCode.trim().toLowerCase();
                const nameFilter = courseName.trim().toLowerCase();
                const instructorFilter = instructorName.trim().toLowerCase();

                const results = allCourses.filter((c) => {
                  if (c.semester !== selectedSemester) return false;
                  const matchCode =
                    !codeFilter || c.courseId.toLowerCase().includes(codeFilter);
                  const matchName =
                    !nameFilter || c.name.toLowerCase().includes(nameFilter);
                  const matchInstructor =
                    !instructorFilter ||
                    c.teacherName.toLowerCase().includes(instructorFilter);
                  return matchCode && matchName && matchInstructor;
                });

                if (results.length === 0) {
                  alert(
                    "No courses found matching your search. Please refine your filters."
                  );
                  return;
                }

                setSearchResults(results);
                setIsResultsDialogOpen(true);
              }}
            >
              Search
            </Button>
          </DialogActions>

          {/* Day checkboxes */}
          <Typography sx={{ fontSize: "0.875rem", fontWeight: 600 }}>Day</Typography>
          <Box
            sx={{
              display: "flex",
              border: "1px solid #ccc",
              borderRadius: 1,
              width: "fit-content",
            }}
          >
            {["M", "T", "W", "Th", "Fri"].map((day) => (
              <FormControlLabel
                key={day}
                control={
                  <Checkbox
                    checked={selectedDays.includes(day)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedDays((prev) => [...prev, day]);
                      } else {
                        setSelectedDays((prev) => prev.filter((d) => d !== day));
                      }
                    }}
                  />
                }
                label={day}
              />
            ))}
          </Box>

          {/* Time range */}
          <Box sx={{ mt: 2 }}>
            <Typography sx={{ fontSize: "0.875rem", fontWeight: 700 }}>Time</Typography>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                border: "1px solid #ccc",
                borderRadius: 1,
                width: "fit-content",
                p: 0.5,
              }}
            >
              <Typography sx={{ fontSize: "0.875rem", fontWeight: 600 }}>From:</Typography>
              <TextField
                type="number"
                value={fromHour}
                onChange={(e) => {
                  if (e.target.value.length <= 2) setFromHour(e.target.value);
                }}
                sx={{
                  width: 50,
                  "& input::-webkit-outer-spin-button, & input::-webkit-inner-spin-button":
                    { display: "none" },
                }}
                size="small"
              />{" "}
              :
              <TextField
                type="number"
                value={fromMin}
                onChange={(e) => {
                  if (e.target.value.length <= 2) setFromMin(e.target.value);
                }}
                sx={{
                  width: 50,
                  "& input::-webkit-outer-spin-button, & input::-webkit-inner-spin-button":
                    { display: "none" },
                }}
                size="small"
              />
              <FormControl size="small" sx={{ width: 40 }}>
                <Select
                  value={fromAmpm}
                  sx={{ fontSize: 13 }}
                  onChange={(e) => setFromAmpm(e.target.value)}
                  IconComponent={() => null}
                >
                  <MenuItem value="AM" sx={{ fontSize: 13 }}>am</MenuItem>
                  <MenuItem value="PM" sx={{ fontSize: 13 }}>pm</MenuItem>
                </Select>
              </FormControl>
              <Typography sx={{ fontSize: "0.875rem", fontWeight: 600 }}>To</Typography>
              <TextField
                type="number"
                value={toHour}
                onChange={(e) => {
                  if (e.target.value.length <= 2) setToHour(e.target.value);
                }}
                sx={{
                  width: 50,
                  "& input::-webkit-outer-spin-button, & input::-webkit-inner-spin-button":
                    { display: "none" },
                }}
                size="small"
              />{" "}
              :
              <TextField
                type="number"
                value={toMin}
                onChange={(e) => {
                  if (e.target.value.length <= 2) setToMin(e.target.value);
                }}
                sx={{
                  width: 50,
                  "& input::-webkit-outer-spin-button, & input::-webkit-inner-spin-button":
                    { display: "none" },
                }}
                size="small"
              />
              <FormControl size="small" sx={{ width: 40 }}>
                <Select
                  value={toAmpm}
                  sx={{ fontSize: 13 }}
                  onChange={(e) => setToAmpm(e.target.value)}
                  IconComponent={() => null}
                >
                  <MenuItem value="AM" sx={{ fontSize: 13 }}>am</MenuItem>
                  <MenuItem value="PM" sx={{ fontSize: 13 }}>pm</MenuItem>
                </Select>
              </FormControl>
            </Box>
          </Box>
        </DialogContent>

        {/* Add Course button */}
        <DialogActions>
          <Button
            onClick={() => {
              if (!courseCode.trim() || !courseName.trim() || !instructorName.trim()) {
                alert("Please fill in all fields.");
                return;
              }
              const exactMatch = allCourses.find(
                (c) =>
                  c.semester === selectedSemester &&
                  c.courseId.toLowerCase() === courseCode.trim().toLowerCase() &&
                  c.name.toLowerCase() === courseName.trim().toLowerCase() &&
                  c.teacherName.toLowerCase() === instructorName.trim().toLowerCase()
              );
              if (!exactMatch) {
                alert("Course not found. Please search and select a course first.");
                return;
              }
              addCourseFromSearch(exactMatch);
            }}
          >
            Add Course
          </Button>
          <Button onClick={() => setIsSearchDialogOpen(false)}>Cancel</Button>
        </DialogActions>

        <hr style={{ border: "0.5px solid #1a237e", margin: "3px 0" }} />
        <Typography sx={{ fontSize: "14px", color: "#555", m: 2 }}>
          <b>NOTE:</b> % character can be used for wildcard searching on fields labeled
          with (%).
        </Typography>

        {/* Search by Instructor link */}
        <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", p: 1, mb: 2 }}>
          <Link
            href="#"
            underline="hover"
            sx={{
              color: "red",
              fontSize: "14px",
              cursor: "pointer",
              "&:hover": { textDecoration: "underline" },
            }}
            onClick={(e) => {
              e.preventDefault();
              setInstructorSearchTerm("");
              setInstructorSearchResults([]);
              setIsInstructorSearchDialogOpen(true);
            }}
          >
            Search by Instructor »
          </Link>
        </Box>
      </Dialog>

      {/* ── Search Results Dialog ── */}
      <Dialog
        open={isResultsDialogOpen}
        onClose={() => setIsResultsDialogOpen(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle
          sx={{ fontWeight: 700, borderBottom: "1px solid #e0e0e0", pb: 1.5 }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Typography variant="h6" fontWeight={700}>
              Search Results
            </Typography>
            <Chip
              label={`${searchResults.length} course${searchResults.length !== 1 ? "s" : ""} found`}
              size="small"
              sx={{ backgroundColor: "#1a237e", color: "white", fontWeight: 600 }}
            />
          </Box>
          <Typography variant="body2" sx={{ color: "black", mt: 0.5, fontSize: "13px" }}>
            Click a row to view course details, or use the Select button to add
          </Typography>
        </DialogTitle>

        <DialogContent sx={{ p: 0 }}>
          <TableContainer component={Paper} elevation={0}>
            <Table size="small">
              <TableHead>
                <TableRow sx={{ backgroundColor: "#f0f2f8" }}>
                  <TableCell sx={{ fontWeight: 700, color: "#1a237e", fontSize: "13px", py: 1.5 }}>
                    Course ID
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, color: "#1a237e", fontSize: "13px", py: 1.5 }}>
                    Course Name
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, color: "#1a237e", fontSize: "13px", py: 1.5 }}>
                    Instructor
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, color: "#1a237e", fontSize: "13px", py: 1.5 }}>
                    Credits
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, color: "#1a237e", fontSize: "13px", py: 1.5 }}>
                    Type
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, color: "#1a237e", fontSize: "13px", py: 1.5 }}>
                    Action
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {searchResults.map((course, idx) => {
                  const prereqResult = checkPrerequisites(course);
                  const prereqOk = prereqResult.passed;
                  return (
                    <TableRow
                      key={course.courseId}
                      hover
                      onClick={() => openCourseDetails(course)}
                      sx={{
                        backgroundColor: idx % 2 === 0 ? "#fff" : "#fafafa",
                        "&:hover": { backgroundColor: "#e8eaf6" },
                        cursor: "pointer",
                      }}
                    >
                      <TableCell sx={{ fontSize: "13px", fontWeight: 600, color: "#1a237e" }}>
                        {course.courseId}
                      </TableCell>
                      <TableCell sx={{ fontSize: "13px" }}>{course.name}</TableCell>
                      <TableCell sx={{ fontSize: "13px" }}>{course.teacherName}</TableCell>
                      <TableCell sx={{ fontSize: "13px", textAlign: "center" }}>
                        {course.creditHours}
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={course.compulsory ? "Compulsory" : "Elective"}
                          size="small"
                          sx={{
                            backgroundColor: "white",
                            color: "black",
                            fontSize: "11px",
                            height: "20px",
                            border: "1px solid black",
                          }}
                        />
                      </TableCell>
                      <TableCell>
                        <Button
                          onClick={(e) => {
                            e.stopPropagation(); // prevent row click from firing
                            if (!prereqOk) {
                              showPrereqAlert(prereqResult.failedCourses);
                              return;
                            }
                            setCourseCode(course.courseId);
                            setCourseName(course.name);
                            setInstructorName(course.teacherName);
                            setIsResultsDialogOpen(false);
                          }}
                          title={
                            !prereqOk
                              ? `Prerequisites not cleared: ${prereqResult.failedCourses
                                  .map((f) => f.courseName)
                                  .join(", ")}`
                              : "Select to fill search fields"
                          }
                          style={{
                            color: "white",
                            backgroundColor: prereqOk ? "#1a237e" : "#b81313ff",
                            padding: "3px 12px",
                            fontSize: "12px",
                            borderRadius: "4px",
                            border: "none",
                            cursor: prereqOk ? "pointer" : "not-allowed",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {prereqOk ? "Select" : "Locked"}
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        </DialogContent>

        <DialogActions sx={{ borderTop: "1px solid #e0e0e0", px: 2, py: 1.5 }}>
          <Button
            onClick={() => setIsResultsDialogOpen(false)}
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

      {/* ── Search by Instructor Dialog ── */}
      <Dialog
        open={isInstructorSearchDialogOpen}
        onClose={() => {
          setIsInstructorSearchDialogOpen(false);
          setInstructorSearchTerm("");
          setInstructorSearchResults([]);
        }}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle sx={{ fontWeight: 700 }}>
          Search by Instructor in {selectedSchedule?.term}
        </DialogTitle>

        <DialogContent sx={{ pb: 0 }}>
          <Box sx={{ display: "flex", gap: 1, alignItems: "flex-end" }}>
            <TextField
              value={instructorSearchTerm}
              onChange={(e) => {
                const val = e.target.value;
                setInstructorSearchTerm(val);
                const term = val.trim().toLowerCase();
                if (term) {
                  setInstructorSearchResults(
                    filteredCourses.filter((c) =>
                      c.teacherName.toLowerCase().includes(term)
                    )
                  );
                } else {
                  setInstructorSearchResults([]);
                }
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleInstructorSearch();
              }}
              label="Instructor Name"
              size="small"
              fullWidth
              sx={{ mt: 1 }}
            />
          </Box>

          {instructorSearchResults.length > 0 && (
            <Box sx={{ mt: 2 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
                <Typography sx={{ fontSize: "13px", fontWeight: 700, color: "#1a237e" }}>
                  Matching Courses
                </Typography>
                <Chip
                  label={`${instructorSearchResults.length} found`}
                  size="small"
                  sx={{ backgroundColor: "#1a237e", color: "white", fontSize: "11px" }}
                />
              </Box>

              <TableContainer
                component={Paper}
                elevation={1}
                sx={{ maxHeight: 300, overflowY: "auto" }}
              >
                <Table size="small" stickyHeader>
                  <TableHead>
                    <TableRow sx={{ backgroundColor: "#f0f2f8" }}>
                      <TableCell sx={{ fontWeight: 700, color: "#1a237e", fontSize: "12px", py: 1, backgroundColor: "#f0f2f8" }}>
                        Course ID
                      </TableCell>
                      <TableCell sx={{ fontWeight: 700, color: "#1a237e", fontSize: "12px", py: 1, backgroundColor: "#f0f2f8" }}>
                        Course Name
                      </TableCell>
                      <TableCell sx={{ fontWeight: 700, color: "#1a237e", fontSize: "12px", py: 1, backgroundColor: "#f0f2f8" }}>
                        Instructor
                      </TableCell>
                      <TableCell sx={{ fontWeight: 700, color: "#1a237e", fontSize: "12px", py: 1, backgroundColor: "#f0f2f8" }}>
                        Type
                      </TableCell>
                      <TableCell sx={{ fontWeight: 700, color: "#1a237e", fontSize: "12px", py: 1, backgroundColor: "#f0f2f8" }}>
                        Action
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {instructorSearchResults.map((course, idx) => {
                      const prereqResult = checkPrerequisites(course);
                      const prereqOk = prereqResult.passed;
                      return (
                        <TableRow
                          key={course.courseId}
                          hover
                          onClick={() => openCourseDetails(course)}
                          sx={{
                            backgroundColor: idx % 2 === 0 ? "#fff" : "#fafafa",
                            "&:hover": { backgroundColor: "#e8eaf6" },
                            cursor: "pointer",
                          }}
                        >
                          <TableCell sx={{ fontSize: "12px", fontWeight: 600, color: "#1a237e" }}>
                            {course.courseId}
                          </TableCell>
                          <TableCell sx={{ fontSize: "12px" }}>{course.name}</TableCell>
                          <TableCell sx={{ fontSize: "12px" }}>{course.teacherName}</TableCell>
                          <TableCell>
                            <Chip
                              label={course.compulsory ? "Compulsory" : "Elective"}
                              size="small"
                              sx={{
                                backgroundColor: "white",
                                color: "black",
                                fontSize: "10px",
                                height: "18px",
                                border: "1px solid black",
                              }}
                            />
                          </TableCell>
                          <TableCell>
                            <Button
                              onClick={(e) => {
                                e.stopPropagation(); // prevent row click from firing
                                if (!prereqOk) {
                                  showPrereqAlert(prereqResult.failedCourses);
                                  return;
                                }
                                handleInstructorResultSelect(course);
                              }}
                              title={
                                !prereqOk
                                  ? `Prerequisites not cleared: ${prereqResult.failedCourses
                                      .map((f) => f.courseName)
                                      .join(", ")}`
                                  : "Select this course"
                              }
                              style={{
                                color: "white",
                                backgroundColor: prereqOk ? "#1a237e" : "#b81313ff",
                                padding: "2px 10px",
                                fontSize: "11px",
                                borderRadius: "4px",
                                border: "none",
                                cursor: prereqOk ? "pointer" : "not-allowed",
                                whiteSpace: "nowrap",
                              }}
                            >
                              {prereqOk ? "Select" : "Locked"}
                            </Button>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          )}

          {instructorSearchTerm.trim() !== "" &&
            instructorSearchResults.length === 0 && (
              <Typography
                sx={{ fontSize: "13px", color: "#888", mt: 2, textAlign: "center" }}
              >
                No courses found for "{instructorSearchTerm}". Please try a different name.
              </Typography>
            )}
        </DialogContent>

        <DialogActions sx={{ mt: 1 }}>
          <Button
            onClick={() => {
              setIsInstructorSearchDialogOpen(false);
              setInstructorSearchTerm("");
              setInstructorSearchResults([]);
            }}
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

      {/* ── Course Details Dialog (opens when any result row is clicked) ── */}
      <Dialog
        open={!!selectedResultCourse}
        onClose={() => setSelectedResultCourse(null)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle sx={{ pb: 0 }}>
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Typography>
              Course Details — {selectedResultCourse?.courseId} {selectedResultCourse?.name}
            </Typography>
            <IconButton onClick={() => setSelectedResultCourse(null)}>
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
                  <TableCell sx={{ p: 1 }}>{user.department}</TableCell>
                  <TableCell sx={{ p: 1 }}>{selectedResultCourse?.teacherName}</TableCell>

                 
                  <TableCell sx={{ p: 1 }}>IRP</TableCell>
                  <TableCell sx={{ p: 1 }}>
                    {selectedResultCourse?.specialPermission ? "Yes" : "No"}
                  </TableCell>
                  <TableCell sx={{ p: 1 }}>{selectedResultCourse?.maxEnrollment}</TableCell>
                  <TableCell sx={{ p: 1 }}>{selectedResultCourse?.waitList?.length ?? 0}</TableCell>
                  <TableCell sx={{ p: 1 }}>{selectedResultCourse?.creditHours}</TableCell>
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
                            "&::before": { border: "1px solid", borderColor: "divider" },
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
                              <Typography variant="body2" sx={{ color: "text.secondary", whiteSpace: "nowrap" }}>
                                Course Add Period:
                              </Typography>
                              <Typography variant="body2" sx={{ color: "text.primary" }}>
                                {selectedResultCourse?.courseAddPeriod}
                              </Typography>
                            </Box>
                            <Box sx={{ display: "flex", justifyContent: "space-between", gap: 2 }}>
                              <Typography variant="body2" sx={{ color: "text.secondary", whiteSpace: "nowrap" }}>
                                Course Drop Period:
                              </Typography>
                              <Typography variant="body2" sx={{ color: "text.primary" }}>
                                {selectedResultCourse?.courseDropPeriod}
                              </Typography>
                            </Box>
                            <Divider sx={{ my: 0.5 }} />
                            <Box sx={{ display: "flex", justifyContent: "space-between", gap: 2 }}>
                              <Typography variant="body2" sx={{ color: "text.secondary", whiteSpace: "nowrap" }}>
                                Course Withdrawal Deadline:
                              </Typography>
                              <Typography variant="body2" sx={{ color: "text.primary" }}>
                                {selectedResultCourse?.courseWithdrawalDeadline}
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
              You have completed the necessary prerequisites.
            </Typography>
          </Box>

          {/* Description */}
          <Box display="flex" flexDirection="row" sx={{ mb: 2 }}>
            <Typography variant="h6" sx={{ mb: 1, mr: 2 }}>
              Description
            </Typography>
            <Typography variant="body1" sx={{ ml: 1, mb: 1, fontSize: "0.875rem" }}>
              {selectedResultCourse?.description}
            </Typography>
          </Box>

          {/* Course profile */}
          <Box sx={{ m: 1 }}>
            <Typography variant="body2">Course Level: Undergraduate</Typography>
            <Typography variant="body2" sx={{ fontWeight: "bold" }}>
              Course Profile:
            </Typography>
            <Typography variant="body2">Key Topic: _ _ _</Typography>
            <Typography variant="body2">Prerequest: _ _ _</Typography>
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
      </Dialog>
    </>
  );
}

export default TimeTable;