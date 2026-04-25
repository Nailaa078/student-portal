import React, { useState } from 'react';
import {
  Box,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import { useTheme } from '../contexts/ThemeContext';
import data from '../Data/StudentsData.json';
import ProfilePhoto from '../assets/ProfilePhoto.jpg';
import Button from '../components/Button';
import { Download } from 'lucide-react';

import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const Transcript = ({ user }) => {
  const { darkMode } = useTheme();
  const [selectedSemester, setSelectedSemester] = useState('');

  const studentResults = data.results.find(result => result.studentId === user?.studentIdNumber);
  const semesters = studentResults?.semesters.filter(sem => !sem.subjects.some(sub => sub.marks === '-')) || [];

  const semesterOptions = semesters.map(sem => sem.semester);
  

  const selectedSemesterData = semesters.find(sem => sem.semester === Number(selectedSemester));

  // Function to calculate GPA from marks
  const calculateGPA = (marks) => {
    if (marks === '-') return '-';
    if (marks >= 90) return 4.0;
    if (marks >= 80) return 3.5;
    if (marks >= 70) return 3.0;
    if (marks >= 60) return 2.5;
    if (marks >= 50) return 2.0;
    return 0.0;
  };

  // Function to calculate semester GPA from subjects
  const calculateSemesterGPA = (subjects) => {
    let totalPoints = 0;
    let totalCredits = 0;
    subjects.forEach(sub => {
      if (sub.marks !== '-') {
        const gpa = calculateGPA(sub.marks);
        totalCredits += sub.creditHours;
        totalPoints += gpa * sub.creditHours;
      }
    });
    return totalCredits ? (totalPoints / totalCredits).toFixed(2) : '0.00';
  };

  // Calculate CGPA
  const calculateCGPA = () => {
    let totalPoints = 0;
    let totalCredits = 0;
    semesters.forEach(sem => {
      if (sem.subjects) {
        sem.subjects.forEach(sub => {
          if (sub.marks !== '-') {
            const gpa = calculateGPA(sub.marks);
            totalCredits += sub.creditHours;
            totalPoints += gpa * sub.creditHours;
          }
        });
      }
    });
    return totalCredits ? (totalPoints / totalCredits).toFixed(2) : '0.00';
  };

  const cgpa = calculateCGPA();

  const handleDownload = () => {
    // Placeholder for download functionality
    alert('Download Transcript functionality to be implemented');
    const input = document.getElementById("transcript-content");

  html2canvas(input).then((canvas) => {
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");

    const imgWidth = 190;
    const pageHeight = 295;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    let heightLeft = imgHeight;
    let position = 10;

    pdf.addImage(imgData, "PNG", 10, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    // multiple pages handle karega agar content bara ho
    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, "PNG", 10, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    pdf.save("Transcript.pdf");
  });
  };

  return (
    <Box sx={{ padding: 2, background: darkMode ?  'linear-gradient(135deg, #0d47a1 0%, #1976d2 50%, #42a5f5 100%)':'#f5f5f5' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>

        {/* Semester Selector */}
        <FormControl sx={{ minWidth: 150, height: 30 }} size="small">
          <InputLabel id="semester-select-label" style={{ color: darkMode ? "#ffffff" : "#1a237e" }}>Select Semester</InputLabel>
          <Select
            style={{ color: darkMode ? "#ffffff" : "#1a237e" }}
            value={selectedSemester}
            label="Select Semester"
            onChange={(e) => setSelectedSemester(e.target.value)}
            IconComponent={() => null} 
          >
            
            <MenuItem value="" sx={{ color: 'black' }}>All Semesters</MenuItem>
            {semesterOptions.map(sem => (
              <MenuItem key={sem} value={sem} sx={{ color:'black' }}>Semester {sem}</MenuItem>
            ))}
          </Select>
        </FormControl>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
        <Button onClick={handleDownload} className="download-btn">
          <Download size={20} style={{ marginRight: '8px' }} /> Download Transcript
        </Button>
      </Box>
      </Box>
       
      {/* Student Info and Table */}
      <Paper id="transcript-content" sx={{ p: 3, ml: 25, mr: 25, mb: 2, boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.1)', backgroundColor: 'white' }}>
        <Typography variant="h5" align="center" fontWeight={"bold"} marginBottom={0} gutterBottom>
          Lahore College for Women University
        </Typography>
        <Typography variant="h6" align="center" fontWeight={"bold"} marginTop={0} gutterBottom>
          Official Transcript
        </Typography>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
          <Box>
            <Typography><strong>Name:</strong> {user?.name}</Typography>
            <Typography><strong>Roll No:</strong> {user?.rollNo}</Typography>
            <Typography><strong>Department:</strong> {user?.department}</Typography>
            <Typography><strong>Session:</strong> {user?.session}</Typography>
          </Box>
          <img src={ProfilePhoto} alt="Profile" style={{ width: '70px', height: '70px', marginRight: '16px' }} />
        </Box>

        {/* Transcript Table */}
        <TableContainer sx={{ border: '2px solid black', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: '#e0e0e0' }}>
                <TableCell sx={{ fontWeight: 'bold', padding: '7px', textAlign: 'center', width: '15%', border: '1px solid grey' }}>Subject Code</TableCell>
                <TableCell sx={{ fontWeight: 'bold', padding: '7px', textAlign: 'center', width: '25%', border: '1px solid grey' }}>Subject Name</TableCell>
                <TableCell sx={{ fontWeight: 'bold', padding: '7px', textAlign: 'center', width: '15%', border: '1px solid grey' }}>Credit Hours</TableCell>
                <TableCell sx={{ fontWeight: 'bold', padding: '7px', textAlign: 'center', width: '15%', border: '1px solid grey' }}>Marks</TableCell>
                <TableCell sx={{ fontWeight: 'bold', padding: '7px', textAlign: 'center', border: '1px solid grey', width: '20%' }}>GPA</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {selectedSemester ? (
                selectedSemesterData ? (
                  <>
                    <TableRow>
                      <TableCell colSpan={5}  sx={{ fontWeight: 'bold', padding: '8px', border: '1px solid black', backgroundColor: '#e0e0e0'}}>
                        Semester {selectedSemesterData.semester}
                      </TableCell>
                    </TableRow>
                    {selectedSemesterData.subjects.map((subject, index) => {
                      const course = data.courses.find(c => c.name === subject.subject);
                      return (
                        <TableRow key={index}>
                          <TableCell sx={{ textAlign: 'center', padding: '7px', border: '1px solid grey' }}>{course?.courseId || 'N/A'}</TableCell>
                          <TableCell sx={{ textAlign: 'center', padding: '7px', border: '1px solid grey' }}>{subject.subject}</TableCell>
                          <TableCell sx={{ textAlign: 'center', padding: '7px', border: '1px solid grey' }}>{subject.creditHours}</TableCell>
                          <TableCell sx={{ textAlign: 'center', padding: '7px', border: '1px solid grey' }}>{subject.marks}</TableCell>
                          <TableCell sx={{ textAlign: 'center', padding: '7px', border: '1px solid grey' }}>{calculateGPA(subject.marks)}</TableCell>
                        </TableRow>
                      );
                    })}
                    <TableRow sx={{backgroundColor: '#e0e0e0'}}>
                      <TableCell colSpan={4} sx={{ border: '1px solid grey', padding: '8px' }}><strong>Semester GPA:</strong></TableCell>
                      <TableCell sx={{ border: '1px solid grey', padding: '8px', textAlign:'center' }}><strong>{calculateSemesterGPA(selectedSemesterData.subjects)}</strong></TableCell>
                    </TableRow>
                    {parseFloat(calculateSemesterGPA(selectedSemesterData.subjects)) > 3.5 && (
                      <TableRow sx={{ backgroundColor: 'white'}}>
                        <TableCell colSpan={5} sx={{ border: '1px solid grey', padding: '8px', textAlign: 'center', fontWeight: 'bold' }}>Less Demerit </TableCell>
                      </TableRow>
                    )}
                    <TableRow sx={{ border: '1px solid black', backgroundColor: '#e0e0e0' }}>
                      <TableCell colSpan={4} sx={{ border: '1px solid grey', padding: '8px' }}><strong>CGPA:</strong></TableCell>
                      <TableCell sx={{ border: '1px solid grey', padding: '8px', textAlign:'center'  }}><strong>{cgpa}</strong></TableCell>
                    </TableRow>
                  </>
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} sx={{ border: '1px solid grey', textAlign: 'center', padding: '8px' }}>No data for selected semester</TableCell>
                  </TableRow>
                )
              ) : (
                semesters.map((sem, semIndex) => (
                  <React.Fragment key={sem.semester}>
                    <TableRow>
                      <TableCell colSpan={5}  sx={{ fontWeight: 'bold', padding: '3px', pl:'10px', backgroundColor: '#e0e0e0', border: '1px solid black'}}>
                        Semester {sem.semester}
                      </TableCell>
                    </TableRow>
                    {sem.subjects.map((subject, index) => {
                      const course = data.courses.find(c => c.name === subject.subject);
                      return (
                        <TableRow key={index}>
                          <TableCell sx={{ textAlign: 'center', padding: '2px', border: '1px solid grey' ,fontSize:'small'}}>{course?.courseId || 'N/A'}</TableCell>
                          <TableCell sx={{ textAlign: 'center', padding: '2px', border: '1px solid grey' ,fontSize:'small'}}>{subject.subject}</TableCell>
                          <TableCell sx={{ textAlign: 'center', padding: '2px', border: '1px solid grey' ,fontSize:'small'}}>{subject.creditHours}</TableCell>
                          <TableCell sx={{ textAlign: 'center', padding: '2px', border: '1px solid grey' ,fontSize:'small'}}>{subject.marks}</TableCell>
                          <TableCell sx={{ textAlign: 'center', padding: '2px', border: '1px solid grey' ,fontSize:'small'}}>{calculateGPA(subject.marks)}</TableCell>
                        </TableRow>
                      );
                    })}
                    <TableRow sx={{ border: '1px solid black',backgroundColor: '#e0e0e0' }}>
                      <TableCell colSpan={4} sx={{ border: '1px solid grey', padding: '3px' , pl:'10px' }}><strong>Semester GPA:</strong></TableCell>
                      <TableCell sx={{ border: '1px solid grey', padding: '3px', textAlign:'center' }}><strong>{calculateSemesterGPA(sem.subjects)}</strong></TableCell>
                    </TableRow>
                    {parseFloat(calculateSemesterGPA(sem.subjects)) > 3.5 && (
                      <TableRow sx={{ backgroundColor: 'white' }}>
                        <TableCell colSpan={5} sx={{ border: '1px solid grey', padding: '3px', textAlign: 'center', fontWeight: 'bold' }}>Demerit Less</TableCell>
                      </TableRow>
                    )}
                    {semIndex === semesters.length - 1 && (
                      <TableRow sx={{ border: '1px solid black', backgroundColor: '#e0e0e0' }}>
                        <TableCell colSpan={4} sx={{ border: '1px solid grey', padding: '3px', pl:'10px' }}><strong>CGPA:</strong></TableCell>
                        <TableCell sx={{ border: '1px solid grey', padding: '3px', textAlign:'center'}}><strong>{cgpa}</strong></TableCell>
                      </TableRow>
                    )}
                  </React.Fragment>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
      
    </Box>
  );
};

export default Transcript;