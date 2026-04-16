import React from 'react';
import {
  Box,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Divider,
  List,
  ListItem,
  ListItemText,
  Paper,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useTheme } from '../contexts/ThemeContext';

const Help = ({ user }) => {
  const { darkMode } = useTheme();

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h4" fontWeight="bold" mb={1} sx={{ color: darkMode ? "#fff" : "#1a237e" }}>
        Help Center
      </Typography>

      <Paper sx={{ p: 1, mb: 2, backgroundColor: darkMode ? 'white' : '#f5f5f5' }}>
        <Typography variant="h6" gutterBottom sx={{fontSize:'medium', fontWeight: 'bold'}}>
          Welcome to the Student Information Portal Help Page!
        </Typography>
        <Typography variant="body1" sx={{fontSize:'small'}}>
          This page is designed to help you navigate and make the most of your student portal experience. Here, you'll find guides, FAQs, and tips on using various features.
        </Typography>
      </Paper>

      <Divider sx={{ my: 1 }} />

      {/* Getting Started */}
      <Typography variant="h5" fontWeight="bold" mb={1} sx={{ color: darkMode ? "#fff" : "#1a237e" }}>
        Getting Started
      </Typography>
      <Box>
        <Typography variant="body1">
          To get started with the portal, log in using your student credentials. Once logged in, you'll see the dashboard with various options in the sidebar.
        </Typography>
        <List>
          <ListItem sx={{pt: '0'}}>
            <ListItemText primary="Dashboard: Overview of your academic information." />
          </ListItem>
          <ListItem sx={{pt: '0'}}>
            <ListItemText primary="Courses: View and manage your enrolled courses." />
          </ListItem>
          <ListItem sx={{pt: '0'}}>
            <ListItemText primary="Time Table: Check your class schedule." />
          </ListItem>
          <ListItem sx={{pt: '0'}}>
            <ListItemText primary="Teachers: Information about your instructors." />
          </ListItem>
          <ListItem sx={{pt: '0'}}>
            <ListItemText primary="Transcript: View your grades and academic record." />
          </ListItem>
        </List>
      </Box>

      <Divider sx={{ my: 0}} />

      {/* Frequently Asked Questions */}
      <Typography variant="h5" fontWeight="bold" mb={1} sx={{ color: darkMode ? "#fff" : "#1a237e" }}>
        Frequently Asked Questions
      </Typography>
      <Accordion sx={{ mb: 1, backgroundColor: darkMode ? 'white' : '#fff' }}>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography>How do I update my profile information?</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Click on "My Profile" in the sidebar. You can edit your personal details, address, and other information from there.
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion sx={{ mb: 1, backgroundColor: darkMode ? 'white' : '#fff' }}>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography>How can I view my grades?</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Go to the "Transcript" section to see your GPA, individual course grades, and overall academic performance.
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion sx={{ mb: 1, backgroundColor: darkMode ? 'white' : '#fff' }}>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography>What should I do if I forget my password?</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Contact the university administration or IT support for password reset assistance. This portal does not handle password resets directly.
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion sx={{ mb: 1, backgroundColor: darkMode ? 'white' : '#fff' }}>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography>How do I access my timetable?</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Navigate to "Time Table" in the sidebar. Select your semester to view your class schedule, including dates, times, and locations.
          </Typography>
        </AccordionDetails>
      </Accordion>

      <Divider sx={{ my: 1 }} />

      {/* Contact Support */}
      <Typography variant="h5" fontWeight="bold" mb={1} sx={{ color: darkMode ? "#fff" : "#1a237e" }}>
        Contact Support
      </Typography>
      <Box sx={{ mb: 1 }}>
        <Typography variant="body1" mb={1}>
          If you need further assistance, please reach out to our support team:
        </Typography>
        <List>
          <ListItem sx={{pt: '0'}}>
            <ListItemText primary="Email: support@lcwu.edu.pk" />
          </ListItem>
          <ListItem sx={{pt: '0'}}>
            <ListItemText primary="Phone: +92-42-12345678" />
          </ListItem>
          <ListItem sx={{pt: '0'}}>
            <ListItemText primary="Office Hours: Monday to Friday, 9 AM - 5 PM" />
          </ListItem>
        </List>
      </Box>

      <Divider sx={{ my: 1 }} />

      {/* Tips and Tricks */}
      <Typography variant="h5" fontWeight="bold" mb={1} sx={{ color: darkMode ? "#fff" : "#1a237e" }}>
        Tips and Tricks
      </Typography>
      <List>
        <ListItem sx={{pt: '0'}}>
          <ListItemText primary="Use the sidebar to quickly navigate between sections." />
        </ListItem>
        <ListItem sx={{pt: '0'}}>
          <ListItemText primary="Check your timetable regularly for any schedule changes." />
        </ListItem>
        <ListItem sx={{pt: '0'}}>
          <ListItemText primary="Keep your profile information up to date for accurate records." />
        </ListItem>
        <ListItem sx={{pt: '0'}}>
          <ListItemText primary="Download your transcript for official purposes when needed." />
        </ListItem>
      </List>
    </Box>
  );
};

export default Help;