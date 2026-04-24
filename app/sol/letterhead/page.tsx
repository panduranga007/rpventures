"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Printer } from "lucide-react";
import Link from "next/link";
import Script from "next/script";
import { SolLogo } from "../../components/logos";

export default function LetterheadTool() {
  const [content, setContent] = useState(
    "Date: [Date]<br><br>To,<br>[Client Name]<br>[Client Company]<br><br><b>Subject: Business Proposal</b><br><br>Dear [Name],<br><br>We are pleased to submit this proposal for...<br><br><br><br>Sincerely,<br><b>Ramakrishna RP</b><br>Director, SOL Business Consulting"
  );

  const handlePrint = async () => {
    const element = document.getElementById("letterhead-page");
    if (!element) return;
    
    // @ts-ignore
    if (typeof window !== "undefined" && window.html2pdf) {
      const opt = {
        margin:       0,
        filename:     'SOL_Business_Proposal.pdf',
        image:        { type: 'jpeg' as const, quality: 0.98 },
        html2canvas:  { scale: 2, useCORS: true },
        jsPDF:        { unit: 'mm' as const, format: 'a4', orientation: 'portrait' as const }
      };

      // @ts-ignore
      window.html2pdf().set(opt).from(element).save();
    } else {
      alert("PDF generator is still loading. Please try again in a moment.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-100">
      <Script src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js" strategy="afterInteractive" />
      {/* Editor Sidebar (Hidden when printing) */}
      <div className="w-full md:w-1/3 lg:w-1/4 bg-white border-r border-slate-200 p-6 flex flex-col h-screen sticky top-0 print:hidden shadow-lg z-10">
        <div className="mb-8">
          <Link href="/sol" className="text-indigo-600 hover:text-indigo-700 text-sm font-medium flex items-center gap-2 mb-4">
            &larr; Back to Website
          </Link>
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
            <strong>Note:</strong> File downloads may be blocked by this preview window. If nothing happens when you click Save, please <strong>open the app in a new tab</strong> (using the button in the top right corner of AI Studio) to print or save.
          </div>
        </div>

        <button 
          onClick={handlePrint}
          className="mt-6 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition cursor-pointer"
        >
          <Printer className="w-5 h-5" />
          Save as PDF
        </button>
      </div>

      {/* Preview Area (This gets printed) */}
      <div className="flex-1 p-8 overflow-y-auto print:p-0 print:m-0 bg-slate-100 print:bg-white flex justify-center items-start">
        {/* A4 Size Container */}
        <div id="letterhead-page" className="w-full max-w-[210mm] min-h-[297mm] bg-white shadow-xl print:shadow-none p-[20mm] flex flex-col">
          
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
            <div className="text-right">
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
              <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> St No 1, H No: 30-647/6/62, Shivagouri Enclave, Safilguda, TS 500056</span>
            </div>
            <div className="flex items-center gap-6 justify-center text-center">
              <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> +91 9701043337, +91 7416746043</span>
              <span className="flex items-center gap-1"><Mail className="w-3 h-3" /> solbusinessconsulting@gmail.com</span>
            </div>
          </footer>
          
        </div>
      </div>
      
    </div>
  );
}
