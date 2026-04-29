// React & Custom
import { useState } from "react";
import { useTheme } from "../contexts/ThemeContext";
import Button from "./Button";

// MUI Components
import {
  Card,
  CardContent,
  Typography,
  Box,
  TextField
} from "@mui/material";

// MUI Icons
import LocationOnIcon from "@mui/icons-material/LocationOn";
import HomeIcon from "@mui/icons-material/Home";
import BusinessIcon from "@mui/icons-material/Business";
import EditIcon from "@mui/icons-material/Edit";
import SaveIcon from "@mui/icons-material/Save";
import CancelIcon from "@mui/icons-material/Cancel";

function AddressCart({ type, address, showMap = false, coordinates, onSave }) {
  const { darkMode } = useTheme();
  const [isEditing, setIsEditing] = useState(false);
  const [editedAddress, setEditedAddress] = useState(address);

  const isEditable = type === 'permanent' || type === 'residence';

  const handleEdit = () => {
    setEditedAddress({ ...address });
    setIsEditing(true);
  };

  const handleSave = () => {
    onSave(editedAddress);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedAddress({ ...address });
    setIsEditing(false);
  };

  const getIcon = () => {
    switch (type) {
      case 'campus':
        return <BusinessIcon sx={{ color: "#90caf9" }} />;
      case 'permanent':
        return <HomeIcon sx={{ color: "#90caf9" }} />;
      case 'residence':
        return <LocationOnIcon sx={{ color: "#90caf9" }} />;
      default:
        return <LocationOnIcon sx={{ color: "#90caf9" }} />;
    }
  };

  const getTitle = () => {
    switch (type) {
      case 'campus':
        return 'Campus Address';
      case 'permanent':
        return 'Permanent Address';
      case 'residence':
        return 'Off-Campus Residence';
      default:
        return 'Address';
    }
  };

  return (
    <Card
      className="address-card"
      sx={{
        borderRadius: 3,
        boxShadow: 3,
        transition: "transform 0.2s, box-shadow 0.2s",
        "&:hover": { transform: "translateY(-4px)", boxShadow: 6 },
        background: "linear-gradient(135deg, #1a237e 0%, #283593 100%)",
        color: "#fff",
        minHeight: 200,
      }}
    >
      <CardContent>
        <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
          <Box display="flex" alignItems="center" gap={1}>
            {getIcon()}
            <Typography variant="h6" fontWeight="bold" fontSize={'18px'}>
              {getTitle()}
            </Typography>
          </Box>
          {isEditable && !isEditing && (
            <Button
              className="btn"
              onClick={handleEdit}
              style={!darkMode ? { background: "white", color: "black", border: 'none', padding: '6px 12px', fontSize: '0.875rem' } : { color: "#fff", background: "#1e3a8a", border: 'none', padding: '6px 12px', fontSize: '0.875rem' }}
            >
              <EditIcon style={{ marginRight: '8px', fontSize: '1rem' }} />
              Edit
            </Button>
          )}
          {isEditing && (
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

        {/* Country and Province */}
        <Box display="flex" gap={2} mb={2}>
          <Box flex={1}>
            <Typography variant="body2" sx={{ color: "white", mb: 0.5, fontSize: '13px' }}>Country</Typography>
            {isEditing ? (
              <TextField
                value={editedAddress.country}
                onChange={(e) => setEditedAddress({ ...editedAddress, country: e.target.value })}
                fullWidth
                size="small"
                sx={{ input: { color: darkMode ? "black" : "#fff", fontSize: '13px' }, fieldset: { borderColor: darkMode ? "black" : "#fff" } }}
              />
            ) : (
              <Typography variant="body2" sx={{ color: darkMode ? "black" : "white", border: `1px solid ${darkMode ? "black" : "#fff"}`, padding: '2px 6px', borderRadius: '4px', minHeight: '28px', display: 'flex', alignItems: 'center', fontSize: '13px' }}>
                {address.country}
              </Typography>
            )}
          </Box>
          <Box flex={1}>
            <Typography variant="body2" sx={{ color: "white", mb: 0.5, fontSize: '13px' }}>Province</Typography>
            {isEditing ? (
              <TextField
                value={editedAddress.province}
                onChange={(e) => setEditedAddress({ ...editedAddress, province: e.target.value })}
                fullWidth
                size="small"
                sx={{ input: { color: darkMode ? "black" : "#fff", fontSize: '13px' }, fieldset: { borderColor: darkMode ? "black" : "#fff" } }}
              />
            ) : (
              <Typography variant="body2" sx={!darkMode ? { color: "white", border: '1px solid white', padding: '2px 6px', borderRadius: '4px', minHeight: '28px', display: 'flex', alignItems: 'center', fontSize: '13px' } : { color: "white", border: '1px solid black', padding: '2px 6px', borderRadius: '4px', minHeight: '28px', display: 'flex', alignItems: 'center', fontSize: '13px' }}>
                {address.province}
              </Typography>
            )}
          </Box>
        </Box>

        {/* City and City Code */}
        <Box display="flex" gap={2} mb={2}>
          <Box flex={1}>
            <Typography variant="body2" sx={{ color: "white", mb: 0.5, fontSize: '13px' }}>City</Typography>
            {isEditing ? (
              <TextField
                value={editedAddress.city}
                onChange={(e) => setEditedAddress({ ...editedAddress, city: e.target.value })}
                fullWidth
                size="small"
                sx={{ input: { color: darkMode ? "black" : "#fff", fontSize: '13px' }, fieldset: { borderColor: darkMode ? "black" : "#fff" } }}
              />
            ) : (
              <Typography variant="body2" sx={!darkMode ? { color: "white", border: '1px solid white', padding: '2px 6px', borderRadius: '4px', minHeight: '28px', display: 'flex', alignItems: 'center', fontSize: '13px' } : { color: "white", border: '1px solid black', padding: '2px 6px', borderRadius: '4px', minHeight: '28px', display: 'flex', alignItems: 'center', fontSize: '13px' }}>
                {address.city}
              </Typography>
            )}
          </Box>
          <Box flex={1}>
            <Typography variant="body2" sx={{ color: "white", mb: 0.5, fontSize: '13px' }}>City Code</Typography>
            {isEditing ? (
              <TextField
                value={editedAddress.cityCode}
                onChange={(e) => setEditedAddress({ ...editedAddress, cityCode: e.target.value })}
                fullWidth
                size="small"
                sx={{ input: { color: darkMode ? "black" : "#fff", fontSize: '13px' }, fieldset: { borderColor: darkMode ? "black" : "#fff" } }}
              />
            ) : (
              <Typography variant="body2" sx={!darkMode ? { color: "white", border: '1px solid #fff', padding: '2px 6px', borderRadius: '4px', minHeight: '28px', display: 'flex', alignItems: 'center', fontSize: '13px' } : { color: "white", border: '1px solid black', padding: '2px 6px', borderRadius: '4px', minHeight: '28px', display: 'flex', alignItems: 'center', fontSize: '13px' }}>
                {address.cityCode}
              </Typography>
            )}
          </Box>
        </Box>

        {/* Street Address */}
        <Box mb={2}>
          <Typography variant="body2" sx={{ color: "white", mb: 0.5 }}>Street Address</Typography>
          {isEditing ? (
            <TextField
              value={editedAddress.streetAddress}
              onChange={(e) => setEditedAddress({ ...editedAddress, streetAddress: e.target.value })}
              fullWidth
              size="small"
              sx={{ input: { color: darkMode ? "black" : "#fff", fontSize: '14px' }, fieldset: { borderColor: darkMode ? "black" : "#fff" } }}
            />
          ) : (
            <Typography variant="body2"  sx={!darkMode ? { color: "white", border: '1px solid #fff', padding: '2px 6px', borderRadius: '4px', minHeight: '28px', display: 'flex', alignItems: 'center', fontSize: '13px' } : {color: "white", border: '1px solid black', padding: '2px 6px', borderRadius: '4px', minHeight: '28px', display: 'flex', alignItems: 'center', fontSize: '13px'}}>
              {address.streetAddress}
            </Typography>
          )}
        </Box>

        {/* Landlord details for residence */}
        {type === 'residence' && (
          <>
            <Typography variant="h6" sx={{ color: "white", mb: 1, fontWeight: "bold", fontSize: '14px' }}>Landlord Honor</Typography>
            <Box display="flex" gap={2} mb={2}>
              <Box flex={1}>
                <Typography variant="body2" sx={{ color: "white", mb: 0.5, fontSize: '13px' }}>Name</Typography>
                {isEditing ? (
                  <TextField
                    value={editedAddress.landlordName || ''}
                    onChange={(e) => setEditedAddress({ ...editedAddress, landlordName: e.target.value })}
                    fullWidth
                    size="small"
                    sx={!darkMode ? { input: { color: "#fff", fontSize: '13px' }, fieldset: { borderColor: "#fff" } } : { input: { color: "black", fontSize: '13px' }, fieldset: { borderColor: "black" } }}
                  />
                ) : (
                  <Typography variant="body2" sx={!darkMode ? { color: "white", border: '1px solid #fff', padding: '2px 6px', borderRadius: '4px', minHeight: '28px', display: 'flex', alignItems: 'center', fontSize: '13px' } : { color: "white", border: '1px solid black', padding: '2px 6px', borderRadius: '4px', minHeight: '28px', display: 'flex', alignItems: 'center', fontSize: '13px' }}>
                    {address.landlordName || ''}
                  </Typography>
                )}
              </Box>
              <Box flex={1}>
                <Typography variant="body2" sx={{ color: "white", mb: 0.5 }}>Contact No</Typography>
                {isEditing ? (
                  <TextField
                    value={editedAddress.landlordContact || ''}
                    onChange={(e) => setEditedAddress({ ...editedAddress, landlordContact: e.target.value })}
                    fullWidth
                    size="small"
                    sx={!darkMode ? { input: { color: "#fff", fontSize: '13px' }, fieldset: { borderColor: "#fff" } } : { input: { color: "black", fontSize: '13px' }, fieldset: { borderColor: "black" } }}
                  />
                ) : (
                  <Typography variant="body2" sx={!darkMode ? { color: "white", border: '1px solid #fff', padding: '2px 6px', borderRadius: '4px', minHeight: '28px', display: 'flex', alignItems: 'center', fontSize: '13px' } : { color: "white", border: '1px solid black', padding: '2px 6px', borderRadius: '4px', minHeight: '28px', display: 'flex', alignItems: 'center', fontSize: '13px' }}>
                    {address.landlordContact || ''}
                  </Typography>
                )}
              </Box>
            </Box>
          </>
        )}

        {showMap && coordinates && (
          <Box mt={2} className="map-container">
            <iframe
              src={`https://www.openstreetmap.org/export/embed.html?bbox=${coordinates.lng - 0.01}%2C${coordinates.lat - 0.01}%2C${coordinates.lng + 0.01}%2C${coordinates.lat + 0.01}&layer=mapnik&marker=${coordinates.lat}%2C${coordinates.lng}`}
              width="100%"
              height="200"
              style={{ border: 0, borderRadius: '8px' }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </Box>
        )}
      </CardContent>
    </Card>
  );
}

export default AddressCart;
