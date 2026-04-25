import React, { useState } from 'react';
import {
  Box,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import { useTheme } from '../contexts/ThemeContext';
import data from '../Data/StudentsData.json';
import Button from '../components/Button';
import { Download, AlertCircle, CheckCircle } from 'lucide-react';

import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

import FeeVoucherSlip from '../components/FeeVoucherSlip';

const generateInvoiceNumber = () =>
  Math.floor(10000000000 + Math.random() * 90000000000).toString();

const getFeeData = (sem) => {
  if (!sem) return null;
  const semesterKey = String(sem);
  const semesterFee = data.feeStructure?.semesterWiseFees?.[semesterKey];
  return semesterFee ? { ...semesterFee } : { ...data.feeStructure?.baseFeeStructure };
};

const getIssueAndDueDates = (sem, studentData) => {
  if (!sem || !studentData) return { issueDate: '', dueDate: '' };
  const termString = (studentData.semesterTerms || [])[sem - 1];
  if (!termString) return { issueDate: '', dueDate: '' };
  const [season, year] = termString.split(' ');
  const yearNum = parseInt(year, 10);
  if (isNaN(yearNum)) return { issueDate: '', dueDate: '' };
  if (season === 'Spring') return { issueDate: `02-04-${yearNum}`, dueDate: `11-04-${yearNum}` };
  if (season === 'Fall')   return { issueDate: `20-11-${yearNum}`, dueDate: `29-11-${yearNum}` };
  return { issueDate: '', dueDate: '' };
};

const COPY_LABELS = [
  "Student's Copy",
  "Department's Copy",
  "Office's Copy",
  "Bank's Copy",
];

const Fees = ({ user }) => {
  const { darkMode } = useTheme();
  const [selectedSemester, setSelectedSemester] = useState(user?.semester || '');
  const [invoiceNo, setInvoiceNo] = useState(generateInvoiceNumber());

  const semesterOptions = user?.semester
    ? Array.from({ length: user.semester }, (_, i) => i + 1)
    : [];

  const studentData = data.students?.find(
    (s) => s.studentIdNumber === user?.studentIdNumber || s.rollNo === user?.rollNo,
  );

  // ── Fee Status from JSON ──────────────────────────────────────────────────
  const getFeeStatus = (sem) => {
    if (!sem || !studentData?.feeStatus) return null;
    const entry = studentData.feeStatus.find(f => f.semester === Number(sem));
    return entry ? entry.status : null;
  };

  const currentFeeStatus = selectedSemester ? getFeeStatus(selectedSemester) : null;
  const isPaid = currentFeeStatus === 'paid';
  const isUnpaid = currentFeeStatus === 'unpaid';

  const semesterTerm = selectedSemester
    ? (studentData?.semesterTerms?.[selectedSemester - 1] || '').split(' ')[0]
    : '';

  const selectedSemesterData = selectedSemester
    ? getFeeData(Number(selectedSemester))
    : null;

  const { issueDate, dueDate } = selectedSemester
    ? getIssueAndDueDates(Number(selectedSemester), studentData)
    : { issueDate: '', dueDate: '' };

  const feeRows = selectedSemesterData
    ? [
        { label: 'ID Card Fee',                       amount: selectedSemesterData.idCardFee           ?? 370,   semester: semesterTerm },
        { label: 'Library Security',                  amount: selectedSemesterData.libraryFee          ?? 2590,  semester: semesterTerm },
        { label: 'Computer Fund',                     amount: selectedSemesterData.computerLabFee      ?? 1300,  semester: semesterTerm },
        { label: 'Departmental Development Fund',     amount: selectedSemesterData.deptDevelopmentFund ?? 3080,  semester: semesterTerm },
        { label: 'General Fund',                      amount: selectedSemesterData.generalFund         ?? 4180,  semester: semesterTerm },
        { label: 'Medical Fund',                      amount: selectedSemesterData.medicalFee          ?? 500,   semester: semesterTerm },
        { label: 'Sports and Fitness Fund',           amount: selectedSemesterData.sportsFee           ?? 370,   semester: semesterTerm },
        { label: 'Tuition Fee',                       amount: selectedSemesterData.tuitionFee          ?? 18160, semester: semesterTerm },
        { label: 'Admission Fee',                     amount: selectedSemesterData.admissionFee        ?? 5170,  semester: semesterTerm },
        { label: 'Registration Fee',                  amount: selectedSemesterData.registrationFee     ?? 2090,  semester: semesterTerm },
        { label: 'Magazine Fund',                     amount: selectedSemesterData.magazineFee         ?? 800,   semester: semesterTerm },
        { label: 'Transport Fund',                    amount: selectedSemesterData.transportFee        ?? 650,   semester: semesterTerm },
        { label: 'Examination/Thesis Evaluation Fee', amount: selectedSemesterData.examFee             ?? 4140,  semester: semesterTerm },
      ].filter((r) => r.amount > 0)
    : [];

  const totalAmount = feeRows.reduce((sum, r) => sum + r.amount, 0);

  const slipProps = { invoiceNo, user, issueDate, dueDate, feeRows, totalAmount };

  const handleDownload = () => {
    const input = document.getElementById('fee-challan-grid');
    html2canvas(input, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('l', 'mm', 'a4');
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const imgRatio = canvas.height / canvas.width;
      const imgW = pageWidth - 10;
      const imgH = imgW * imgRatio;
      pdf.addImage(imgData, 'PNG', 5, 5, imgW, Math.min(imgH, pageHeight - 10));
      pdf.save(`FeeVoucher_Semester${selectedSemester}.pdf`);
    });
  };

  return (
    <Box
      sx={{
        padding: 2,
        background: darkMode
          ? 'linear-gradient(135deg, #0d47a1 0%, #1976d2 50%, #42a5f5 100%)'
          : '#f5f5f5',
        minHeight: '100vh',
      }}
    >
      {/* ── Top Bar: Selector + Download ── */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <FormControl sx={{ minWidth: 150, height: 30 }} size="small">
          <InputLabel
            id="fee-semester-label"
            style={{ color: darkMode ? '#ffffff' : '#1a237e' }}
          >
            Select Semester
          </InputLabel>
          <Select
            labelId="fee-semester-label"
            style={{ color: darkMode ? '#ffffff' : '#1a237e' }}
            value={selectedSemester}
            label="Select Semester"
            onChange={(e) => {
              setSelectedSemester(e.target.value);
              setInvoiceNo(generateInvoiceNumber());
            }}
            IconComponent={() => null}
          >
            {semesterOptions.map((sem) => (
              <MenuItem key={sem} value={sem} sx={{ color: 'black' }}>
                Semester {sem}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {selectedSemester && (
          <Button onClick={handleDownload} className="download-btn">
            <Download size={20} style={{ marginRight: '8px' }} />
            Download Fee Voucher
          </Button>
        )}
      </Box>

      {selectedSemester && currentFeeStatus && (
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', backgroundColor: isPaid ? '#e8f5e9' : '#fdecea', border: `1px solid ${isPaid ? '#a5d6a7' : '#f5c6c2'}`, borderRadius: '8px', padding: '10px 16px', mb: 2, ml: 1, mr:1}}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {isPaid
              ? <CheckCircle size={18} color="#2e7d32" />
              : <AlertCircle size={18} color="#c62828" />
            }
            <Typography sx={{ fontWeight: 'bold', fontSize: '13px', color: isPaid ? '#2e7d32' : '#c62828', letterSpacing: '0.5px'}}>
              STATUS
            </Typography>
          </Box>
          <Typography sx={{ fontWeight: 'bold', fontSize: '13px', color: isPaid ? '#2e7d32' : '#c62828', }}>
            {isPaid ? 'Paid' : 'Unpaid'}
          </Typography>
        </Box>
      )}

      {/* ── 4-Copy Challan Grid ── */}
      {selectedSemester ? (
        <Box id="fee-challan-grid" sx={{ display: 'flex', flexDirection: 'row', gap: '8px', justifyContent: 'center', flexWrap: 'wrap', backgroundColor: '#fff', padding: '20px', borderRadius: 1, boxShadow: '0 4px 12px rgba(0,0,0,0.15)'}}>
          {COPY_LABELS.map((label) => (
            <FeeVoucherSlip
              key={label}
              copyLabel={label}
              {...slipProps}
            />
          ))}
        </Box>
      ) : (
        <Box sx={{ textAlign: 'center', mt: 6 }}>
          <Typography sx={{ color: darkMode ? '#fff' : '#555', fontSize: 16 }}>
            Please select a semester to view the fee voucher.
          </Typography>
        </Box>
      )}
    </Box>
  );
};

export default Fees;