// React
import { useState, useRef } from "react";

// MUI Components
import {
  Typography,
  Avatar,
  Box,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableRow
} from "@mui/material";

// Icons
import { Camera } from "lucide-react";
import EditIcon from "@mui/icons-material/Edit";
import SaveIcon from "@mui/icons-material/Save";
import CancelIcon from "@mui/icons-material/Cancel";

// Custom Hooks & Components
import { useTheme } from "../contexts/ThemeContext";
import Button from "../components/Button";

const getProfileImage = (profilePath) => {
  if (!profilePath) return null;
  if (profilePath.startsWith("../")) {
    return new URL(profilePath, import.meta.url).href;
  }
  return profilePath;
};

function PersonalInfo({ user }) {
  if (!user) {
    return <div>User data not available</div>;
  }

  const { darkMode } = useTheme();

  const [isEditing, setIsEditing] = useState(false);
  const [editedProfile, setEditedProfile] = useState(user.studentProfile);
  const [editedLocation, setEditedLocation] = useState(user.location);
  const [editedEmail, setEditedEmail] = useState(user.email);
  const [cnic1, setCnic1] = useState('');
  const [cnic2, setCnic2] = useState('');
  const [cnic3, setCnic3] = useState('');
  const [isSSNAdded, setIsSSNAdded] = useState(false);
  const [ssn, setSsn] = useState('');
  const [error, setError] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => setEditedProfile(e.target.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedProfile(user.studentProfile);
    setEditedLocation(user.location);
    setEditedEmail(user.email);
    setIsEditing(false);
  };

  const handleAddSSN = () => {
    if (!cnic1.trim() || !cnic2.trim() || !cnic3.trim()) {
      setError(true);
      return;
    }
    setError(false);
    const fullSSN = `${cnic1}-${cnic2}-${cnic3}`;
    setSsn(fullSSN);
    setIsSSNAdded(true);
  };

  const handleCancelSSN = () => {
    setCnic1('');
    setCnic2('');
    setCnic3('');
    setIsSSNAdded(false);
    setError(false);
  };

  return (
    <>
      <div className="info-card">
        <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
          <Typography variant="h5" sx={{ color: darkMode ? 'black' : 'white', fontWeight: "bold", fontSize: "18px" }}>Personal Information</Typography>
          {!isEditing ? (
            <Button
              className="btn"
              onClick={() => setIsEditing(true)}
              style={!darkMode ? { background: "white", color: "black", border: 'none', padding: '6px 12px', fontSize: '0.875rem' } : { color: "#fff", background: "#1e3a8a", border: 'none', padding: '6px 12px', fontSize: '0.875rem' }}
            >
              <EditIcon style={{ marginRight: '8px', fontSize: '1rem' }} />
              Edit
            </Button>
          ) : (
            <Box>
              <Button
                className="btn"
                onClick={handleSave}
                style={{ background: "#1a1a3e", color: "white", border: 'none', padding: '6px 12px', fontSize: '0.875rem', marginRight: '8px' }}
              >
                <SaveIcon style={{ marginRight: '8px', fontSize: '1rem' }} />
                Save
              </Button>
              <Button
                className="btn"
                onClick={handleCancel}
                style={!darkMode ? { background: "White", color: "Black", border: 'none', padding: '6px 12px', fontSize: '0.875rem' } : { color: "white", background: "black", border: 'none', padding: '6px 12px', fontSize: '0.875rem' }}
              >
                <CancelIcon style={{ marginRight: '8px', fontSize: '1rem' }} />
                Cancel
              </Button>
            </Box>
          )}
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, position: 'relative' }}>
          <Avatar src={getProfileImage(editedProfile)} sx={{ width: 120, height: 120, mr: 2 }} />
          {isEditing && (
            <Box sx={{ position: 'absolute', top: 0, left: 0, width: 120, height: 120, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.5)', borderRadius: '50%', cursor: 'pointer', }}
              onClick={() => fileInputRef.current.click()}
            >
              <Camera size={32} color="white" />
            </Box>
          )}
        </Box>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileSelect}
          style={{ display: 'none' }}
          accept="image/*"
        />
        <Table sx={{ border: 'none', '& .MuiTableCell-root': { border: 'none', padding: '4px 8px' } }}>
          <TableBody>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold',fontSize:"13px", width: '150px', color: darkMode ? 'black' : 'white' }}>Name</TableCell>
              <TableCell sx={{ color: darkMode ? 'black' : 'white' ,fontSize:"13px" }}>{user.name}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold', color: darkMode ? 'black' : 'white' ,fontSize:"13px" }}>Father's Name</TableCell>
              <TableCell sx={{ color: darkMode ? 'black' : 'white' ,fontSize:"13px" }}>{user.fatherName}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold', color: darkMode ? 'black' : 'white' ,fontSize:"13px" }}>Location</TableCell>
              <TableCell sx={{ color: darkMode ? 'black' : 'white',fontSize:"13px" }}>
                {isEditing ? (
                  <TextField
                    value={editedLocation}
                    onChange={(e) => setEditedLocation(e.target.value)}
                    size="small" style={{ border: `2px solid ${darkMode ? 'black' : 'white'}`, outline: "none" }}
                  />
                ) : (
                  <Typography>{editedLocation}</Typography>
                )}
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold', color: darkMode ? 'black' : 'white',fontSize:"13px" }}>Roll No</TableCell>
              <TableCell sx={{ color: darkMode ? 'black' : 'white',fontSize:"13px" }}>{user.rollNo}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold', color: darkMode ? 'black' : 'white',fontSize:"13px" }}>Department</TableCell>
              <TableCell sx={{ color: darkMode ? 'black' : 'white',fontSize:"13px" }}>{user.department}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold', color: darkMode ? 'black' : 'white',fontSize:"13px" }}>Email</TableCell>
              <TableCell sx={{ color: darkMode ? 'black' : 'white',fontSize:"13px" }}>
                {isEditing ? (
                  <TextField
                    value={editedEmail}
                    onChange={(e) => setEditedEmail(e.target.value)}
                    size="small" style={{ border: `2px solid ${darkMode ? 'black' : 'white'}`, outline: "none" }}
                  />
                ) : (
                  <Typography>{editedEmail}</Typography>
                )}
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold', color: darkMode ? 'black' : 'white' }}>Semester</TableCell>
              <TableCell sx={{ color: darkMode ? 'black' : 'white' }}>{user.semester}</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
      <div className="info-card">
        <Typography variant="h5" sx={{ mb: 2, color: darkMode ? 'black' : 'white', fontWeight: 'bold',fontSize:"18px" }}>Student Identity</Typography>
        <Table sx={{ border: 'none', '& .MuiTableCell-root': { border: 'none', padding: '4px 8px' } }}>
          <TableBody>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold', width: '150px', color: darkMode ? 'black' : 'white', fontSize: "13px" }}>Name</TableCell>
              <TableCell sx={{ color: darkMode ? 'black' : 'white', fontSize: "13px" }}>{user.name}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold', color: darkMode ? 'black' : 'white', fontSize: "13px" }}>Father's Name</TableCell>
              <TableCell sx={{ color: darkMode ? 'black' : 'white', fontSize: "13px" }}>{user.fatherName}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold', color: darkMode ? 'black' : 'white', fontSize: "13px" }}>Student ID</TableCell>
              <TableCell sx={{ color: darkMode ? 'black' : 'white', fontSize: "13px" }}>{user.studentIdNumber}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold', color: darkMode ? 'black' : 'white', fontSize: "13px" }}>Roll No</TableCell>
              <TableCell sx={{ color: darkMode ? 'black' : 'white', fontSize: "13px" }}>{user.rollNo}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold', color: darkMode ? 'black' : 'white',fontSize:"13px" }}>Semester</TableCell>
              <TableCell sx={{ color: darkMode ? 'black' : 'white', fontSize:"13px" }}>{user.semester}</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
      <div className="info-card">
        <Typography variant="h5" sx={{ mb: 2, color: darkMode ? 'black' : 'white', fontWeight: 'bold', fontSize: "18px" }}>Student ID Number & Card ID</Typography>
        <Table sx={{ border: 'none', '& .MuiTableCell-root': { border: 'none', padding: '4px 8px' } }}>
          <TableBody>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold', width: '150px', color: darkMode ? 'black' : 'white', fontSize: "13px" }}>Student ID Number</TableCell>
              <TableCell sx={{ color: darkMode ? 'black' : 'white', fontSize: "13px" }}>{user.studentIdNumber}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold', color: darkMode ? 'black' : 'white', fontSize: "13px" }}>Card ID</TableCell>
              <TableCell sx={{ color: darkMode ? 'black' : 'white', fontSize: "13px" }}>{user.CardID}</TableCell>
            </TableRow>
          </TableBody>
        </Table>
        <Typography sx={{ mt: 2, color: darkMode ? 'black' : 'white', fontSize:"13px" }}>
          Your Carnegie Mellon Card ID number is also printed on your Carnegie Mellon ID Card.
        </Typography>
        <Typography sx={{ mt: 1, color: darkMode ? 'black' : 'white', fontSize:"13px" }}>
          If you believe your Student ID number is incorrect, you can submit a Student ID Number Change Form to The HUB. You will need official documentation to make this change.
        </Typography>
      </div>
      <div className="info-card">
        <Typography variant="h5" sx={{ mb: 2, color: darkMode ? 'black' : 'white', fontWeight: 'bold', fontSize: "18px" }}>Computerized National Identity Card</Typography>
        <Typography sx={{ mb: 2, color: darkMode ? 'black' : 'white', fontSize:"13px" }}>
          Carnegie Mellon does not have your Carnegie Mellon does not have your Social Security Number (SSN) on file. Please enter your SSN, so that we may use your SSN for loan deferment, federal financial aid matching and for completing your 1098T for federal tax credits.
          This service is only for entering an SSN that we will use for that reporting. For changes to SSNs or Student ID numbers, please visit The HUB. (SSN) on file. Please enter your SSN, so that we may use your SSN for loan deferment, federal financial aid matching and for completing your 1098T for federal tax credits.
        </Typography>
        <Typography sx={{ mb: 2, color: darkMode ? 'black' : 'white', fontSize:"13px" }}>
          This service is only for entering an SSN that we will use for that reporting. For changes to SSNs or Student ID numbers, please visit The HUB.
        </Typography>
        {!isSSNAdded ? (
          <>
            <Box sx={{ display: 'flex', alignItems: 'center', m: 1 }}> CNIC:
              <TextField
                value={cnic1}
                onChange={(e) => setCnic1(e.target.value.replace(/\D/g, '').slice(0, 5))}
                inputProps={{ maxLength: 5 }}
                size="small"
                error={error}
                sx={{ mr: 1, width: 80, marginLeft: "9px", border: "2px solid white", '& .MuiInputBase-input': { color: darkMode ? 'black' : 'white' } }}
              />
              <Typography sx={{ mr: 1, color: darkMode ? 'black' : 'white' }}>-</Typography>
              <TextField
                value={cnic2}
                onChange={(e) => setCnic2(e.target.value.replace(/\D/g, '').slice(0, 7))}
                inputProps={{ maxLength: 7 }}
                size="small"
                error={error}
                sx={{ mr: 1, width: 120, border: "2px solid white", '& .MuiInputBase-input': { color: darkMode ? 'black' : 'white' } }}
              />
              <Typography sx={{ mr: 1, color: darkMode ? 'black' : 'white' }}>-</Typography>
              <TextField
                value={cnic3}
                onChange={(e) => setCnic3(e.target.value.replace(/\D/g, '').slice(0, 1))}
                inputProps={{ maxLength: 1 }}
                size="small"
                error={error}
                sx={{ width: 40, border: "2px solid white", '& .MuiInputBase-input': { color: darkMode ? 'black' : 'white' } }}
              />
            </Box>
            {error && <Typography color="error" sx={{ mt: 1 }}>Please fill all SSN fields</Typography>}
          </>
        ) : (
          <Box sx={{ display: 'flex', alignItems: 'center', m: 1 }}> CNIC:
            <Typography sx={{ color: darkMode ? 'black' : 'white', marginLeft: "9px" }}>{ssn}</Typography>
          </Box>
        )}
        {!isSSNAdded && (
          <Box sx={{ mt: 2 }}>
            <Button variant="contained" onClick={handleAddSSN} sx={{ mr: 1 }}>Add</Button>
            <Button variant="outlined" onClick={handleCancelSSN} style={{ marginLeft:"13px", color: 'white'}}>Cancel</Button>
          </Box>
        )}
      </div>
    </>
  );
}
export default PersonalInfo;