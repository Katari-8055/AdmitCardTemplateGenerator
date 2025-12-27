import { useEffect, useRef } from "react";
import type { Template } from "../types/types";

type Props = {
  template: Template;
};

export const CanvasPreview = ({ template }: Props) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const margin = 40;

    // Clear and set background
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Scale context to fit A4 ratio roughly into view if needed, 
    // but here we just draw 1:1 for the canvas size

    // --- Header ---
    // --- 2. School/College Name & Logo (White text) ---
    const collegeName = template.collegeName || "Admit Card Generator";
    ctx.font = "bold 24px Helvetica, Arial";
    const textWidth = ctx.measureText(collegeName).width;

    const logoSize = 40;
    const spacing = 15;
    const totalContentWidth = logoSize + spacing + textWidth;

    const startX = (width - totalContentWidth) / 2;
    const centerY = 50;

    // Draw User Logo
    const logoImg = new Image();
    logoImg.src = "/logo.png";
    logoImg.onload = () => {
      ctx.drawImage(logoImg, startX, centerY - (logoSize / 2), logoSize, logoSize);
    };
    logoImg.onerror = (e) => {
      console.error("Failed to load canvas logo", e);
      // Draw fallback circle
      ctx.fillStyle = "#fff";
      ctx.beginPath();
      ctx.arc(startX + logoSize / 2, centerY, logoSize / 2, 0, 2 * Math.PI);
      ctx.fill();
    };

    // Draw Text
    ctx.fillStyle = "#fff";
    ctx.textAlign = "left";
    ctx.fillText(collegeName, startX + logoSize + spacing, centerY + 8);

    // Subtitle
    ctx.font = "bold 13px Helvetica, Arial"; // Bold and slightly larger
    ctx.fillStyle = "#FFD700"; // Gold color
    ctx.textAlign = "center";
    ctx.fillText("EXAMINATION ADMIT CARD (CLASS 10th CBSE)", width / 2, 85);

    // --- 4. Candidate Details Table (Left Side) ---
    const tableX = margin + 20;
    const tableYStart = 130;
    const rowHeight = 30;

    // Adjusted widths for full width table
    const totalTableWidth = width - (margin * 2) - 40;
    const col1Width = totalTableWidth * 0.35; // 35% for label
    const col2Width = totalTableWidth * 0.65; // 65% for value

    const rows = [
      { l: "Roll Number", v: "[Roll No]" },
      { l: "Student Name", v: "[Name]" },
      { l: "Father's Name", v: "[Father Name]" },
      { l: "Class", v: "[Class]" },
    ];

    ctx.lineWidth = 1;
    ctx.textAlign = "left";

    let currentY = tableYStart;
    rows.forEach(r => {
      // Label Cell (Gray bg)
      ctx.fillStyle = "#f5f5f5";
      ctx.fillRect(tableX, currentY, col1Width, rowHeight);
      ctx.strokeStyle = "#ddd";
      ctx.strokeRect(tableX, currentY, col1Width, rowHeight);

      // Value Cell (White bg)
      ctx.fillStyle = "#fff";
      ctx.fillRect(tableX + col1Width, currentY, col2Width, rowHeight);
      ctx.strokeStyle = "#ddd";
      ctx.strokeRect(tableX + col1Width, currentY, col2Width, rowHeight);

      // Label Text
      ctx.fillStyle = "#333";
      ctx.font = "bold 12px Helvetica, Arial";
      ctx.fillText(r.l, tableX + 10, currentY + 20);

      // Value Text
      ctx.fillStyle = "#000";
      ctx.font = "12px Helvetica, Arial";
      ctx.fillText(r.v, tableX + col1Width + 10, currentY + 20);

      currentY += rowHeight;
    });

    // --- 5. Exam Details Table ---
    const examTableY = currentY + 40;
    const examHeaderHeight = 30;

    // Blue Header Bar
    ctx.fillStyle = "rgb(64, 89, 217)";
    ctx.fillRect(margin + 20, examTableY, width - (margin * 2) - 40, examHeaderHeight);

    const examCols = [
      { text: "SUBJECT", x: margin + 30 },
      { text: "EXAM DATE", x: margin + 180 },
      { text: "TIME", x: margin + 280 },
      { text: "EXAM CENTRE", x: margin + 360 },
    ];

    ctx.textAlign = "left";
    ctx.fillStyle = "#fff";
    ctx.font = "bold 11px Helvetica, Arial";

    examCols.forEach(col => {
      ctx.fillText(col.text, col.x, examTableY + 20);
    });

    // Data Row 
    const examDataY = examTableY + 50;
    ctx.fillStyle = "#000";
    ctx.font = "12px Helvetica, Arial";
    ctx.fillText("[Subject]", margin + 30, examDataY);
    ctx.fillText("[Date]", margin + 180, examDataY);
    ctx.fillText("[Time]", margin + 280, examDataY);
    ctx.fillText("[Centre]", margin + 360, examDataY);

    // Line under data
    ctx.beginPath();
    ctx.moveTo(margin + 20, examDataY + 10);
    ctx.lineTo(width - margin - 20, examDataY + 10);
    ctx.strokeStyle = "#ddd";
    ctx.stroke();

    // --- 6. Instructions ---
    const instY = examDataY + 40;
    ctx.fillStyle = "#000";
    ctx.font = "bold 14px Helvetica, Arial";
    ctx.fillText("IMPORTANT INSTRUCTIONS:", margin + 20, instY);

    ctx.font = "11px Helvetica, Arial";
    let currInstY = instY + 25;
    const instructions = template.instructions.length > 0 ? template.instructions : [
      "1. Candidates must carry this Admit Card to the examination centre.",
      "2. Report to the centre at least 30 minutes before the scheduled time.",
      "3. Electronic gadgets including mobile phones are strictly prohibited.",
      "4. Maintains silence during the examination."
    ];

    instructions.forEach((line, i) => {
      ctx.fillText(`${i + 1}. ${line}`, margin + 20, currInstY);
      currInstY += 18;
    });

    // --- 7. Footer ---
    const footerY = height - 100;

    // Signatures
    ctx.textAlign = "left";
    ctx.fillStyle = "#000";
    ctx.font = "bold 12px Helvetica, Arial";

    // Candidate Sig
    ctx.fillText("Signature of Candidate", margin + 40, footerY);
    ctx.beginPath();
    ctx.moveTo(margin + 40, footerY + 20);
    ctx.lineTo(margin + 160, footerY + 20);
    ctx.strokeStyle = "#000";
    ctx.stroke();

    // Controller Sig
    ctx.textAlign = "right";
    ctx.fillText("Exam Controller", width - margin - 40, footerY);
    ctx.beginPath();
    ctx.moveTo(width - margin - 160, footerY + 20);
    ctx.lineTo(width - margin - 20, footerY + 20);
    ctx.stroke();

    // Note
    ctx.fillStyle = "#888";
    ctx.font = "italic 11px Helvetica, Arial";
    ctx.textAlign = "center";
    ctx.fillText("Note: Please verify the details printed on this card.", width / 2, height - 30);

  }, [template]);

  return (
    <div className="flex justify-center p-4 bg-gray-100 rounded-lg shadow-inner overflow-auto">
      <canvas
        ref={ref}
        width={595}
        height={842}
        className="bg-white shadow-lg"
      />
    </div>
  );
};
