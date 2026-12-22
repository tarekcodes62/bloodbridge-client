'use client';

import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { Download } from 'lucide-react';
import { toast } from 'sonner';

type Donor = {
  _id?: string;
  id?: string;
  name: string;
  bloodGroup: string;
  district: string;
  upazila: string;
};

interface ExportDonorsPDFProps {
  donors: Donor[];
}

export function ExportDonorsPDF({ donors }: ExportDonorsPDFProps) {
  const handleExportPDF = () => {
    if (!donors.length) {
      toast.error('No donor results available to export.');
      return;
    }

    try {
      const doc = new jsPDF();

      doc.setFontSize(20);
      doc.setTextColor(100, 28, 50);
      doc.text('BloodBridge', 14, 18);

      doc.setFontSize(11);
      doc.setTextColor(90, 90, 90);
      doc.text('Donor Search Results', 14, 26);

      doc.setFontSize(9);
      doc.text(`Total donors: ${donors.length}`, 14, 34);
      doc.text(`Generated: ${new Date().toLocaleDateString('en-GB')}`, 14, 40);

      autoTable(doc, {
        startY: 48,
        head: [['Name', 'Blood Group', 'District', 'Upazila']],
        body: donors.map(donor => [
          donor.name,
          donor.bloodGroup,
          donor.district,
          donor.upazila,
        ]),
        theme: 'grid',
        headStyles: {
          fillColor: [100, 28, 50],
          textColor: [255, 255, 255],
        },
        styles: {
          fontSize: 9,
          cellPadding: 3,
        },
        margin: {
          left: 14,
          right: 14,
        },
      });

      doc.save('bloodbridge-donor-search-results.pdf');
      toast.success('Donor results exported successfully!');
    } catch (error) {
      console.error('PDF export error:', error);
      toast.error('Failed to export donor results.');
    }
  };

  return (
    <button
      type="button"
      onClick={handleExportPDF}
      disabled={!donors.length}
      className="inline-flex items-center gap-2 rounded-full bg-[#641C32] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#A8324A] disabled:cursor-not-allowed disabled:opacity-50"
    >
      <Download size={17} />
      Export PDF
    </button>
  );
}
