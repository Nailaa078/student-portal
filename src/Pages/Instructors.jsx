import React, { useState } from 'react';
import {
  Box,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid,
} from '@mui/material';
import { useTheme } from '../contexts/ThemeContext';
import { TeacherCard } from '../components/Cart';
import data from '../Data/StudentsData.json';

const Instructors = ({ user }) => {
  const { darkMode } = useTheme();
  const [selectedSemester, setSelectedSemester] = useState('1');

  const semesterOptions = Array.from({ length: user?.semester || 8 }, (_, i) => i + 1);
  const coursesInSemester = data.courses.filter(course => course.semester === parseInt(selectedSemester));
  const teacherIds = [...new Set(coursesInSemester.map(c => c.teacherId))];
  const teachers = teacherIds.map(id => {
    const teacher = data.teachers.find(t => t.teacherId === id);
    const subjects = coursesInSemester.filter(c => c.teacherId === id).map(c => c.name);
    return { ...teacher, subjects };
  });

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" mb={3} sx={{ color: darkMode ? "#fff" : "#1a237e", fontWeight: "bold", fontSize: "22px" }}>
        Instructors
      </Typography>
      <FormControl sx={{ minWidth: 150, height: 30, mb: 3 }} size="small">
        <InputLabel id="semester-select-label" style={{ color: darkMode ? "#ffffff" : "#1a237e" }}>Select Semester</InputLabel>
        <Select
          labelId="semester-select-label"
          style={{ color: darkMode ? "#ffffff" : "#1a237e" }}
          value={selectedSemester}
          label="Select Semester"
          onChange={(e) => setSelectedSemester(e.target.value)}
          IconComponent={() => null}
        >
          {semesterOptions.map(sem => (
            <MenuItem key={sem} value={sem} sx={{ color: 'black' }}>Semester {sem}</MenuItem>
          ))}
        </Select>
      </FormControl>

      <Grid container spacing={4} display="flex" alignContent={"center"} justifyContent={"center"}>
        {teachers.map(teacher => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={teacher.teacherId}>
            <TeacherCard teacher={teacher} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Instructors;

