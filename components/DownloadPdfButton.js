"use client";

import { useState } from "react";

export default function DownloadPdfButton({ targetId }) {
  const [isBusy, setIsBusy] = useState(false);

  const handleDownload = async () => {
    if (isBusy) return;
    const target = document.getElementById(targetId);
    if (!target) return;

    setIsBusy(true);
    try {
      const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
        import("html2canvas"),
        import("jspdf"),
      ]);

      const canvas = await html2canvas(target, {
        scale: 1,
        useCORS: true,
        backgroundColor: "#ffffff",
      });

      const imgData = canvas.toDataURL("image/jpeg", 0.6);
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "px",
        format: "a4",
        compress: true,
      });

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = pageWidth;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, "JPEG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft > 8) {
        position -= pageHeight;
        pdf.addPage();
        pdf.addImage(imgData, "JPEG", 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save("Alejandro_De_La_Mora_Resume.pdf");
    } finally {
      setIsBusy(false);
    }
  };

  return (
    <button
      className="pdf-button"
      type="button"
      onClick={handleDownload}
      disabled={isBusy}
    >
      {isBusy ? "Creating PDF..." : "Download PDF"}
    </button>
  );
}
