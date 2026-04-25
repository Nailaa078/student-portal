import React from 'react';
import universityLogo from '../assets/universityLogo.jpg';
import {
  Box,
  Typography,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Divider,
} from '@mui/material';

const FeeVoucherSlip = ({
  copyLabel,
  invoiceNo,
  user,
  issueDate,
  dueDate,
  feeRows = [],
  totalAmount,
}) => {
  const numberToWords = (num) => {
    if (!num || num === 0) return 'Zero Only';
    const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven',
      'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen',
      'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
    const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty',
      'Sixty', 'Seventy', 'Eighty', 'Ninety'];
    const convertHundreds = (n) => {
      let r = '';
      if (n >= 100) { r += ones[Math.floor(n / 100)] + ' Hundred'; n %= 100; if (n > 0) r += ' '; }
      if (n >= 20) { r += tens[Math.floor(n / 10)]; n %= 10; if (n > 0) r += '-' + ones[n]; }
      else if (n > 0) r += ones[n];
      return r;
    };
    const thousands = Math.floor(num / 1000);
    const hundreds = num % 1000;
    let result = '';
    if (thousands > 0) result += convertHundreds(thousands) + ' Thousand ';
    if (hundreds > 0) result += convertHundreds(hundreds);
    return result.trim() + ' Only';
  };

  const baseFont = {
    fontFamily: "'Times New Roman', Times, serif",
    fontSize: '9px',
    color: '#000',
  };

  const thStyle = {
    ...baseFont,
    fontWeight: 'bold',
    fontSize: '9px',
    backgroundColor: '#d9d9d9',
    border: '1px solid #555',
    padding: '2px 3px',
    textAlign: 'center',
  };

  const tdStyle = {
    ...baseFont,
    border: '1px solid #aaa',
    padding: '2px 3px',
    textAlign: 'center',
  };

  const tdLeftStyle = {
    ...tdStyle,
    textAlign: 'left',
  };

  return (
    <Box sx={{
      width: '220px',
      border: '1px solid #555',
      fontFamily: "'Times New Roman', Times, serif",
      fontSize: '9px',
      backgroundColor: '#fff',
      color: '#000',
      pageBreakInside: 'avoid',
    }}>

      {/* ── University Header ── */}
      <Box sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '6px',
        padding: '6px 4px 4px',
        borderBottom: '1px solid #555',
      }}>
        {universityLogo && (
          <Box component="img"
            src={universityLogo}
            alt="logo"
            sx={{ width: '36px', height: '36px', objectFit: 'contain' }}
          />
        )}
        <Typography sx={{
          fontWeight: 'bold',
          fontSize: '10px',
          lineHeight: 1.2,
          textAlign: 'center',
          fontFamily: "'Times New Roman', Times, serif",
          color: '#000',
        }}>
          Lahore College for Women University
        </Typography>
      </Box>

      {/* ── Copy Badge ── */}
      <Box sx={{
        backgroundColor: '#d9d9d9',
        textAlign: 'center',
        fontWeight: 'bold',
        fontSize: '9.5px',
        padding: '2px 0',
        borderBottom: '1px solid #555',
        fontFamily: "'Times New Roman', Times, serif",
      }}>
        {copyLabel}
      </Box>

      {/* ── Invoice No ── */}
      <Box sx={{
        padding: '3px 4px',
        borderBottom: '1px solid #aaa',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <Typography sx={{ ...baseFont }}>
          <strong>Invoice No.</strong>&nbsp;&nbsp;{invoiceNo}
        </Typography>
      </Box>

      {/* ── Issue & Due Date ── */}
      <Box sx={{
        padding: '2px 4px',
        display: 'flex',
        justifyContent: 'space-between',
        borderBottom: '1px solid #aaa',
      }}>
        <Typography sx={{ ...baseFont }}>
          <strong>Issue Date</strong>&nbsp;{issueDate || 'N/A'}
        </Typography>
        <Typography sx={{ ...baseFont }}>
          <strong>Due Date</strong>&nbsp;{dueDate || 'N/A'}
        </Typography>
      </Box>

      {/* ── Student Info ── */}
      <Box sx={{
        padding: '3px 4px',
        borderBottom: '1px solid #aaa',
        fontSize: '8px',
        lineHeight: 1.5,
        fontFamily: "'Times New Roman', Times, serif",
      }}>
        <Typography sx={{ ...baseFont, fontSize: '8px' }}>
          <strong>Name</strong>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
          {user?.name} {user?.rollNo ? `- ${user.rollNo}` : ''}
        </Typography>
        <Typography sx={{ ...baseFont, fontSize: '8px' }}>
          <strong>Program / Campus</strong>&nbsp;{user?.department || 'N/A'}
        </Typography>
      </Box>

      {/* ── Fee Table ── */}
      <Table sx={{ width: '100%', borderCollapse: 'collapse' }}>
        <TableHead>
          <TableRow>
            <TableCell sx={{ ...thStyle, width: '10%' }}>S.#</TableCell>
            <TableCell sx={{ ...thStyle, width: '50%', textAlign: 'left' }}>Fee Items</TableCell>
            <TableCell sx={{ ...thStyle, width: '20%' }}>Semester</TableCell>
            <TableCell sx={{ ...thStyle, width: '20%' }}>Amount</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {feeRows.length > 0 ? (
            <>
              {feeRows.map((row, idx) => (
                <TableRow key={idx}>
                  <TableCell sx={tdStyle}>{idx + 1}</TableCell>
                  <TableCell sx={tdLeftStyle}>{row.label}</TableCell>
                  <TableCell sx={tdStyle}>{row.semester || user?.semesterTerm || 'Fall'}</TableCell>
                  <TableCell sx={tdStyle}>{row.amount?.toLocaleString()}</TableCell>
                </TableRow>
              ))}

              {/* Total Row */}
              <TableRow>
                <TableCell colSpan={3} sx={{ ...tdLeftStyle, fontWeight: 'bold', backgroundColor: '#d9d9d9' }}>
                  Total (Rs.)
                </TableCell>
                <TableCell sx={{ ...tdStyle, fontWeight: 'bold', backgroundColor: '#d9d9d9' }}>
                  {totalAmount?.toLocaleString()}/-
                </TableCell>
              </TableRow>

              {/* Words Row */}
              <TableRow>
                <TableCell colSpan={4} sx={{ ...baseFont, fontSize: '8px', padding: '2px 3px', borderTop: '1px solid #aaa' }}>
                  <strong>Total Amount in Words:&nbsp;</strong>{numberToWords(totalAmount)}
                </TableCell>
              </TableRow>
            </>
          ) : (
            <TableRow>
              <TableCell colSpan={4} sx={{ ...tdStyle, padding: '6px', color: '#888' }}>
                No fee data available.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      {/* ── Instructions ── */}
      <Box sx={{
        padding: '4px',
        fontSize: '7.5px',
        borderTop: '1px solid #555',
        lineHeight: 1.4,
        fontFamily: "'Times New Roman', Times, serif",
        color: '#000',
      }}>
        <Typography sx={{ fontWeight: 'bold', marginBottom: '2px', fontSize: '8px', fontFamily: "'Times New Roman', Times, serif" }}>
          Instructions:
        </Typography>
        {[
          <>1. Log in to your mobile banking application.</>,
          <>2. Select <strong>Voucher Payments</strong> or <strong>Payment through 1 Bill ID</strong>.</>,
          <>3. Enter your Consumer # or Reference Number, which is the prefix <strong>1008611201</strong> followed by your Invoice Number.</>,
          <>Example: If your LCWU Invoice Number is 48262, enter <strong>100861120148262</strong></>,
          <>4. Confirm and complete the payment.</>,
          <>&nbsp;</>,
          <>This is a computer generated document and does not require signature.</>,
        ].map((line, i) => (
          <Typography key={i} sx={{ fontSize: '7.5px', fontFamily: "'Times New Roman', Times, serif", color: '#000' }}>
            {line}
          </Typography>
        ))}
      </Box>

    </Box>
  );
};

export default FeeVoucherSlip;