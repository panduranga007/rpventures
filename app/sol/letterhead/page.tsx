"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Printer, Loader2 } from "lucide-react";
import Link from "next/link";
import { SolLogo } from "../../components/logos";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function LetterheadTool() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [content, setContent] = useState(
    "Date: [Date]<br><br>To,<br>[Client Name]<br>[Client Company]<br><br><b>Subject: Business Proposal</b><br><br>Dear [Name],<br><br>We are pleased to submit this proposal for...<br><br><br><br>Sincerely,<br><b>Ramakrishna RP</b><br>Director, SOL Business Consulting"
  );

  const handlePrint = async () => {
    const element = document.getElementById("letterhead-page");
    if (!element) return;
    
    try {
      setIsGenerating(true);
      
      // Allow DOM to settle before capturing
      await new Promise(r => setTimeout(r, 100));
      
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: "#ffffff"
      });
      
      const imgData = canvas.toDataURL('image/jpeg', 1.0);
      
      // A4 dimensions in mm
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });
      
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);
      pdf.save('SOL_Business_Proposal.pdf');
      
    } catch (error) {
      console.error("Failed to generate PDF:", error);
      alert("Failed to generate PDF. Please try again or use standard printing.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-100 font-sans">
      {/* Editor Sidebar (Hidden when printing) */}
      <div className="w-full md:w-80 bg-white border-r border-slate-200 p-6 flex flex-col md:h-screen md:sticky top-0 print:hidden shadow-lg z-10 shrink-0">
        <div className="mb-8">
          <a href="/sol" className="text-indigo-600 hover:text-indigo-700 text-sm font-medium flex items-center gap-2 mb-4">
            &larr; Back to Website
          </a>
          <h1 className="text-xl font-bold text-slate-900">Letterhead Generator</h1>
          <p className="text-sm text-slate-500 mt-1">Edit your proposal directly on the page and save as PDF.</p>
        </div>
        
        <div className="flex-1 flex flex-col gap-2 text-sm text-slate-600">
          <p>📝 <strong>How to use:</strong></p>
          <ul className="list-disc pl-4 space-y-1">
            <li>Click anywhere on the letter text to the right to start editing.</li>
            <li>Formatting (bold, italics) can be applied using standard keyboard shortcuts (Ctrl/Cmd+B, Ctrl/Cmd+I).</li>
            <li>The content will automatically format for an A4 page layout.</li>
          </ul>

          <div className="mt-4 p-3 bg-indigo-50 rounded-lg border border-indigo-100 text-indigo-800 text-xs">
            <strong>Mobile / Tablet:</strong> If the button doesn't work out of the box, use your browser's menu <br/> (Share &rarr; Print &rarr; Save as PDF)
          </div>
        </div>

        <button 
          onClick={handlePrint}
          disabled={isGenerating}
          className="mt-6 w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition cursor-pointer"
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Generating PDF...
            </>
          ) : (
            <>
              <Printer className="w-5 h-5" />
              Save as PDF
            </>
          )}
        </button>
      </div>

      {/* Preview Area (This gets printed) */}
      <div className="flex-1 p-4 sm:p-8 overflow-y-auto print:p-0 print:m-0 bg-slate-100 print:bg-white flex justify-center items-start">
        {/* A4 Size Container */}
        <div id="letterhead-page" className="w-full max-w-[210mm] min-h-[297mm] bg-white shadow-xl print:shadow-none p-[15mm] sm:p-[20mm] flex flex-col origin-top shrink-0">
          
          {/* Header */}
          <header className="border-b-2 border-indigo-900 pb-6 mb-8 flex justify-between items-start">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-indigo-900 text-white rounded flex items-center justify-center shrink-0 overflow-hidden">
                <SolLogo className="w-8 h-8" />
              </div>
              <div>
                <h1 className="text-3xl font-extrabold text-indigo-900 leading-none tracking-tight">SOL</h1>
                <p className="text-sm text-indigo-700 font-bold uppercase tracking-widest mt-1">Business Consulting LLP</p>
              </div>
            </div>
            <div className="text-right hidden sm:block">
              <h2 className="text-lg font-bold text-slate-800">Ramakrishna RP</h2>
              <p className="text-sm text-slate-500">Director</p>
            </div>
          </header>

          {/* Body */}
          <main 
            className="flex-1 text-slate-800 font-serif leading-relaxed text-[11pt] outline-none focus:ring-1 focus:ring-indigo-200 focus:ring-offset-8 rounded"
            contentEditable
            suppressContentEditableWarning
            dangerouslySetInnerHTML={{ __html: content }}
            onBlur={(e) => setContent(e.currentTarget.innerHTML)}
          />

          {/* Footer */}
          <footer className="mt-8 pt-4 border-t border-slate-300 text-[9pt] text-slate-500 flex flex-col gap-2 select-none">
            <div className="flex items-center gap-4 justify-center text-center">
              <span className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2">
                <MapPin className="w-3 h-3" /> St No 1, H No: 30-647/6/62, Shivagouri Enclave, Safilguda, TS 500056
              </span>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6 justify-center text-center">
              <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> +91 9701043337, +91 7416746043</span>
              <span className="flex items-center gap-1"><Mail className="w-3 h-3" /> solbusinessconsulting@gmail.com</span>
            </div>
          </footer>
          
        </div>
      </div>
      
    </div>
  );
}
