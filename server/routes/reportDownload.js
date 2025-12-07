const express = require('express');
const PDFDocument = require('pdfkit');
const ExcelJS = require('exceljs');

const router = express.Router();

// POST /api/company-bookings/download/pdf - Generate and download PDF report
router.post('/download/pdf', async (req, res) => {
  try {
    const { companyName, details, activities, equipmentUsed, hoursSpend, notes } = req.body;

    const doc = new PDFDocument();
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename=company-report.pdf');

    doc.pipe(res);

    doc.fontSize(20).text('Company Report', { align: 'center' });
    doc.moveDown();

    doc.fontSize(14).text(`Company Name: ${companyName || 'N/A'}`);
    doc.moveDown(0.5);
    doc.text(`Details: ${details || 'N/A'}`);
    doc.moveDown(0.5);
    doc.text(`Activities: ${activities || 'N/A'}`);
    doc.moveDown(0.5);
    doc.text(`Equipment Used: ${equipmentUsed || 'N/A'}`);
    doc.moveDown(0.5);
    doc.text(`Hours Spent: ${hoursSpend || 'N/A'}`);
    doc.moveDown(0.5);
    doc.text(`Notes: ${notes || 'N/A'}`);

    doc.end();
  } catch (error) {
    console.error('PDF generation error:', error);
    res.status(500).json({ error: error.message });
  }
});

// POST /api/company-bookings/download/excel - Generate and download Excel report
router.post('/download/excel', async (req, res) => {
  try {
    const { companyName, details, activities, equipmentUsed, hoursSpend, notes } = req.body;

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Company Report');

    // Add headers
    worksheet.columns = [
      { header: 'Company Name', key: 'companyName', width: 20 },
      { header: 'Details', key: 'details', width: 30 },
      { header: 'Activities', key: 'activities', width: 30 },
      { header: 'Equipment Used', key: 'equipmentUsed', width: 20 },
      { header: 'Hours Spent', key: 'hoursSpend', width: 15 },
      { header: 'Notes', key: 'notes', width: 30 }
    ];

    // Add data
    worksheet.addRow({
      companyName: companyName || '',
      details: details || '',
      activities: activities || '',
      equipmentUsed: equipmentUsed || '',
      hoursSpend: hoursSpend || '',
      notes: notes || ''
    });

    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename=company-report.xlsx');

    await workbook.xlsx.write(res);
    res.end();
  } catch (error) {
    console.error('Excel generation error:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
