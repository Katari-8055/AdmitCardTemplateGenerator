import JSZip from "jszip";
import { saveAs } from "file-saver";

export const generateZip = async (
  students:any[],
  template:any,
  generatePDF:any
) => {
  const zip = new JSZip();

  for (const s of students) {
    const pdf = await generatePDF(template, s);
    zip.file(`${s.rollNo}.pdf`, pdf);
  }

  const blob = await zip.generateAsync({ type: "blob" });
  saveAs(blob, "admit-cards.zip");
};
