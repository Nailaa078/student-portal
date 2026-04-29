// React
import React, { useState } from "react";

// MUI Components
import {
  Box,
  Typography,
  Avatar,
  List,
  ListItem,
  ListItemText,
  Button,
  Paper
} from "@mui/material";

// Icons
import {
  Folder,
  Mic,
  IdCard,
  Users,
  MapPin,
  Home,
  CreditCard,
  Hash
} from "lucide-react";

// Components
import PersonalInfo from "./PersonalInfo";
import FamilyAndFriend from "./familyAndFriends";
import CampusAddress from "./CampusAddress";
import PermanentAddr from "./PermanentAddr";
import OffCampusResidence from "./OffCampusResidence";

// Styles
import "./DashBoard.css";

const getProfileImage = (profilePath) => {
  if (!profilePath) return null;
  if (profilePath.startsWith("../")) {
    return new URL(profilePath, import.meta.url).href;
  }
  return profilePath;
};
function StudentInfo({ user, setUserData }) {
  if (!user) {
    return <div>User data not available</div>;
  }

  const [activeSection, setActiveSection] = useState('Personal Information');
  const [isRecording, setIsRecording] = useState(false);
  const [recordedBlob, setRecordedBlob] = useState(null);
  const [mediaRecorder, setMediaRecorder] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      const chunks = [];

      recorder.ondataavailable = (e) => chunks.push(e.data);
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/webm' });
        setRecordedBlob(blob);
        localStorage.setItem('pronunciationAudio', URL.createObjectURL(blob));
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), (20000000));
      };

      recorder.start();
      setMediaRecorder(recorder);
      setIsRecording(true);
    } catch (err) {
      console.error('Error accessing microphone:', err);
    }
  };

  const stopRecording = () => {
    if (mediaRecorder) {
      mediaRecorder.stop();
      setIsRecording(false);
      mediaRecorder.stream.getTracks().forEach(track => track.stop());
    }
  };

  return (
    <Box className="student-info-container" sx={{ display: "flex", height: "auto", overflow: "hidden" }}>  {/*issue*/}

      {/* LEFT SIDEBAR */}
      <Paper elevation={1} className="student-info-paper" sx={{ width: 260, borderRight: "1px solid #ddd", display: 'flex', flexDirection: 'column' }}>
        {/* Profile */}
        <Box sx={{ textAlign: "center", p: 1 }} className="student-info-profile">
          <Avatar src={getProfileImage(user.studentProfile)} sx={{ width: 120, height: 120, margin: "auto" }} />
          <Box sx={{ mt: 1, background: "#1a1a3e", color: "#fff", padding: "6px", fontWeight: 500 }}>
            {user?.name}
          </Box>
        </Box>

        {/* Menu */}
        <Box sx={{ flex: 1, overflow: 'auto', scrollbarWidth: 'none' }} className="student-info-menu"><List>
          <ListItem onClick={() => setActiveSection('Personal Information')}>
            <Folder size={14} style={{ marginRight: 10 }} />
            <ListItemText size={14} style={{ cursor: "pointer" }} primary="Personal Information" />
          </ListItem>

          <ListItem onClick={() => setActiveSection('Pronunciation & Pronouns')}>
            <Mic size={14} style={{ marginRight: 10 }} />
            <ListItemText size={14} style={{ cursor: "pointer" }} primary="Pronunciation & Pronouns" />
          </ListItem>

          <ListItem onClick={() => setActiveSection('Family & Friends')}>
            <Users size={14} style={{ marginRight: 10 }} />
            <ListItemText size={14} style={{ cursor: "pointer" }} primary="Family & Friends" />
          </ListItem>

          <ListItem onClick={() => setActiveSection('Campus Address')}>
            <MapPin size={14} style={{ marginRight: 10 }} />
            <ListItemText size={14} style={{ cursor: "pointer" }} primary="Campus Address" />
          </ListItem>

          <ListItem onClick={() => setActiveSection('Off Campus Residence')}>
            <Home size={14} style={{ marginRight: 10 }} />
            <ListItemText size={14} style={{ cursor: "pointer" }} primary="Off Campus Residence" />
          </ListItem>

          <ListItem onClick={() => setActiveSection('Permanent Address')}>
            <Home size={14} style={{ marginRight: 10 }} />
            <ListItemText size={14} style={{ cursor: "pointer" }} primary="Permanent Address" />
          </ListItem>

        </List></Box>
      </Paper>

      {/* RIGHT CONTENT */}
      <Box className="student-info-right" sx={{ flex: 1, pb: 2, height: "auto", overflowY: "auto", }}>
        {(() => {
          if (activeSection === 'Personal Information') {
            return <PersonalInfo user={user} />;
          } else if (activeSection === 'Pronunciation & Pronouns') {
            return (
              <>
                <Typography variant="h5" className="student-info-title" sx={{ m: 3, mb: 1, fontWeight: "bold", fontSize: "18px" }}>
                  Pronunciation & Pronouns
                </Typography>
                <Typography className="student-info-desc" sx={{ m: 3, mt: 1, fontSize: "15px" }}>
                  Share your name pronunciation and phonetic spelling, as well as your
                  pronouns, with authorized academic and administrative advisors and
                  system users.
                </Typography>
                <Paper className="student-info-paper-right" sx={{ position: "relative", height: 250, display: "flex", justifyContent: "center", alignItems: "center", padding: 2, margin: "15px" }}>
                  <Button onClick={isRecording ? stopRecording : startRecording} variant="contained" sx={{ position: "absolute", top: 20, right: 20, background: "#1a1a3e", padding: "10px 20px" }}>
                    {isRecording ? 'Stop Recording' : 'Name Recorder / Pronouns'}
                  </Button>
                  <Mic size={160} color="#1a1a3e" style={{ opacity: 0.15 }} />
                </Paper>
                {showSuccess && <Typography sx={{ m: 3, color: 'green', fontWeight: "bolder" }}>Voice successfully recorded!</Typography>}
              </>
            );
          } else if (activeSection === 'Family & Friends') {
            return <FamilyAndFriend user={user} />;
          } else if (activeSection === 'Campus Address') {
            return <CampusAddress />;
          } else if (activeSection === 'Off Campus Residence') {
            return <OffCampusResidence user={user} setUserData={setUserData} />;
          } else if (activeSection === 'Permanent Address') {
            return <PermanentAddr user={user} setUserData={setUserData} />;
          } else {
            return <div>Select a section</div>;
          }
        })()}
      </Box>
    </Box>
  );
}

export default StudentInfo;