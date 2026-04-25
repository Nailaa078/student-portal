import React from 'react';
import universityLogo from '../assets/universityLogo.jpg';

const FeeVoucherSlip = ({
  copyLabel,
  invoiceNo,
  user,
  issueDate,
  dueDate,
  feeRows = [],
  totalAmount,
}) => {
  // ── number → words ────────────────────────────────────────────────────────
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

  // ── styles (inline so the component is fully self-contained) ──────────────
  const s = {
    slip: {
      width: '220px',
      border: '1px solid #555',
      fontFamily: "'Times New Roman', Times, serif",
      fontSize: '9px',
      backgroundColor: '#fff',
      color: '#000',
      pageBreakInside: 'avoid',
    },
    header: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '6px',
      padding: '6px 4px 4px',
      borderBottom: '1px solid #555',
    },
    logo: { width: '36px', height: '36px', objectFit: 'contain' },
    uniName: {
      fontWeight: 'bold',
      fontSize: '10px',
      lineHeight: 1.2,
      textAlign: 'center',
    },
    copyBadge: {
      backgroundColor: '#d9d9d9',
      textAlign: 'center',
      fontWeight: 'bold',
      fontSize: '9.5px',
      padding: '2px 0',
      borderBottom: '1px solid #555',
    },
    infoGrid: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '0',
      padding: '3px 4px',
      borderBottom: '1px solid #555',
    },
    infoRow: {
      display: 'flex',
      flexDirection: 'column',
      padding: '1px 2px',
    },
    infoLabel: { fontWeight: 'bold', fontSize: '8px' },
    infoValue: { fontSize: '8px' },
    // invoice row spans full width
    invoiceRow: {
      display: 'flex',
      justifyContent: 'space-between',
      padding: '2px 4px',
      borderBottom: '1px solid #aaa',
    },
    table: { width: '100%', borderCollapse: 'collapse' },
    th: {
      border: '1px solid #555',
      backgroundColor: '#d9d9d9',
      fontWeight: 'bold',
      padding: '2px 3px',
      textAlign: 'center',
    },
    td: {
      border: '1px solid #aaa',
      padding: '2px 3px',
      textAlign: 'center',
    },
    tdLeft: {
      border: '1px solid #aaa',
      padding: '2px 3px',
      textAlign: 'left',
    },
    totalRow: {
      backgroundColor: '#d9d9d9',
      fontWeight: 'bold',
    },
    wordsRow: {
      padding: '2px 3px',
      borderTop: '1px solid #aaa',
      fontSize: '8px',
    },
    instructions: {
      padding: '4px',
      fontSize: '7.5px',
      borderTop: '1px solid #555',
      lineHeight: 1.4,
    },
    instrTitle: { fontWeight: 'bold', marginBottom: '2px', fontSize: '8px' },
  };

  return (
    <div style={s.slip}>
      {/* ── University Header ── */}
      <div style={s.header}>
        {universityLogo && <img src={universityLogo} alt="logo" style={s.logo} />}
        <div style={s.uniName}>Lahore College for Women University</div>
      </div>

      {/* ── Copy Badge ── */}
      <div style={s.copyBadge}>{copyLabel}</div>

      {/* ── Invoice + Dates ── */}
      <div style={{ padding: '3px 4px', borderBottom: '1px solid #aaa', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span><strong>Invoice No.</strong>&nbsp;&nbsp;{invoiceNo}</span>
      </div>
      <div style={{ padding: '2px 4px', display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #aaa' }}>
        <span><strong>Issue Date</strong>&nbsp;{issueDate || 'N/A'}</span>
        <span><strong>Due Date</strong>&nbsp;{dueDate || 'N/A'}</span>
      </div>

      {/* ── Student Info ── */}
      <div style={{ padding: '3px 4px', borderBottom: '1px solid #aaa', fontSize: '8px', lineHeight: 1.5 }}>
        <div><strong>Name</strong>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{user?.name} {user?.rollNo ? `- ${user.rollNo}` : ''}</div>
        <div><strong>Program / Campus</strong>&nbsp;{user?.department || 'N/A'}</div>
      </div>

      {/* ── Fee Table ── */}
      <table style={s.table}>
        <thead>
          <tr>
            <th style={{ ...s.th, width: '10%' }}>S.#</th>
            <th style={{ ...s.th, width: '50%', textAlign: 'left' }}>Fee Items</th>
            <th style={{ ...s.th, width: '20%' }}>Semester</th>
            <th style={{ ...s.th, width: '20%' }}>Amount</th>
          </tr>
        </thead>
        <tbody>
          {feeRows.length > 0 ? (
            <>
              {feeRows.map((row, idx) => (
                <tr key={idx}>
                  <td style={s.td}>{idx + 1}</td>
                  <td style={s.tdLeft}>{row.label}</td>
                  <td style={s.td}>{row.semester || user?.semesterTerm || 'Fall'}</td>
                  <td style={s.td}>{row.amount?.toLocaleString()}</td>
                </tr>
              ))}
              {/* Total Row */}
              <tr style={s.totalRow}>
                <td colSpan={3} style={{ ...s.tdLeft, fontWeight: 'bold', backgroundColor: '#d9d9d9' }}>
                  Total (Rs.)
                </td>
                <td style={{ ...s.td, fontWeight: 'bold', backgroundColor: '#d9d9d9' }}>
                  {totalAmount?.toLocaleString()}/-
                </td>
              </tr>
              {/* Words Row */}
              <tr>
                <td colSpan={4} style={s.wordsRow}>
                  <strong>Total Amount in Words:&nbsp;</strong>{numberToWords(totalAmount)}
                </td>
              </tr>
            </>
          ) : (
            <tr>
              <td colSpan={4} style={{ ...s.td, padding: '6px', color: '#888' }}>
                No fee data available.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* ── Instructions ── */}
      <div style={s.instructions}>
        <div style={s.instrTitle}>Instructions:</div>
        <div>1. Log in to your mobile banking application.</div>
        <div>2. Select <strong>Voucher Payments</strong> or <strong>Payment through 1 Bill ID</strong>.</div>
        <div>3. Enter your Consumer # or Reference Number, which is the prefix <strong>1008611201</strong> followed by your Invoice Number.</div>
        <div>Example: If your LCWU Invoice Number is 48262, enter <strong>100861120148262</strong></div>
        <div>4. Confirm and complete the payment.</div>
        <br />
        <div>This is a computer generated document and does not require signature.</div>
      </div>
    </div>
  );
};

export default FeeVoucherSlip;
