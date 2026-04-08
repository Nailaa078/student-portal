import StudentsData from "../Data/StudentsData.json";
import CourseCard from "./Cart";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { useTheme } from "../contexts/ThemeContext";
import { useState } from "react";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import Button from "./Button";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import './extra.css';
function Courses({ user }) {
  const { darkMode } = useTheme();

  // Sort semesterTerms with latest on top (descending by date)
  const sortedSemesterTerms = [...(user?.semesterTerms || [])].sort((a, b) => {
    const [termA, yearA] = a.split(' ');
    const [termB, yearB] = b.split(' ');
    if (yearA !== yearB) return parseInt(yearB) - parseInt(yearA);
    // Within same year, Fall comes after Spring
    if (termA === 'Fall' && termB === 'Spring') return -1;
    if (termA === 'Spring' && termB === 'Fall') return 1;
    return 0;
  });

  // Create options with term and corresponding semester number
  const semesterOptions = sortedSemesterTerms.map(term => ({
    term,
    semesterNumber: user.semesterTerms.indexOf(term) + 1
  }));

  const [selectedOption, setSelectedOption] = useState(semesterOptions[0] || { term: "", semesterNumber: Number(user?.semester) });
  const [viewMode, setViewMode] = useState('list');
  const [droppedIds, setDroppedIds] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [courseToDrop, setCourseToDrop] = useState(null);

  const selectedSemester = selectedOption.semesterNumber;

  const filteredCourses = StudentsData.courses.filter(
    (course) => course.semester === selectedSemester
  );

  const displayCourses = filteredCourses.filter(course => !droppedIds.includes(course.courseId));

  const filteredTimetable = StudentsData.timetable.filter(
    (entry) => entry.subjectId.startsWith(`C${selectedSemester}`) && !droppedIds.includes(entry.subjectId)
  );

  const attainedCredits = user.semesterCredits?.find(sc => sc.term === selectedOption.term)?.attainedCredits || 0;

  const droppedCourses = (user?.droppedCourses || []).filter(dc => dc.term === selectedOption.term);

  // Generate 1-hour time slots from 8 AM to 5 PM
  const times = [
    '08:00-09:00', '09:00-10:00', '10:00-11:00', '11:00-12:00',
    '12:00-13:00'
  ];
  const uniqueDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

  // Function to check if two time ranges overlap
  const timesOverlap = (time1, time2) => {
    const parseTime = (time) => {
      const [start, end] = time.split('-');
      const [startH, startM] = start.split(':').map(Number);
      const [endH, endM] = end.split(':').map(Number);
      return { start: startH * 60 + startM, end: endH * 60 + endM };
    };
    const t1 = parseTime(time1);
    const t2 = parseTime(time2);
    return t1.start < t2.end && t2.start < t1.end;
  };

  const subjectColors = {};
  const colorPalette = ['#FF5733', '#33FF57', '#3357FF', '#F033FF', '#FF8C33', '#33FFF8', '#8C33FF', '#FF338C'];
  filteredTimetable.forEach((entry, index) => {
    if (!subjectColors[entry.subjectId]) {
      subjectColors[entry.subjectId] = colorPalette[index % colorPalette.length];
    }
  });

  return (
    <>
      <Box className="coursesCard" sx={{ minHeight: "70vh", width: "97%", padding: "32px 5px 32px 32px", backgroundColor: darkMode ? "#1976d2" : "#f5f5f5" }}>
        <Typography variant="h5" fontWeight="bold" mb={3} sx={{ color: darkMode ? "#fff" : "#1a237e" }}>
          Semester Schedule
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Box flex={3}>
            <div style={{ backgroundColor: "white" }}>
        <Box sx={{ padding: '8px', border: darkMode ? '1px solid white' : '1px solid #1a237e' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1, padding: '4px' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, color: "#1a237e !important" }}>
              View Term:
              <FormControl sx={{ minWidth: 150, height: 30 }} size="small">
                <InputLabel id="semester-term-label" style={{ color: "#1a237e" }}>Semester Term</InputLabel>
                <Select
                  style={{ color: "#1a237e" }}
                  labelId="semester-term-label"
                  value={selectedOption.term}
                  label="Semester Term"
                  onChange={(e) => {
                    const selectedTerm = e.target.value;
                    const option = semesterOptions.find(opt => opt.term === selectedTerm);
                    setSelectedOption(option);
                  }}
                >
                  {semesterOptions.map((option) => (
                    <MenuItem key={option.term} value={option.term}>
                      {option.term}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Button className={viewMode === 'list' ? 'contained' : 'outlined'} onClick={() => setViewMode('list')}>
                List
              </Button>
              <Button className={viewMode === 'calendar' ? 'contained' : 'outlined'} onClick={() => setViewMode('calendar')}>
                Calendar
              </Button>
            </Box>

          </Box>

          <hr style={{ border: '0.5px solid #1a237e' }} />
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 1, mb: 1, gap: 2 }}>
            <Button className={viewMode === 'dropped' ? 'contained' : 'outlined'} onClick={() => setViewMode('dropped')}>Dropped Courses</Button>
            <Typography variant="body1" style={{ color: darkMode ? 'black' : '#000', fontSize: '0.875rem' }}>Unit Carried:: {attainedCredits}</Typography>
          </Box>
          {viewMode === 'list' ? (
            filteredCourses.length > 0 ? (
              <TableContainer component={Paper}>
                <Table className="courses-table">

                  <TableHead>

                    <TableRow>

                      <TableCell sx={{ border: '1px solid #ccc', textAlign: 'center', padding: '8px' }}>Subject Name</TableCell>
                      <TableCell sx={{ border: '1px solid #ccc', textAlign: 'center', padding: '8px' }}>Instructor</TableCell>
                      <TableCell sx={{ border: '1px solid #ccc', textAlign: 'center', padding: '8px' }}>Day</TableCell>
                      <TableCell sx={{ border: '1px solid #ccc', textAlign: 'center', padding: '8px' }}>Time</TableCell>
                      <TableCell sx={{ border: '1px solid #ccc', textAlign: 'center', padding: '8px' }}>Drop</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {displayCourses.map((course) => {
                      const entries = filteredTimetable.filter(entry => entry.subjectId === course.courseId);
                      const days = [...new Set(entries.map(e => e.day))].join(', ');
                      const times = [...new Set(entries.map(e => e.time))].join(', ');
                      const teacher = StudentsData.teachers.find(t => t.teacherId === course.teacherId);
                      return (
                        <TableRow key={course.courseId}>
                          <TableCell sx={{ border: '1px solid #ccc', textAlign: 'center', padding: '8px' }}>
                            {course.name}<br />{course.courseId}
                          </TableCell>
                          <TableCell sx={{ border: '1px solid #ccc', textAlign: 'center', padding: '8px' }}>
                            {course.teacherName}<br /><span style={{ color: '#1a237e' }}>{teacher ? teacher.email : 'N/A'}</span>
                          </TableCell>
                          <TableCell sx={{ border: '1px solid #ccc', textAlign: 'center', padding: '8px' }}>{days}</TableCell>
                          <TableCell sx={{ border: '1px solid #ccc', textAlign: 'center', padding: '8px' }}>{times}</TableCell>
                          <TableCell sx={{ border: '1px solid #ccc', textAlign: 'center', padding: '8px' }}>
                            <IconButton onClick={() => { 
                              setCourseToDrop(course); 
                              setOpenDialog(true); 
                              }} style={{ color: 'red' }}>
                              <DeleteIcon />
                            </IconButton>
                          </TableCell>                          
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </TableContainer>
            ) : (
              <Typography variant="body1" color="text.secondary">
                No courses found for this semester.
              </Typography>
            )
          ) : viewMode === 'calendar' ? (
            <TableContainer component={Paper}>
              <Table className="courses-table">

                <TableHead>

                  <TableRow>

                    <TableCell sx={{ border: '1px solid #ccc', width: '16.67%', textAlign: 'center', padding: '8px' }}> </TableCell>
                    {uniqueDays.map(day => (
                      <TableCell key={day} sx={{ border: '1px solid #ccc', width: '16.67%', textAlign: 'center', padding: '8px' }}>{day}</TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {times.map(time => (
                    <TableRow key={time}>
                      <TableCell sx={{ border: '1px solid #ccc', textAlign: 'center', padding: '8px' }}>{time}</TableCell>
                      {uniqueDays.map(day => {
                        const entry = filteredTimetable.find(e => timesOverlap(e.time, time) && e.day === day);
                        return (
                          <TableCell key={day} sx={{ border: '1px solid #ccc', textAlign: 'center', padding: '8px' }}>
                            {entry ? (
                              <Box
                                sx={{
                                  backgroundColor: subjectColors[entry.subjectId],
                                  p: 0.5,
                                  borderRadius: 1,
                                  color: 'white',
                                  textAlign: 'center',

                                }}
                              >
                                {entry.subject}<br />({entry.subjectId})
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
          ) : viewMode === 'dropped' ? (
            droppedCourses.length > 0 ? (
              <TableContainer component={Paper}>
                <Table className="courses-table">
                  <TableHead>
                    <TableRow>
                      <TableCell sx={{ border: '1px solid #ccc', textAlign: 'center', padding: '8px' }}>Course Name</TableCell>
                      <TableCell sx={{ border: '1px solid #ccc', textAlign: 'center', padding: '8px' }}>Course ID</TableCell>
                      <TableCell sx={{ border: '1px solid #ccc', textAlign: 'center', padding: '8px' }}>Instructor Name</TableCell>
                      <TableCell sx={{ border: '1px solid #ccc', textAlign: 'center', padding: '8px' }}>Instructor Email</TableCell>
                      <TableCell sx={{ border: '1px solid #ccc', textAlign: 'center', padding: '8px' }}>Credit Hours</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {droppedCourses.map((dc) => {
                      const course = StudentsData.courses.find(c => c.courseId === dc.courseId);
                      const teacher = course ? StudentsData.teachers.find(t => t.teacherId === course.teacherId) : null;
                      return (
                        <TableRow key={dc.courseId}>
                          <TableCell sx={{ border: '1px solid #ccc', textAlign: 'center', padding: '8px' }}>{course?.name || 'N/A'}</TableCell>
                          <TableCell sx={{ border: '1px solid #ccc', textAlign: 'center', padding: '8px' }}>{dc.courseId}</TableCell>
                          <TableCell sx={{ border: '1px solid #ccc', textAlign: 'center', padding: '8px' }}>{course?.teacherName || 'N/A'}</TableCell>
                          <TableCell sx={{ border: '1px solid #ccc', textAlign: 'center', padding: '8px' }}>{teacher?.email || 'N/A'}</TableCell>
                          <TableCell sx={{ border: '1px solid #ccc', textAlign: 'center', padding: '8px' }}>{course?.creditHours || 'N/A'}</TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </TableContainer>
            ) : (
              <Typography variant="body1" color="text.secondary">
                No course is dropped.
              </Typography>
            )
          ) : null}

            </Box>
          </div>
        </Box>
        <Box flex={1}>
          <Card sx={{ maxWidth: 345, mr: 2, ml:2 }}>
            <CardContent sx={{ p: 0 }}>
              <Typography variant="h6" component="div" fontWeight={"bold"} backgroundColor={"#dbd8d8"} color="black" fontSize="15px" sx={{ m: 0, p: 1.5 }}>
                Academic Integrity Violations
              </Typography>
              <Typography variant="body2" color="black" sx={{ p: 1.5}}>
                Students with a pending or documented academic integrity violation may not drop the course or change the course to P/NP, including the use of a voucher.
              </Typography>
              <Typography component="a" href="#" color="red" fontSize="13px" sx={{ p: 1.5, pt: 0, display: 'block' }}>
                 Academic Integrity Policy
              </Typography>
            </CardContent>
          </Card>
        </Box>
      </Box>
    </Box>
    <Dialog open={openDialog} onClose={() => { setOpenDialog(false); setCourseToDrop(null); }}>
      <DialogTitle>Confirm Drop</DialogTitle>
      <DialogContent>
        <Typography>Are you sure you want to drop the course "{courseToDrop?.name}"?</Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={() => {
          setOpenDialog(false);
          setCourseToDrop(null);
          }}>No</Button>
          <Button onClick={() => {
          setDroppedIds([...droppedIds, courseToDrop.courseId]);
          setOpenDialog(false);
          setCourseToDrop(null);
        }}>Yes</Button>
      </DialogActions>
    </Dialog>
    </>
  );
}

export default Courses;

