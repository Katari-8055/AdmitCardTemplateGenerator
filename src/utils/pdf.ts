import { PDFDocument, rgb, StandardFonts } from "pdf-lib";
import type { Student } from "../types/student";
import type { Template } from "../types/types";

export const generatePDF = async (template: Template, student: Student) => {
  const pdf = await PDFDocument.create();
  // A4 size: 595.28 x 841.89 (Standard)
  const page = pdf.addPage([595.28, 841.89]);
  const { width, height } = page.getSize();

  const helvetica = await pdf.embedFont(StandardFonts.Helvetica);
  const helveticaBold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const helveticaOblique = await pdf.embedFont(StandardFonts.HelveticaOblique);

  // --- 1. Top Decorative Header Bar ---
  page.drawRectangle({
    x: 0,
    y: height - 100,
    width: width,
    height: 100,
    color: rgb(0.25, 0.35, 0.85), // Royal Blue
  });

  // --- 2. School/College Name & Logo (White text on Blue) ---
  const collegeName = template.collegeName || "Admit Card Generator";
  const collegeFontSize = 24;
  const textWidth = helveticaBold.widthOfTextAtSize(collegeName, collegeFontSize);

  const logoSize = 40;
  const spacing = 15;
  const totalContentWidth = logoSize + spacing + textWidth;

  const startX = (width - totalContentWidth) / 2;
  const headerCenterY = height - 50;

  // Embed User Logo
  let logoImage;
  try {
    // In a browser environment, fetch relative URL works
    const logoBytes = await fetch("/logo.png").then((res) => res.arrayBuffer());
    if (logoBytes.byteLength > 0) {
      logoImage = await pdf.embedPng(logoBytes);
    }
  } catch (e) {
    console.warn("Logo load failed, falling back to placeholder", e);
  }

  // Draw Logo
  const logoX = startX;
  const logoY = headerCenterY - (logoSize / 2);
  const logoRadius = logoSize / 2;
  const logoCenterX = logoX + logoRadius;
  const logoCenterY = logoY + logoRadius;

  if (logoImage) {
    // Draw image (Square) - Clipping is complex in vanilla pdf-lib without operators
    page.drawImage(logoImage, {
      x: logoX,
      y: logoY,
      width: logoSize,
      height: logoSize,
    });
  } else {
    // Placeholder
    page.drawCircle({
      x: logoCenterX,
      y: logoCenterY,
      size: logoRadius,
      color: rgb(1, 1, 1),
    });
  }

  // Draw College Name
  page.drawText(collegeName, {
    x: startX + logoSize + spacing,
    y: headerCenterY - (collegeFontSize / 3),
    size: collegeFontSize,
    font: helveticaBold,
    color: rgb(1, 1, 1),
  });

  // Updated Subtitle Styling (Gold & Bold)
  const subtitle = "EXAMINATION ADMIT CARD (CLASS 10th CBSE)";
  const subtitleSize = 13;
  const subtitleWidth = helveticaBold.widthOfTextAtSize(subtitle, subtitleSize);

  page.drawText(subtitle, {
    x: (width - subtitleWidth) / 2,
    y: height - 85,
    size: subtitleSize,
    font: helveticaBold, // Bold
    color: rgb(1, 0.84, 0), // Gold (#FFD700)
  });

  // --- 3. Admit Card Container Border ---
  const margin = 40;
  const contentTop = height - 130;
  const contentBottom = 100; // Leave space for footer

  page.drawRectangle({
    x: margin,
    y: contentBottom,
    width: width - (margin * 2),
    height: contentTop - contentBottom,
    borderColor: rgb(0.2, 0.2, 0.2),
    borderWidth: 1.5,
  });

  // --- 4. Candidate Details (Tabular Grid) ---
  const tableX = margin + 20;
  // Start lower since we don't have the photo, but keep spacing consistent 
  const tableYStart = contentTop - 40;
  const rowHeight = 30;

  // Adjusted widths for full width table
  // Total available width = width - (margin * 2) - 40 (padding)
  const totalTableWidth = width - (margin * 2) - 40;
  const col1Width = totalTableWidth * 0.35; // 35% for label
  const col2Width = totalTableWidth * 0.65; // 65% for value

  const drawRow = (label: string, value: string, y: number) => {
    // Label Cell Background
    page.drawRectangle({
      x: tableX,
      y: y,
      width: col1Width,
      height: rowHeight,
      color: rgb(0.95, 0.95, 0.95), // Light gray
      borderColor: rgb(0.8, 0.8, 0.8),
      borderWidth: 0.5,
    });

    // Value Cell Background
    page.drawRectangle({
      x: tableX + col1Width,
      y: y,
      width: col2Width,
      height: rowHeight,
      borderColor: rgb(0.8, 0.8, 0.8),
      borderWidth: 0.5,
    });

    // Text
    const textYOffset = 10;
    page.drawText(label, {
      x: tableX + 10,
      y: y + textYOffset,
      size: 10,
      font: helveticaBold,
      color: rgb(0.2, 0.2, 0.2),
    });

    page.drawText(value || "-", {
      x: tableX + col1Width + 10,
      y: y + textYOffset,
      size: 11,
      font: helvetica,
      color: rgb(0, 0, 0),
    });
  };

  // Draw 5 rows of basic details
  let currentRowY = tableYStart;
  const rows = [
    { l: "Roll Number", v: student.rollNo },
    { l: "Student Name", v: student.name },
    { l: "Father's Name", v: student.fatherName },
    { l: "Class", v: student.class },
  ];

  rows.forEach(r => {
    drawRow(r.l, r.v, currentRowY);
    currentRowY -= rowHeight;
  });


  // --- 6. Exam Details (Full Width Table below Photo) ---
  const examTableY = currentRowY - 40;
  const examHeaderHeight = 25;

  // Header Row
  page.drawRectangle({
    x: margin + 20,
    y: examTableY,
    width: width - (margin * 2) - 40,
    height: examHeaderHeight,
    color: rgb(0.25, 0.35, 0.85),
  });

  const examCols = [
    { text: "SUBJECT", x: margin + 30, w: 150 },
    { text: "EXAM DATE", x: margin + 180, w: 100 },
    { text: "TIME", x: margin + 280, w: 80 },
    { text: "EXAM CENTRE", x: margin + 360, w: 150 },
  ];

  examCols.forEach(col => {
    page.drawText(col.text, {
      x: col.x,
      y: examTableY + 8,
      size: 9,
      font: helveticaBold,
      color: rgb(1, 1, 1),
    });
  });

  // Data Row
  const examDataY = examTableY - 35;
  page.drawText(student.subject, { x: margin + 30, y: examDataY, size: 10, font: helvetica });
  page.drawText(student.examDate, { x: margin + 180, y: examDataY, size: 10, font: helvetica });
  page.drawText(student.examTime, { x: margin + 280, y: examDataY, size: 10, font: helvetica });
  page.drawText(student.examCentre, { x: margin + 360, y: examDataY, size: 10, font: helvetica });

  // Line below data
  page.drawLine({
    start: { x: margin + 20, y: examDataY - 10 },
    end: { x: width - margin - 20, y: examDataY - 10 },
    color: rgb(0.8, 0.8, 0.8),
    thickness: 1,
  });


  // --- 7. Instructions Section ---
  const instY = examDataY - 50;
  page.drawText("IMPORTANT INSTRUCTIONS:", {
    x: margin + 20,
    y: instY,
    size: 10,
    font: helveticaBold,
  });
  // Draw underline manually since decoration is not supported
  const instWidth = helveticaBold.widthOfTextAtSize("IMPORTANT INSTRUCTIONS:", 10);
  page.drawLine({
    start: { x: margin + 20, y: instY - 2 },
    end: { x: margin + 20 + instWidth, y: instY - 2 },
    thickness: 0.5,
    color: rgb(0, 0, 0),
  });

  const instructions = template.instructions.length > 0 ? template.instructions : [
    "1. Candidates must carry this Admit Card to the examination centre.",
    "2. Report to the centre at least 30 minutes before the scheduled time.",
    "3. Electronic gadgets including mobile phones are strictly prohibited.",
    "4. Maintains silence during the examination."
  ];

  let currentInstY = instY - 20;
  instructions.forEach((inst, idx) => {
    page.drawText(`${idx + 1}. ${inst}`, {
      x: margin + 20,
      y: currentInstY,
      size: 9,
      font: helvetica,
      color: rgb(0.3, 0.3, 0.3),
    });
    currentInstY -= 14;
  });

  // --- 8. Footer Signatures ---
  const sigY = 130;

  // Student Sig
  page.drawText("Student’s Signature", { x: margin + 40, y: sigY, size: 10, font: helveticaBold })
  page.drawLine({
    start: { x: margin + 40, y: sigY + 20 },
    end: { x: margin + 160, y: sigY + 20 },
    thickness: 1,
  });

  // Controller Sig
  page.drawText("Invigilator’s Signature", { x: width - margin - 140, y: sigY, size: 10, font: helveticaBold });
  page.drawLine({
    start: { x: width - margin - 140, y: sigY + 20 },
    end: { x: width - margin - 20, y: sigY + 20 },
    thickness: 1,
  });

  // Disclaimer
  const quote = "Note: Please verify the details printed on this card.";
  const quoteWidth = helveticaOblique.widthOfTextAtSize(quote, 9);

  page.drawText(quote, {
    x: (width - quoteWidth) / 2,
    y: 80,
    size: 9,
    font: helveticaOblique,
    color: rgb(0.5, 0.5, 0.5),
  });

  return await pdf.save();
};
