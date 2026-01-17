import React, { useState } from 'react';
import { AppState } from '../types';
import VastuCompass from './VastuCompass';
import { Printer, Download, Loader2 } from 'lucide-react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

interface FinalReportProps {
  state: AppState;
}

const FinalReport: React.FC<FinalReportProps> = ({ state }) => {
  const { vastuDetails, consultant, identifiedDefects, selectedRemedies, layoutImage, compassRotation, compassScale, compassPosition, layoutScale } = state;
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownloadPdf = async () => {
    const element = document.getElementById('printable-area');
    if (!element) return;

    setIsDownloading(true);
    try {
      const canvas = await html2canvas(element, {
        scale: 2, // Higher resolution
        useCORS: true, // Handle cross-origin images
        logging: false,
        backgroundColor: '#ffffff'
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');

      const imgWidth = 210; // A4 width in mm
      const pageHeight = 297; // A4 height in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();

      const canvasRatio = canvas.height / canvas.width;
      const pdfRatio = pdfHeight / pdfWidth;

      // If content fits on one page
      if (canvasRatio < pdfRatio) {
        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, canvas.height * (pdfWidth / canvas.width));
      } else {
        // Multi-page logic
        let heightLeft = imgHeight;
        let position = 0;

        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;

        while (heightLeft > 0) {
          position -= pageHeight; // Shift visual up
          pdf.addPage();
          pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
          heightLeft -= pageHeight;
        }
      }

      pdf.save(`Vastu_Report_${consultant.name || 'Client'}.pdf`);

    } catch (error) {
      console.error('PDF Generation failed', error);
      alert('PDF download failed. Please try the "Print" button and save as PDF.');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="bg-white shadow-lg mx-auto max-w-4xl min-h-screen flex flex-col">
      {/* Toolbar for Actions */}
      <div className="bg-gray-800 text-white p-4 flex flex-col sm:flex-row justify-between items-center rounded-t-lg no-print gap-4">
        <span className="font-semibold text-lg">पूर्वावलोकन (Preview Mode)</span>
        <div className="flex gap-2 w-full sm:w-auto">
          <button
            onClick={() => window.print()}
            className="flex-1 sm:flex-none bg-gray-600 hover:bg-gray-700 px-4 py-2 rounded-lg flex items-center justify-center gap-2 transition-colors text-sm"
          >
            <Printer size={18} />
            प्रिंट (Print)
          </button>
          <button
            onClick={handleDownloadPdf}
            disabled={isDownloading}
            className="flex-[2] sm:flex-none bg-orange-600 hover:bg-orange-700 px-6 py-2 rounded-lg flex items-center justify-center gap-2 transition-colors font-medium shadow-lg"
          >
            {isDownloading ? <Loader2 className="animate-spin" size={20} /> : <Download size={20} />}
            {isDownloading ? 'कृपया थांबा...' : 'डाउनलोड (PDF)'}
          </button>
        </div>
      </div>

      {/* Report Content */}
      <div className="p-6 md:p-12 space-y-10 text-gray-800 flex-1 bg-white" id="printable-area">

        {/* Header */}
        <header className="border-b-4 border-orange-600 pb-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-2">{consultant.companyName || "वास्तु विश्लेषण अहवाल"}</h1>
            <p className="text-gray-500 font-medium">तज्ञ: {consultant.name}</p>
          </div>
          <div className="text-left md:text-right text-sm text-gray-500">
            <p className="font-medium text-gray-700">दिनांक: {new Date().toLocaleDateString('mr-IN')}</p>
            <p>{consultant.email}</p>
            <p>{consultant.phone}</p>
          </div>
        </header>

        {/* Layout Visual */}
        <section className="break-inside-avoid">
          <h2 className="text-2xl font-serif font-bold text-orange-800 mb-4 border-b pb-2">वास्तु नकाशा आणि दिशा</h2>
          <div className="relative w-full h-[400px] md:h-[500px] border border-gray-200 rounded-lg overflow-hidden bg-gray-50 flex items-center justify-center">
            {layoutImage && (
              <img
                src={layoutImage}
                alt="Property Layout"
                className="absolute inset-0 w-full h-full object-contain p-4"
                style={{ transform: `scale(${layoutScale || 1})` }}
              />
            )}
            {/* Replicate the exact positioning from the editor */}
            <div
              className="absolute flex items-center justify-center"
              style={{ width: '100%', height: '100%' }}
            >
              <div
                style={{
                  width: `${500 * compassScale}px`,
                  height: `${500 * compassScale}px`,
                  transform: `translate(${compassPosition.x}px, ${compassPosition.y}px)`,
                  opacity: 0.8
                }}
              >
                <VastuCompass rotation={compassRotation} opacity={0.8} />
              </div>
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-2 text-center italic">आकृती १: वास्तु शक्ती चक्र आणि घराचा नकाशा.</p>
        </section>

        {/* Property Details */}
        <section className="break-inside-avoid">
          <h2 className="text-2xl font-serif font-bold text-orange-800 mb-4 border-b pb-2">मालमत्ता तपशील</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-12 text-sm">
            <div className="flex justify-between border-b border-gray-100 pb-2">
              <span className="text-gray-600 font-medium">घराची दिशा</span>
              <span className="font-semibold text-gray-900">{vastuDetails.facingDirection || "-"}</span>
            </div>
            <div className="flex justify-between border-b border-gray-100 pb-2">
              <span className="text-gray-600 font-medium">मुख्य दरवाजा</span>
              <span className="font-semibold text-gray-900">{vastuDetails.entranceLocation || "-"}</span>
            </div>
            <div className="flex justify-between border-b border-gray-100 pb-2">
              <span className="text-gray-600 font-medium">स्वयंपाकघर</span>
              <span className="font-semibold text-gray-900">{vastuDetails.kitchen || "-"}</span>
            </div>
            <div className="flex justify-between border-b border-gray-100 pb-2">
              <span className="text-gray-600 font-medium">मुख्य बेडरूम</span>
              <span className="font-semibold text-gray-900">{vastuDetails.masterBedroom || "-"}</span>
            </div>
            <div className="flex justify-between border-b border-gray-100 pb-2">
              <span className="text-gray-600 font-medium">देवघर</span>
              <span className="font-semibold text-gray-900">{vastuDetails.poojaRoom || "-"}</span>
            </div>
            <div className="flex justify-between border-b border-gray-100 pb-2">
              <span className="text-gray-600 font-medium">शौचालय</span>
              <span className="font-semibold text-gray-900">{vastuDetails.toilet || "-"}</span>
            </div>
            <div className="flex justify-between border-b border-gray-100 pb-2">
              <span className="text-gray-600 font-medium">आकार</span>
              <span className="font-semibold text-gray-900">{vastuDetails.shape || "-"}</span>
            </div>
            <div className="flex justify-between border-b border-gray-100 pb-2">
              <span className="text-gray-600 font-medium">ब्रह्मस्थान</span>
              <span className="font-semibold text-gray-900">{vastuDetails.brahmasthan || "-"}</span>
            </div>
          </div>
        </section>

        {/* Analysis & Remedies */}
        <section className="break-inside-avoid">
          <h2 className="text-2xl font-serif font-bold text-orange-800 mb-6 border-b pb-2">विश्लेषण आणि उपाय</h2>

          {selectedRemedies.length === 0 ? (
            <p className="text-gray-600 italic">कोणतेही विशिष्ट उपाय आवश्यक नाहीत.</p>
          ) : (
            <div className="space-y-8">
              {/* Group remedies by defect for cleaner print layout */}
              {identifiedDefects
                .filter(defect => selectedRemedies.some(r => r.defectId === defect.id))
                .map(defect => (
                  <div key={defect.id} className="bg-orange-50/50 rounded-xl p-6 border border-orange-100 break-inside-avoid shadow-sm">
                    <h3 className="font-bold text-lg text-gray-800 mb-2 flex items-start gap-2">
                      <span className="w-2 h-2 rounded-full bg-orange-500 mt-2 flex-shrink-0"></span>
                      <span>{defect.area}: {defect.issue}</span>
                    </h3>
                    <div className="ml-4 mt-4 bg-white p-4 rounded-lg border border-orange-100">
                      <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-3">सुचवलेले उपाय (Action Plan)</h4>
                      <ul className="list-disc list-outside ml-4 space-y-2 text-gray-700">
                        {selectedRemedies
                          .filter(r => r.defectId === defect.id)
                          .map((r, i) => (
                            <li key={i} className="pl-1">{r.remedy}</li>
                          ))
                        }
                      </ul>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </section>

        {/* Footer */}
        <footer className="mt-auto pt-10 border-t border-gray-200 text-center text-xs text-gray-400">
          <p>अस्वीकरण: वास्तुशास्त्र हे एक प्राचीन शास्त्र आहे. हे उपाय उर्जेचे संतुलन सुधारण्यासाठी सुचवले आहेत. परिणाम बदलू शकतात.</p>
          <p className="mt-1">Generated by Vastu Element App</p>
        </footer>
      </div>
    </div>
  );
};

export default FinalReport;