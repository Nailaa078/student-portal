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
      <Typography variant="h4" fontWeight="bold" mb={1} sx={{ color: darkMode ? "#fff" : "#1a237e", fontSize:'larger' }}>
        Help Center
      </Typography>

      <Paper sx={{ p: 1, mb: 2, backgroundColor: 'white' }}>
        <Typography variant="h6" gutterBottom sx={{fontSize:'medium', fontWeight: 'bold'}}>
          Welcome to the Student Information Portal Help Page!
        </Typography>
        <Typography variant="body1" sx={{fontSize:'15px'}}>
          This page is designed to help you navigate and make the most of your student portal experience. Here, you'll find guides, FAQs, and tips on using various features.
        </Typography>
      </Paper>

      <Divider sx={{ my: 1 }} />

      {/* Getting Started */}
      <Typography variant="h5" fontWeight="bold" mb={1} sx={{ color: darkMode ? "#fff" : "#1a237e", fontSize:'larger' }}>
        Getting Started
      </Typography>
      <Box>
        <Typography variant="body1">
          To get started with the portal, log in using your student credentials. Once logged in, you'll see the dashboard with various options in the sidebar.
        </Typography>
        <List>
          <ListItem sx={{pt: '0', fontSize:'15px'}}><strong> Dashboard:</strong> Overview of your academic information.</ListItem>
          <ListItem sx={{pt: '0', fontSize:'15px'}}><strong>Courses:</strong>  View and manage your enrolled courses.</ListItem>
          <ListItem sx={{pt: '0', fontSize:'15px'}}><strong>Time Table:</strong>  Check your class schedule.</ListItem>
          <ListItem sx={{pt: '0', fontSize:'15px'}}><strong>Teachers:</strong>  Information about your instructors.</ListItem>
          <ListItem sx={{pt: '0', fontSize:'15px'}}><strong>Transcript:</strong> View your grades and academic record.</ListItem>
        </List>
      </Box>

      <Divider sx={{ my: 1}} />

      {/* Frequently Asked Questions */}
      <Typography variant="h5" fontWeight="bold" mb={1} sx={{ color: darkMode ? "#fff" : "#1a237e", fontSize:'larger' }}>
        Frequently Asked Questions
      </Typography>
      <Accordion sx={{ mb: 1, backgroundColor: darkMode ? 'white' : '#fff' }}>
        <AccordionSummary className='margin-none' expandIcon={<ExpandMoreIcon/>} >
          <Typography><strong> How do I update my profile information? </strong> </Typography>
        </AccordionSummary>
        <AccordionDetails sx={{pt:0, pb:1}}>
          <Typography sx={{fontSize:'15px'}}>
            Click on "My Profile" in the sidebar. You can edit your personal details, address, and other information from there.
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion sx={{ mb: 1, backgroundColor: darkMode ? 'white' : '#fff' }}>
        <AccordionSummary className='margin-none' expandIcon={<ExpandMoreIcon />}>
          <Typography><strong> How can I view my grades? </strong> </Typography>
        </AccordionSummary>
        <AccordionDetails sx={{pt:0, pb:1}}>
          <Typography sx={{fontSize:'15px'}}>
            Go to the "Transcript" section to see your GPA, individual course grades, and overall academic performance.
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion sx={{ mb: 1, backgroundColor: darkMode ? 'white' : '#fff' }}>
        <AccordionSummary className='margin-none' expandIcon={<ExpandMoreIcon />}>
          <Typography><strong> What should I do if I forget my password? </strong> </Typography>
        </AccordionSummary>
        <AccordionDetails sx={{pt:0, pb:1}}>
          <Typography sx={{fontSize:'15px'}}>
            Contact the university administration or IT support for password reset assistance. This portal does not handle password resets directly.
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion sx={{ mb: 1, backgroundColor: darkMode ? 'white' : '#fff' }}>
        <AccordionSummary className='margin-none' expandIcon={<ExpandMoreIcon/>}>
          <Typography><strong> How do I access my timetable? </strong> </Typography>
        </AccordionSummary>
        <AccordionDetails sx={{pt:0, pb:1}}>
          <Typography sx={{fontSize:'15px'}}>
            Navigate to "Time Table" in the sidebar. Select your semester to view your class schedule, including dates, times, and locations.
          </Typography>
        </AccordionDetails>
      </Accordion>

      <Divider sx={{ my: 1 }} />

      {/* Contact Support */}
      <Typography variant="h5" fontWeight="bold" mb={1} sx={{ color: darkMode ? "#fff" : "#1a237e", fontSize:'larger' }}>
        Contact Support
      </Typography>
      <Box sx={{ mb: 1 }}>
        <Typography variant="body1" mb={1}>
          If you need further assistance, please reach out to our support team:
        </Typography>
        <List>
          <ListItem sx={{pt: '0', fontSize:'15px'}}><strong> Email:</strong> support@lcwu.edu.pk </ListItem>
          <ListItem sx={{pt: '0', fontSize:'15px'}}><strong> Phone:</strong> +92-42-12345678 </ListItem>
          <ListItem sx={{pt: '0', fontSize:'15px'}}><strong> Office</strong> Hours: Monday to Friday, 9 AM - 5 PM </ListItem>
        </List>
      </Box>

      <Divider sx={{ my: 1 }} />

      {/* Tips and Tricks */}
      <Typography variant="h5" fontWeight="bold" sx={{ color: darkMode ? "#fff" : "#1a237e", fontSize:'larger' }}>
        Tips and Tricks
      </Typography>
      <List sx={{ listStyleType: 'disc', pl: 2 }}>
        <ListItem sx={{pt: '0',fontSize:'15px', display: 'list-item'}}>Use the sidebar to quickly navigate between sections.</ListItem>
        <ListItem sx={{pt: '0',fontSize:'15px', display: 'list-item'}}>Check your timetable regularly for any schedule changes.</ListItem>
        <ListItem sx={{pt: '0',fontSize:'15px', display: 'list-item'}}>Keep your profile information up to date for accurate records.</ListItem>
        <ListItem sx={{pt: '0',fontSize:'15px', display: 'list-item'}}>Download your transcript for official purposes when needed.</ListItem>
      </List>
    </Box>
  );
};

export default Help;