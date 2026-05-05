import React from "react";
import {
  Box,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
} from "@mui/material";

const SemesterSelector = ({
  schedules,
  selectedSchedule,
  setSelectedSchedule,
  isCurrentOrLatestSemester,
  onPlanNewSchedule,
}) => {
  return (
    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1, padding: "4px" }}>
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
          onClick={onPlanNewSchedule}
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
      </Box>
    </Box>
  );
};

export default SemesterSelector;